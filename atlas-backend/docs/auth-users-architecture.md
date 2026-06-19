# Auth + Users Architecture — GraphOne

> **Author:** Staff Backend Engineer  
> **Status:** RFC — Ready for Review  
> **Date:** 2026-06-15  
> **Scope:** Authentication, Authorization, User Management, Session Management

---

## Table of Contents

1. [Architecture RFC](#part-1--architecture-rfc)
2. [Prisma Design](#part-2--prisma-design)
3. [API Design](#part-3--api-design)
4. [Folder Structure](#part-4--folder-structure)
5. [Implementation Roadmap](#part-5--implementation-roadmap)
6. [Documentation for New Interns](#part-6--documentation)

---

## PART 1 — Architecture RFC

### 1.1 Authentication Strategy

#### Decision: Auth-Library-Agnostic Service Layer

We will **not** couple our business logic to better-auth or Lucia directly. Instead, we design a **thin adapter boundary** so that the auth library is a replaceable implementation detail.

**Core principle:** The `AuthService` and `SessionService` expose library-agnostic interfaces. The actual auth library (better-auth, Lucia, or a custom implementation) lives behind an adapter.

#### Why This Works

| Concern | Approach |
|---|---|
| User registration | `AuthService.register()` — creates user + password hash via adapter |
| Login | `AuthService.login()` — verifies credentials, creates session via adapter |
| Session verification | `SessionService.verify()` — validates session token, returns user context |
| Session destruction | `SessionService.destroy()` — invalidates session |
| Future OAuth | Adapter method `AuthService.linkProvider()` — no schema changes needed |
| Library swap | Replace adapter implementation, keep service interface identical |

#### Authentication Flow

```
┌──────────┐    POST /auth/register    ┌──────────────┐
│  Client   │ ──────────────────────── │  Auth Router  │
└──────────┘                           └──────┬───────┘
                                              │
                                       ┌──────▼───────┐
                                       │ Auth Controller│
                                       └──────┬───────┘
                                              │
                                       ┌──────▼───────┐
                                       │  AuthService  │
                                       └──────┬───────┘
                                              │
                              ┌────────────────┼────────────────┐
                              │                │                │
                     ┌────────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐
                     │ Password Hash │ │   Prisma    │ │ Auth Adapter│
                     │ (bcrypt/argon)│ │  (User DB)  │ │ (Session)   │
                     └───────────────┘ └─────────────┘ └─────────────┘
```

#### Password Hashing

- **Algorithm:** Argon2id (via `@node-rs/argon2` — works on Cloudflare Workers with `nodejs_compat`)
- **Fallback consideration:** bcrypt via `@icholy/argon2` if argon2 has issues on Workers
- **Storage:** Hash stored in `User.passwordHash` — never logged, never returned in API responses
- **Configuration:** Argon2id with recommended parameters (time cost: 3, memory: 65536 KB, parallelism: 4)

#### Token Strategy

For v1, we use **opaque session tokens** stored in PostgreSQL:

| Token Type | Purpose | Storage | Lifetime |
|---|---|---|---|
| Session token | Web/mobile auth | HTTP-only cookie OR `Authorization` header | 7 days, sliding |
| CSRF token | Mutation protection | HTTP-only cookie | Same as session |

**Future (v2+):** Migrate to JWT access tokens + refresh tokens if stateless verification becomes necessary. The schema already supports this via the `Session` model.

### 1.2 Authorization Strategy (RBAC)

#### Role Hierarchy

```
PUBLIC < REGISTERED < ADMIN
```

| Role | Description | Capabilities |
|---|---|---|
| `PUBLIC` | Unauthenticated users | Read public data, limited API |
| `REGISTERED` | Signed-up users | Full read, saved lists, job applications |
| `ADMIN` | Internal team | Full CRUD, user management, ingestion, review |

#### Plan Tiers (Future-Proofing)

Plans are **orthogonal to roles**. A user is `REGISTERED` with plan `FREE`, `PRO`, or `ENTERPRISE`.

| Plan | Description | Rate Limit | Features |
|---|---|---|---|
| `FREE` | Default for new signups | 100 req/hr | Basic search, limited results |
| `PRO` | Paid tier | 1000 req/hr | Full search, saved lists, alerts |
| `ENTERPRISE` | Custom | Custom | API access, bulk data, webhooks |

Plans are enforced at the **service layer**, not the auth layer. The auth layer only cares about role.

#### Authorization Middleware

We define three Hono middleware functions:

1. **`requireAuth`** — Verifies session exists and is valid. Sets `c.set('user', userContext)`.
2. **`requireRole(role: UserRole)`** — Checks `user.role >= requiredRole`.
3. **`requirePlan(minPlan: UserPlan)`** — Checks `user.plan >= requiredPlan`.

These compose:
```typescript
router.get('/search', requireAuth, requireRole('REGISTERED'), searchHandler);
router.get('/admin/users', requireAuth, requireRole('ADMIN'), listUsersHandler);
```

#### RBAC Enforcement Points

| Layer | What It Enforces |
|---|---|
| Router middleware | Role gate (is this user allowed here?) |
| Service layer | Plan enforcement (does this user's plan allow this operation?) |
| Repository layer | Data scoping (can this user see this specific record?) |

### 1.3 User Lifecycle

```
                ┌─────────┐
                │  PUBLIC  │  (no account, limited access)
                └────┬────┘
                     │ POST /auth/register
                     ▼
              ┌──────────────┐
              │  REGISTERED  │  (verified email optional)
              └──────┬───────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
        ▼            ▼            ▼
   ┌────────┐  ┌─────────┐  ┌──────────┐
   │  FREE   │  │   PRO   │  │ENTERPRISE│  (plan upgrades)
   └────────┘  └─────────┘  └──────────┘
        │            │            │
        └────────────┼────────────┘
                     │ admin action
                     ▼
              ┌──────────────┐
              │    ADMIN     │  (role elevation)
              └──────────────┘
                     │
              ┌──────▼───────┐
              │  DEACTIVATED │  (soft delete, admin action)
              └──────────────┘
```

#### User States

| State | Meaning | How to Reach |
|---|---|---|
| Active | Normal operating state | Registration, admin activation |
| Deactivated | Soft-deleted, cannot log in | Admin action |
| Suspended | Temporary lock, cannot log in | Admin action (abuse prevention) |

**Note:** We use `isActive` + `isSuspended` booleans rather than an enum for simplicity. A user who is deactivated cannot log in. A user who is suspended cannot log in but can be reactivated.

### 1.4 Session Management

#### Session Model

Each session is a row in the `sessions` table:

```
session_id (cuid)    | user_id (FK)  | token (hash)  | expires_at  | created_at  | ip | user_agent
```

#### Session Lifecycle

1. **Creation:** On login/register, create session row with token, store token in HTTP-only cookie.
2. **Verification:** On each request, extract token from cookie/header, hash it, look up session row, check expiry.
3. **Refresh:** Sliding window — if session is valid and >50% through lifetime, extend `expires_at`.
4. **Destruction:** On logout, delete session row. Clear cookie.

#### Token Storage

- **Primary (v1):** HTTP-only, Secure, SameSite=Strict cookie named `session_token`
- **Alternative:** `Authorization: Bearer <token>` header for API clients
- **Token format:** 32-byte random hex string (`crypto.getRandomValues`)
- **Storage:** Only the **hash** of the token is stored in the database (like a password)

#### Cloudflare Workers Session Considerations

Cloudflare Workers are stateless — every request is independent. Sessions MUST be stored in PostgreSQL (Neon). The flow:

```
Request → Extract token from cookie → Hash token → Query sessions table →
  Found + not expired → Load user → Continue
  Not found / expired → Return 401
```

**Performance:** Session lookups hit PostgreSQL on every authenticated request. This is acceptable because:
- Neon serverless is optimized for this pattern
- Connection pooling via `@prisma/adapter-neon` handles Workers concurrency
- We can add Redis caching in v2 if needed

### 1.5 Future API Key Support

API keys are for programmatic access (ENTERPRISE plan, integrations).

#### Design

- API keys are stored hashed (like session tokens)
- Each key has a prefix (`g1_`) for identification
- Keys are scoped to a user and optionally a plan
- Keys can be revoked without affecting the user's session

#### Schema (designed now, implemented later)

```prisma
model ApiKey {
  id            String   @id @default(cuid())
  userId        String
  prefix        String   // first 8 chars for display: "g1_a1b2c3d4..."
  hash          String   // full key hash, never stored in plaintext
  name          String   // user-given label: "Production API"
  plan          UserPlan @default(FREE)
  isActive      Boolean  @default(true)
  lastUsedAt    DateTime?
  expiresAt     DateTime?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}
```

#### Future API Key Flow

```
Request with Authorization: Bearer g1_a1b2c3d4...xxxx
  → Extract prefix → Lookup by prefix → Verify full hash → Check isActive → Load user
```

### 1.6 Cloudflare Worker Considerations

| Concern | Solution |
|---|---|
| **No global state** | Session stored in PostgreSQL, not in-memory |
| **Prisma per-request** | `prismaMiddleware` creates/disconnects client per request (existing pattern) |
| **No filesystem** | Password hashing must use Workers-compatible library |
| **Cold starts** | Keep auth dependencies minimal; lazy-load heavy imports |
| **Execution time** | Workers have 30s limit (10s on free); auth operations are fast DB lookups |
| **Memory** | 128MB limit; avoid loading entire user objects when only role is needed |
| **nodejs_compat** | Enables `crypto`, `buffer`, `process` APIs; required for argon2 and token generation |
| **Durable Objects** | Not needed for auth; sessions in PostgreSQL are sufficient |
| **Rate limiting** | Future: Cloudflare Rate Limiting rules or custom middleware with KV |

#### Prisma on Workers

The existing pattern in `src/config/db.ts` is correct and must be followed:

```typescript
// Per-request Prisma client (NEVER global singleton)
const prisma = getPrisma(c.env);
c.set('prisma', prisma);
await next();
await prisma.$disconnect();
```

The Neon serverless driver handles connection pooling natively for Workers.

### 1.7 Prisma Design Decisions

| Decision | Rationale |
|---|---|
| **CUID for IDs** | Existing convention; collision-resistant, URL-safe |
| **Timestamps on all models** | Audit trail; `createdAt` + `updatedAt` |
| **Soft delete via `isActive`** | Preserves referential integrity for future saved lists, applications |
| **Token stored as hash** | Security: if DB is compromised, tokens are not usable |
| **Separate `ApiKey` model** | Decoupled from sessions; different lifecycle, different scopes |
| **Enum for roles** | Type-safe, DB-level constraint, Prisma generates TypeScript types |
| **Enum for plans** | Easy to extend; plan comparison via enum ordering |
| **No polymorphic auth** | Single `User` model; OAuth providers linked via future `UserProvider` table |

### 1.8 Security Considerations

| Risk | Mitigation |
|---|---|
| **Brute force login** | Rate limit: 5 failed attempts per IP per 15 minutes; lock account after 10 failures |
| **Session hijacking** | HTTP-only cookies, Secure flag, SameSite=Strict, token hashed in DB |
| **CSRF** | SameSite=Strict cookies + CSRF token for state-changing operations |
| **Password leakage** | Password hash never returned in API responses; `passwordHash` field excluded from serialization |
| **Timing attacks** | Token comparison uses constant-time comparison (crypto.timingSafeEqual) |
| **Session fixation** | New session created on login; old sessions invalidated |
| **Privilege escalation** | Role checks in middleware; admin endpoints require ADMIN role |
| **Data leakage** | Users can only see their own data; admins see all |
| **Token rotation** | Session token rotated on privilege change (role change, plan change) |

### 1.9 Future Scalability Considerations

| Feature | How We Prepare |
|---|---|
| **OAuth (Google, GitHub)** | Add `UserProvider` table; `AuthService.linkProvider()` adapter method |
| **JWT tokens** | `Session` model supports both opaque tokens and JWTs; adapter handles verification |
| **Multi-tenancy** | Add `organizationId` to User; role becomes per-org |
| **Microservices** | API key auth enables service-to-service communication |
| **Rate limiting per plan** | `requirePlan` middleware + plan field on User |
| **Audit logging** | Session model already tracks IP and user agent |
| **Webhook auth** | API keys with webhook-specific scopes |
| **2FA/TOTP** | Add `twoFactorSecret` to User; verification in auth adapter |
| **Email verification** | Add `emailVerified` boolean + `verificationToken` model |

---

## PART 2 — Prisma Design

### 2.1 Enums

```prisma
enum UserRole {
  PUBLIC
  REGISTERED
  ADMIN
}

// Ordering matters for comparison: PUBLIC < REGISTERED < ADMIN
// enforced at application layer, not DB layer
```

**Why `PUBLIC` exists as a role:** Although PUBLIC users don't have accounts, having the enum value allows us to represent the "unauthenticated" state in type-safe code. In practice, PUBLIC users have no `User` row — they're represented by `null` in the user context.

```prisma
enum UserPlan {
  FREE
  PRO
  ENTERPRISE
}

// Ordering matters: FREE < PRO < ENTERPRISE
// Default is FREE for all new signups
```

### 2.2 Models

#### User

```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String?
  passwordHash  String?   // null if OAuth-only user (future)
  role          UserRole  @default(REGISTERED)
  plan          UserPlan  @default(FREE)
  isActive      Boolean   @default(true)
  isSuspended   Boolean   @default(false)
  emailVerified Boolean   @default(false)
  avatarUrl     String?
  lastLoginAt   DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relations
  sessions      Session[]
  apiKeys       ApiKey[]

  // Indexes
  @@index([email])
  @@index([role])
  @@index([isActive])
}
```

**Field explanations:**

| Field | Type | Required | Default | Purpose |
|---|---|---|---|---|
| `id` | String | Yes | `cuid()` | Primary key; URL-safe, collision-resistant |
| `email` | String | Yes | — | Unique identifier for login; used for password reset |
| `name` | String | No | `null` | Display name; optional at registration |
| `passwordHash` | String | No | `null` | Argon2id hash; null for future OAuth-only users |
| `role` | UserRole | Yes | `REGISTERED` | Authorization level; PUBLIC never has a User row |
| `plan` | UserPlan | Yes | `FREE` | Subscription tier; determines feature access |
| `isActive` | Boolean | Yes | `true` | Soft delete flag; false = account deactivated |
| `isSuspended` | Boolean | Yes | `false` | Temporary lock; prevents login |
| `emailVerified` | Boolean | Yes | `false` | Email verification status; future use |
| `avatarUrl` | String | No | `null` | Profile picture URL |
| `lastLoginAt` | DateTime | No | `null` | Last login timestamp; audit trail |
| `createdAt` | DateTime | Yes | `now()` | Account creation timestamp |
| `updatedAt` | DateTime | Yes | `@updatedAt` | Last modification timestamp |

**Why `passwordHash` is nullable:** When we add OAuth providers (Google, GitHub), users may not have a password. They authenticate entirely via the provider. The nullable field supports both password-based and OAuth-only users.

**Why `isSuspended` is separate from `isActive`:** Deactivation is typically user-initiated or permanent. Suspension is admin-initiated, temporary, and reversible. Having both avoids complicated state machines.

#### Session

```prisma
model Session {
  id          String   @id @default(cuid())
  userId      String
  tokenHash   String   @unique  // SHA-256 hash of the session token
  ipAddress   String?
  userAgent   String?
  expiresAt   DateTime
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Relations
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  // Indexes
  @@index([userId])
  @@index([tokenHash])
  @@index([expiresAt])
}
```

**Field explanations:**

| Field | Type | Required | Default | Purpose |
|---|---|---|---|---|
| `id` | String | Yes | `cuid()` | Primary key |
| `userId` | String | Yes | — | Foreign key to User |
| `tokenHash` | String | Yes | — | SHA-256 hash of the raw session token; unique index for fast lookup |
| `ipAddress` | String | No | `null` | Client IP for security auditing |
| `userAgent` | String | No | `null` | Client user agent for debugging |
| `expiresAt` | DateTime | Yes | — | Session expiry; queried for cleanup and validation |
| `createdAt` | DateTime | Yes | `now()` | When the session was created |
| `updatedAt` | DateTime | Yes | `@updatedAt` | Last refresh timestamp |

**Why `tokenHash` instead of `token`:** If the database is compromised, raw session tokens cannot be used to hijack accounts. The hash is irreversible. This mirrors how we store passwords.

**Why `onDelete: Cascade`:** When a user is hard-deleted (future), all their sessions are automatically removed. For soft delete (current behavior), this is a safety net.

**Why we don't store the raw token:** Defense in depth. The token is only ever sent to the client once (in the Set-Cookie header). After that, only the hash exists.

#### ApiKey

```prisma
model ApiKey {
  id          String    @id @default(cuid())
  userId      String
  prefix      String    @unique  // First 8 chars: "g1_a1b2c3d4"
  hash        String    @unique  // SHA-256 of full API key
  name        String              // User label: "Production Server"
  plan        UserPlan  @default(FREE)
  isActive    Boolean   @default(true)
  lastUsedAt  DateTime?
  expiresAt   DateTime?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  // Relations
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  // Indexes
  @@index([userId])
  @@index([prefix])
  @@index([isActive])
}
```

**Field explanations:**

| Field | Type | Required | Default | Purpose |
|---|---|---|---|---|
| `id` | String | Yes | `cuid()` | Primary key |
| `userId` | String | Yes | — | Foreign key to User |
| `prefix` | String | Yes | — | First 8 characters; allows fast prefix-based lookup without scanning all hashes |
| `hash` | String | Yes | — | SHA-256 hash of full key; never stored in plaintext |
| `name` | String | Yes | — | Human-readable label for the key |
| `plan` | UserPlan | Yes | `FREE` | Plan scope for this key; may differ from user's plan |
| `isActive` | Boolean | Yes | `true` | Revocation flag |
| `lastUsedAt` | DateTime | No | `null` | Last usage timestamp; detects stale keys |
| `expiresAt` | DateTime | No | `null` | Optional expiry; null = never expires |
| `createdAt` | DateTime | Yes | `now()` | Creation timestamp |
| `updatedAt` | DateTime | Yes | `@updatedAt` | Last modification |

**Why `prefix` exists:** When a client sends an API key, we extract the prefix, look up the row by prefix (fast index scan), then verify the full hash. Without prefix, we'd need to hash the incoming key and scan all hashes — O(n) vs O(1).

**Why `plan` is on ApiKey:** API keys may be used by different services with different plan requirements. A user on PRO plan might create a FREE-tier key for a low-priority integration.

#### AuditLog (Optional but Recommended)

```prisma
model AuditLog {
  id          String   @id @default(cuid())
  userId      String?
  action      String   // "USER_LOGIN", "USER_REGISTER", "ROLE_CHANGE", etc.
  details     Json?    // Arbitrary metadata: { from: "FREE", to: "PRO" }
  ipAddress   String?
  userAgent   String?
  createdAt   DateTime @default(now())

  // Indexes
  @@index([userId])
  @@index([action])
  @@index([createdAt])
}
```

**Purpose:** Security audit trail. Every authentication event, role change, plan change, and admin action is logged. Required for compliance and incident response.

**Why `userId` is nullable:** System-level events (e.g., "rate limit triggered") may not have an associated user.

**Why `details` is Json:** Flexible schema for event-specific data without creating multiple tables.

### 2.3 Full Prisma Schema Block

```prisma
// ─── Enums ───────────────────────────────────────────────────────

enum UserRole {
  PUBLIC
  REGISTERED
  ADMIN
}

enum UserPlan {
  FREE
  PRO
  ENTERPRISE
}

// ─── Models ──────────────────────────────────────────────────────

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String?
  passwordHash  String?
  role          UserRole  @default(REGISTERED)
  plan          UserPlan  @default(FREE)
  isActive      Boolean   @default(true)
  isSuspended   Boolean   @default(false)
  emailVerified Boolean   @default(false)
  avatarUrl     String?
  lastLoginAt   DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  sessions      Session[]
  apiKeys       ApiKey[]

  @@index([role])
  @@index([isActive])
}

model Session {
  id          String   @id @default(cuid())
  userId      String
  tokenHash   String   @unique
  ipAddress   String?
  userAgent   String?
  expiresAt   DateTime
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([tokenHash])
  @@index([expiresAt])
}

model ApiKey {
  id          String    @id @default(cuid())
  userId      String
  prefix      String    @unique
  hash        String    @unique
  name        String
  plan        UserPlan  @default(FREE)
  isActive    Boolean   @default(true)
  lastUsedAt  DateTime?
  expiresAt   DateTime?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([prefix])
  @@index([isActive])
}

model AuditLog {
  id          String   @id @default(cuid())
  userId      String?
  action      String
  details     Json?
  ipAddress   String?
  userAgent   String?
  createdAt   DateTime @default(now())

  @@index([userId])
  @@index([action])
  @@index([createdAt])
}
```

---

## PART 3 — API Design

### 3.1 Authentication Endpoints

#### POST /api/v1/auth/register

**Purpose:** Create a new user account.

**Authorization:** Public (no auth required)

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecureP@ss123",
  "name": "Jane Doe"
}
```

**Request Schema (Zod):**
```typescript
{
  email: z.string().email().max(255),
  password: z.string().min(8).max(128),
  name: z.string().min(1).max(100).optional()
}
```

**Success Response (201):**
```json
{
  "data": {
    "user": {
      "id": "clx1234567890abcdef",
      "email": "user@example.com",
      "name": "Jane Doe",
      "role": "REGISTERED",
      "plan": "FREE",
      "emailVerified": false,
      "createdAt": "2026-06-15T10:00:00.000Z"
    },
    "session": {
      "token": "a1b2c3d4e5f6...",
      "expiresAt": "2026-06-22T10:00:00.000Z"
    }
  }
}
```

**Error Responses:**

| Status | Code | Message |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Invalid email format, password too short, etc. |
| 409 | `EMAIL_ALREADY_EXISTS` | Email is already registered |
| 429 | `RATE_LIMITED` | Too many registration attempts |
| 500 | `INTERNAL_SERVER_ERROR` | Unexpected error |

**Implementation Notes:**
- Password is hashed with Argon2id before storage
- Session is created automatically (login after register)
- Session token returned in response body AND set as HTTP-only cookie
- Audit log entry created: `USER_REGISTER`

---

#### POST /api/v1/auth/login

**Purpose:** Authenticate an existing user.

**Authorization:** Public (no auth required)

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecureP@ss123"
}
```

**Request Schema (Zod):**
```typescript
{
  email: z.string().email(),
  password: z.string().min(1)
}
```

**Success Response (200):**
```json
{
  "data": {
    "user": {
      "id": "clx1234567890abcdef",
      "email": "user@example.com",
      "name": "Jane Doe",
      "role": "REGISTERED",
      "plan": "FREE",
      "emailVerified": false,
      "createdAt": "2026-06-15T10:00:00.000Z"
    },
    "session": {
      "token": "f7e8d9c0b1a2...",
      "expiresAt": "2026-06-22T10:00:00.000Z"
    }
  }
}
```

**Error Responses:**

| Status | Code | Message |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Missing or malformed fields |
| 401 | `INVALID_CREDENTIALS` | Email or password is incorrect |
| 401 | `ACCOUNT_DEACTIVATED` | Account has been deactivated |
| 401 | `ACCOUNT_SUSPENDED` | Account has been suspended |
| 429 | `RATE_LIMITED` | Too many login attempts |
| 500 | `INTERNAL_SERVER_ERROR` | Unexpected error |

**Implementation Notes:**
- Failed login attempts tracked; account locked after 10 failures in 15 minutes
- `lastLoginAt` updated on successful login
- Previous sessions are NOT invalidated (multi-device support)
- Audit log entry created: `USER_LOGIN` or `USER_LOGIN_FAILED`

---

#### POST /api/v1/auth/logout

**Purpose:** Destroy the current session.

**Authorization:** Required (authenticated user)

**Request:** No body required. Session token from cookie or `Authorization` header.

**Success Response (200):**
```json
{
  "data": {
    "message": "Logged out successfully"
  }
}
```

**Error Responses:**

| Status | Code | Message |
|---|---|---|
| 401 | `UNAUTHORIZED` | No valid session |
| 500 | `INTERNAL_SERVER_ERROR` | Unexpected error |

**Implementation Notes:**
- Session row deleted from database
- Cookie cleared (Set-Cookie with empty value and past expiry)
- Audit log entry created: `USER_LOGOUT`

---

#### POST /api/v1/auth/refresh

**Purpose:** Extend the current session's lifetime (sliding window).

**Authorization:** Required (authenticated user)

**Request:** No body required. Session token from cookie or `Authorization` header.

**Success Response (200):**
```json
{
  "data": {
    "session": {
      "token": "new-token-value...",
      "expiresAt": "2026-06-22T12:00:00.000Z"
    }
  }
}
```

**Error Responses:**

| Status | Code | Message |
|---|---|---|
| 401 | `UNAUTHORIZED` | No valid session |
| 401 | `SESSION_EXPIRED` | Session has expired |
| 500 | `INTERNAL_SERVER_ERROR` | Unexpected error |

**Implementation Notes:**
- Token rotated on refresh (new token issued, old one invalidated)
- Only refreshes if session is >50% through its lifetime
- Extends `expiresAt` by the session duration from current time
- Audit log entry created: `SESSION_REFRESHED`

---

#### GET /api/v1/auth/me

**Purpose:** Get the current authenticated user's profile.

**Authorization:** Required (authenticated user)

**Request:** No body required. Session token from cookie or `Authorization` header.

**Success Response (200):**
```json
{
  "data": {
    "user": {
      "id": "clx1234567890abcdef",
      "email": "user@example.com",
      "name": "Jane Doe",
      "role": "REGISTERED",
      "plan": "FREE",
      "emailVerified": false,
      "avatarUrl": null,
      "lastLoginAt": "2026-06-15T10:00:00.000Z",
      "createdAt": "2026-06-15T10:00:00.000Z"
    }
  }
}
```

**Error Responses:**

| Status | Code | Message |
|---|---|---|
| 401 | `UNAUTHORIZED` | No valid session |
| 500 | `INTERNAL_SERVER_ERROR` | Unexpected error |

**Implementation Notes:**
- `passwordHash` is NEVER included in the response
- Returns full user profile (minus sensitive fields)

---

### 3.2 User Endpoints

#### GET /api/v1/users/:id

**Purpose:** Get a user's public profile by ID.

**Authorization:** Required (authenticated user)

**Request:**
- Path param: `id` — User ID

**Success Response (200):**
```json
{
  "data": {
    "user": {
      "id": "clx1234567890abcdef",
      "name": "Jane Doe",
      "role": "REGISTERED",
      "plan": "FREE",
      "avatarUrl": null,
      "createdAt": "2026-06-15T10:00:00.000Z"
    }
  }
}
```

**Error Responses:**

| Status | Code | Message |
|---|---|---|
| 401 | `UNAUTHORIZED` | No valid session |
| 404 | `USER_NOT_FOUND` | User does not exist |
| 500 | `INTERNAL_SERVER_ERROR` | Unexpected error |

**Implementation Notes:**
- Email is NOT included in the public profile (privacy)
- Only returns basic profile information
- Admins can see additional fields (see admin endpoints)

---

#### PATCH /api/v1/users/:id

**Purpose:** Update the current user's profile.

**Authorization:** Required (authenticated user, must be the user themselves OR admin)

**Request:**
```json
{
  "name": "Jane Smith",
  "avatarUrl": "https://example.com/avatar.jpg"
}
```

**Request Schema (Zod):**
```typescript
{
  name: z.string().min(1).max(100).optional(),
  avatarUrl: z.string().url().max(500).optional()
}
```

**Success Response (200):**
```json
{
  "data": {
    "user": {
      "id": "clx1234567890abcdef",
      "email": "user@example.com",
      "name": "Jane Smith",
      "role": "REGISTERED",
      "plan": "FREE",
      "emailVerified": false,
      "avatarUrl": "https://example.com/avatar.jpg",
      "createdAt": "2026-06-15T10:00:00.000Z"
    }
  }
}
```

**Error Responses:**

| Status | Code | Message |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Invalid field values |
| 401 | `UNAUTHORIZED` | No valid session |
| 403 | `FORBIDDEN` | Cannot update another user's profile |
| 404 | `USER_NOT_FOUND` | User does not exist |
| 500 | `INTERNAL_SERVER_ERROR` | Unexpected error |

**Implementation Notes:**
- Only `name` and `avatarUrl` are user-editable
- `email`, `role`, `plan` cannot be changed via this endpoint
- Email change requires verification flow (future)
- Audit log entry created: `USER_PROFILE_UPDATED`

---

### 3.3 Admin Endpoints

#### GET /api/v1/admin/users

**Purpose:** List all users with pagination and filtering.

**Authorization:** Required (ADMIN role)

**Request Query Parameters:**
```
?page=1&limit=20&role=REGISTERED&plan=FREE&search=jane&sort=createdAt&order=desc
```

| Param | Type | Default | Description |
|---|---|---|---|
| `page` | number | 1 | Page number |
| `limit` | number | 20 | Items per page (max 100) |
| `role` | UserRole | — | Filter by role |
| `plan` | UserPlan | — | Filter by plan |
| `search` | string | — | Search by email or name |
| `sort` | string | `createdAt` | Sort field |
| `order` | string | `desc` | Sort direction |

**Success Response (200):**
```json
{
  "data": {
    "users": [
      {
        "id": "clx1234567890abcdef",
        "email": "user@example.com",
        "name": "Jane Doe",
        "role": "REGISTERED",
        "plan": "FREE",
        "isActive": true,
        "isSuspended": false,
        "emailVerified": false,
        "lastLoginAt": "2026-06-15T10:00:00.000Z",
        "createdAt": "2026-06-15T10:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "totalPages": 8
    }
  }
}
```

**Error Responses:**

| Status | Code | Message |
|---|---|---|
| 401 | `UNAUTHORIZED` | No valid session |
| 403 | `FORBIDDEN` | Admin role required |
| 500 | `INTERNAL_SERVER_ERROR` | Unexpected error |

---

#### PATCH /api/v1/admin/users/:id/role

**Purpose:** Change a user's role.

**Authorization:** Required (ADMIN role)

**Request:**
```json
{
  "role": "ADMIN"
}
```

**Request Schema (Zod):**
```typescript
{
  role: z.enum(['REGISTERED', 'ADMIN'])
}
```

**Note:** Cannot set role to `PUBLIC`. PUBLIC is for unauthenticated state, not a user role.

**Success Response (200):**
```json
{
  "data": {
    "user": {
      "id": "clx1234567890abcdef",
      "email": "user@example.com",
      "name": "Jane Doe",
      "role": "ADMIN",
      "plan": "FREE",
      "updatedAt": "2026-06-15T12:00:00.000Z"
    }
  }
}
```

**Error Responses:**

| Status | Code | Message |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Invalid role value |
| 401 | `UNAUTHORIZED` | No valid session |
| 403 | `FORBIDDEN` | Admin role required |
| 404 | `USER_NOT_FOUND` | User does not exist |
| 409 | `CANNOT_DEMOTE_SELF` | Admin cannot change their own role |
| 500 | `INTERNAL_SERVER_ERROR` | Unexpected error |

**Implementation Notes:**
- Admin cannot demote themselves (prevents accidental lockout)
- Admin cannot promote to PUBLIC (invalid state)
- Session token rotated after role change (security)
- Audit log entry created: `ROLE_CHANGE` with `{ from, to }` in details

---

#### PATCH /api/v1/admin/users/:id/plan

**Purpose:** Change a user's subscription plan.

**Authorization:** Required (ADMIN role)

**Request:**
```json
{
  "plan": "PRO"
}
```

**Request Schema (Zod):**
```typescript
{
  plan: z.enum(['FREE', 'PRO', 'ENTERPRISE'])
}
```

**Success Response (200):**
```json
{
  "data": {
    "user": {
      "id": "clx1234567890abcdef",
      "email": "user@example.com",
      "name": "Jane Doe",
      "role": "REGISTERED",
      "plan": "PRO",
      "updatedAt": "2026-06-15T12:00:00.000Z"
    }
  }
}
```

**Error Responses:**

| Status | Code | Message |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Invalid plan value |
| 401 | `UNAUTHORIZED` | No valid session |
| 403 | `FORBIDDEN` | Admin role required |
| 404 | `USER_NOT_FOUND` | User does not exist |
| 500 | `INTERNAL_SERVER_ERROR` | Unexpected error |

**Implementation Notes:**
- Plan changes take effect immediately
- Audit log entry created: `PLAN_CHANGE` with `{ from, to }` in details
- Future: Stripe webhook integration will call this endpoint

---

### 3.4 Response Format Convention

All endpoints follow a consistent response format:

**Success:**
```json
{
  "data": { ... }
}
```

**Error:**
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "details": { ... }  // optional, e.g., Zod validation errors
  }
}
```

This matches the existing convention in `src/app.ts` global error handler.

---

## PART 4 — Folder Structure

### 4.1 Auth Module

```
src/modules/auth/
├── index.ts                      # Module factory — wires dependencies
├── auth.routes.ts                # Hono router: auth endpoints
├── auth.controller.ts            # Request handlers: register, login, logout, refresh, me
├── auth.service.ts               # Business logic: credential verification, session creation
├── auth.repository.ts            # Interface: auth data access contract
├── auth.prisma-repository.ts     # Prisma implementation of auth repository
├── auth.contracts.ts             # Zod schemas: register, login, refresh
├── auth.errors.ts                # AuthError class (extends ModuleError)
├── auth.middleware.ts            # Hono middleware: requireAuth, requireRole, requirePlan
├── auth.utils.ts                 # Helpers: hashToken, generateToken, compareTokens
└── __tests__/
    ├── auth.service.test.ts
    ├── auth.middleware.test.ts
    └── auth.routes.test.ts
```

**File purposes:**

| File | Responsibility |
|---|---|
| `index.ts` | Creates router, injects service with repository. Entry point for route registration. |
| `auth.routes.ts` | Maps HTTP methods to controller functions. Applies middleware. |
| `auth.controller.ts` | Parses request → calls service → formats response. No business logic. |
| `auth.service.ts` | Core auth logic: register, login, logout, refresh, getMe. Password hashing, session management. |
| `auth.repository.ts` | Interface defining data access: findUserByEmail, createUser, createSession, etc. |
| `auth.prisma-repository.ts` | Implements auth.repository using Prisma. Query logic lives here. |
| `auth.contracts.ts` | Zod schemas for request validation. Types derived via `z.infer`. |
| `auth.errors.ts` | `AuthError` class with `statusCode`, `code`, `message`, `details`. |
| `auth.middleware.ts` | `requireAuth`, `requireRole`, `requirePlan` — reusable across all modules. |
| `auth.utils.ts` | Pure functions: token generation, hashing, constant-time comparison. |

### 4.2 Users Module

```
src/modules/users/
├── index.ts                      # Module factory — wires dependencies
├── users.routes.ts               # Hono router: user endpoints
├── users.controller.ts           # Request handlers: getProfile, updateProfile
├── users.service.ts              # Business logic: profile retrieval, update
├── users.repository.ts           # Interface: user data access contract
├── users.prisma-repository.ts    # Prisma implementation of users repository
├── users.contracts.ts            # Zod schemas: updateProfile
├── users.errors.ts               # UsersError class (extends ModuleError)
└── __tests__/
    ├── users.service.test.ts
    └── users.routes.test.ts
```

### 4.3 Admin Module (extends existing)

```
src/modules/admin/
├── index.ts                      # Module factory — wires admin dependencies
├── admin.routes.ts               # Hono router: admin endpoints
├── admin.controller.ts           # Request handlers: listUsers, updateRole, updatePlan
├── admin.service.ts              # Business logic: user management
├── admin.repository.ts           # Interface: admin data access contract
├── admin.prisma-repository.ts    # Prisma implementation
├── admin.contracts.ts            # Zod schemas: listUsers query, updateRole, updatePlan
├── admin.errors.ts               # AdminError class (extends ModuleError)
└── __tests__/
    ├── admin.service.test.ts
    └── admin.routes.test.ts
```

### 4.4 Shared Auth Infrastructure

```
src/shared/
├── middleware/
│   └── auth.ts                   # Re-exports from auth module for cross-module use
├── types/
│   └── auth.types.ts             # UserContext, SessionContext types
└── utils/
    └── crypto.ts                 # Token generation, hashing utilities
```

### 4.5 Route Registration (app.ts changes)

```typescript
// New imports
import { buildAuthModule } from './modules/auth/index.js';
import { buildUsersModule } from './modules/users/index.js';
import { buildAdminModule } from './modules/admin/index.js';

// New route registrations
app.route('/api/v1/auth', buildAuthModule());
app.route('/api/v1/users', buildUsersModule());
app.route('/api/v1/admin', buildAdminModule());
```

---

## PART 5 — Implementation Roadmap

### PR-1: Database Foundation

**Goal:** Prisma schema with User, Session, ApiKey, AuditLog models.

**Files Added:**
- `src/db/prisma/schema.prisma` (modified — add User, Session, ApiKey, AuditLog models and enums)

**Files Modified:**
- `src/db/prisma/schema.prisma`

**Migration Requirements:**
- New migration: `add-auth-user-models`
- Creates tables: `users`, `sessions`, `api_keys`, `audit_logs`
- Creates enums: `UserRole`, `UserPlan`
- No data migration needed (fresh tables)

**Testing Requirements:**
- Verify migration runs cleanly on dev database
- Verify Prisma Client generates without errors
- Verify all models are queryable

**Deliverable:** Schema is ready for module implementation.

---

### PR-2: Shared Auth Infrastructure

**Goal:** Shared types, utilities, and middleware that auth and users modules depend on.

**Files Added:**
- `src/shared/types/auth.types.ts` — `UserContext`, `SessionContext` types
- `src/shared/utils/crypto.ts` — `generateToken()`, `hashToken()`, `constantTimeCompare()`
- `src/shared/middleware/auth.ts` — Re-exports for cross-module access

**Files Modified:**
- None

**Migration Requirements:** None

**Testing Requirements:**
- Unit tests for `crypto.ts` (token generation, hashing, comparison)
- Type checks pass

**Deliverable:** Shared infrastructure ready for auth module.

---

### PR-3: Auth Module — Registration & Login

**Goal:** Core authentication: register, login, logout, refresh, me.

**Files Added:**
- `src/modules/auth/index.ts`
- `src/modules/auth/auth.routes.ts`
- `src/modules/auth/auth.controller.ts`
- `src/modules/auth/auth.service.ts`
- `src/modules/auth/auth.repository.ts`
- `src/modules/auth/auth.prisma-repository.ts`
- `src/modules/auth/auth.contracts.ts`
- `src/modules/auth/auth.errors.ts`
- `src/modules/auth/auth.utils.ts`
- `src/modules/auth/__tests__/auth.service.test.ts`
- `src/modules/auth/__tests__/auth.routes.test.ts`

**Files Modified:**
- `src/app.ts` — Register auth routes
- `src/modules/auth/admin.middleware.ts` — Deprecate in favor of new middleware

**Migration Requirements:** None (schema already created in PR-1)

**Testing Requirements:**
- Register: success, duplicate email, validation errors
- Login: success, wrong password, deactivated account, suspended account
- Logout: success, no session
- Refresh: success, expired session
- Me: success, no session
- Rate limiting on login (manual verification)
- Password hashing verification (hash is stored, not plaintext)

**Deliverable:** Full auth flow working. Users can register, login, logout, refresh sessions.

---

### PR-4: Auth Middleware & Users Module

**Goal:** Authorization middleware + user profile endpoints.

**Files Added:**
- `src/modules/auth/auth.middleware.ts` — `requireAuth`, `requireRole`, `requirePlan`
- `src/modules/users/index.ts`
- `src/modules/users/users.routes.ts`
- `src/modules/users/users.controller.ts`
- `src/modules/users/users.service.ts`
- `src/modules/users/users.repository.ts`
- `src/modules/users/users.prisma-repository.ts`
- `src/modules/users/users.contracts.ts`
- `src/modules/users/users.errors.ts`
- `src/modules/users/__tests__/users.service.test.ts`
- `src/modules/users/__tests__/users.routes.test.ts`

**Files Modified:**
- `src/app.ts` — Register users routes

**Migration Requirements:** None

**Testing Requirements:**
- Middleware: requireAuth (valid/invalid session), requireRole (sufficient/insufficient), requirePlan
- GET /users/:id: success, not found, unauthorized
- PATCH /users/:id: success, forbidden (other user), validation error
- Cross-module: auth middleware applied to users routes

**Deliverable:** Users can view and update profiles. Authorization middleware reusable across all modules.

---

### PR-5: Admin APIs

**Goal:** Admin user management endpoints.

**Files Added:**
- `src/modules/admin/index.ts`
- `src/modules/admin/admin.routes.ts`
- `src/modules/admin/admin.controller.ts`
- `src/modules/admin/admin.service.ts`
- `src/modules/admin/admin.repository.ts`
- `src/modules/admin/admin.prisma-repository.ts`
- `src/modules/admin/admin.contracts.ts`
- `src/modules/admin/admin.errors.ts`
- `src/modules/admin/__tests__/admin.service.test.ts`
- `src/modules/admin/__tests__/admin.routes.test.ts`

**Files Modified:**
- `src/app.ts` — Register admin routes

**Migration Requirements:** None

**Testing Requirements:**
- GET /admin/users: success, filtering, pagination, unauthorized (non-admin)
- PATCH /admin/users/:id/role: success, cannot demote self, forbidden (non-admin)
- PATCH /admin/users/:id/plan: success, forbidden (non-admin)
- Audit log entries created for role/plan changes

**Deliverable:** Admins can manage users. Full RBAC system operational.

---

### PR-6: Audit Logging & Security Hardening

**Goal:** Security audit trail and production hardening.

**Files Added:**
- `src/shared/utils/audit.ts` — Audit logging helper

**Files Modified:**
- `src/modules/auth/auth.service.ts` — Add audit log entries for auth events
- `src/modules/admin/admin.service.ts` — Add audit log entries for admin actions
- `src/modules/auth/auth.middleware.ts` — Add rate limiting middleware

**Migration Requirements:** None

**Testing Requirements:**
- Audit log entries created for: register, login, logout, role change, plan change
- Rate limiting works on login endpoint
- Session token rotation on role/plan change
- No sensitive data in audit logs

**Deliverable:** Production-ready auth system with security audit trail.

---

## PART 6 — Documentation

### For New Interns: Understanding the Auth + Users System

#### The Big Picture

GraphOne needs to know **who** is using the platform and **what** they're allowed to do. The Auth + Users system handles this.

There are three types of people:
1. **Guests** (PUBLIC) — Anyone visiting the site. No account. Limited access.
2. **Users** (REGISTERED) — People who signed up. Can search, save lists, apply to jobs.
3. **Admins** (ADMIN) — Internal team. Can do everything, including managing users and data.

#### How Authentication Works (Step by Step)

**Registration:**
1. User fills out a form with email + password
2. Backend validates the input (email format, password strength)
3. Backend checks if the email is already taken
4. Backend hashes the password using Argon2id (a slow hashing algorithm that makes brute-force attacks impractical)
5. Backend creates a User row in the database
6. Backend creates a Session row (a random token, also hashed)
7. Backend sends the session token back as an HTTP-only cookie
8. User is now logged in

**Login:**
1. User enters email + password
2. Backend looks up the user by email
3. Backend verifies the password hash matches
4. Backend creates a new Session row
5. Backend sends the session token as a cookie
6. User is now logged in

**Every Request After Login:**
1. Browser automatically sends the session cookie
2. Backend extracts the token from the cookie
3. Backend hashes the token
4. Backend looks up the session in the database
5. Backend checks if the session is expired
6. Backend loads the user from the session
7. Backend proceeds with the request

**Logout:**
1. Backend deletes the session row from the database
2. Backend clears the cookie
3. User is now logged out

#### How Authorization Works

After authentication (knowing WHO you are), authorization determines WHAT you can do.

**Middleware chain:**
```
Request → requireAuth → requireRole('ADMIN') → Handler
            ↓                 ↓
         Who are you?    Are you allowed here?
```

- `requireAuth` — Checks that a valid session exists. If not, returns 401.
- `requireRole('ADMIN')` — Checks that the user's role is at least ADMIN. If not, returns 403.
- `requirePlan('PRO')` — Checks that the user's plan is at least PRO. If not, returns 403.

#### The Module Pattern

Every feature in GraphOne follows this pattern:

```
module/
├── index.ts            # "Wire everything together" — creates the router
├── {entity}.routes.ts  # "What endpoints exist" — maps URLs to handlers
├── {entity}.controller.ts  # "Handle HTTP" — parse request, call service, return response
├── {entity}.service.ts     # "Business logic" — the actual work
├── {entity}.repository.ts  # "Data access interface" — what data operations are possible
├── {entity}.prisma-repository.ts  # "Database implementation" — Prisma queries
├── {entity}.contracts.ts   # "Input validation" — Zod schemas
└── {entity}.errors.ts      # "Error types" — structured error responses
```

**Why this structure?**
- **Testability:** You can mock the repository to test the service without a database.
- **Replaceability:** You can swap Prisma for any other database by implementing a new repository.
- **Readability:** Each file has one responsibility. You know exactly where to look.

#### Key Security Rules

1. **Never store plaintext passwords.** Always hash with Argon2id.
2. **Never store plaintext session tokens.** Always hash with SHA-256.
3. **Never return `passwordHash` in API responses.** It's a security violation.
4. **Always use constant-time comparison** for token verification (prevents timing attacks).
5. **Always validate input** with Zod before processing.
6. **Always check authorization** before returning sensitive data.
7. **Always log security events** (login, logout, role changes) in the audit log.

#### Cloudflare Workers Gotchas

1. **No global state.** Each request is independent. You can't store things in memory between requests.
2. **Prisma must be per-request.** The `prismaMiddleware` creates a new PrismaClient for each request and disconnects it after.
3. **No filesystem.** You can't read files. Everything must come from the request or environment variables.
4. **Short execution time.** Workers have a 30-second limit. Auth operations are fast (DB lookups), so this isn't an issue.
5. **`nodejs_compat` flag** is required. It enables Node.js APIs like `crypto` that we use for token generation.

#### Common Pitfalls

| Pitfall | Solution |
|---|---|
| Forgetting to check if user is deactivated | Always check `isActive` and `isSuspended` in login flow |
| Returning `passwordHash` in responses | Exclude it explicitly in repository queries or service mapping |
| Using plain string comparison for tokens | Use `crypto.timingSafeEqual` to prevent timing attacks |
| Not rotating session token on role change | Rotate token whenever privileges change |
| Admin demoting themselves | Check `userId !== targetUserId` before role change |
| Not validating input | Always use Zod schemas before processing |
| Storing session token in localStorage | Use HTTP-only cookies (prevents XSS access) |

#### How to Add a New Protected Endpoint

1. Add the route in `{entity}.routes.ts`
2. Apply middleware: `router.get('/endpoint', requireAuth, handler)`
3. In the handler, access the user via `c.get('user')`
4. The user object contains `id`, `email`, `role`, `plan`
5. Check permissions in the service layer if needed

Example:
```typescript
router.get('/my-saved-lists', requireAuth, requireRole('REGISTERED'), async (c) => {
  const user = c.get('user'); // { id, email, role, plan }
  const lists = await service.getSavedLists(user.id);
  return c.json({ data: lists });
});
```

#### How to Add a New Admin Endpoint

1. Add the route in `admin.routes.ts`
2. Apply middleware: `router.get('/admin/endpoint', requireAuth, requireRole('ADMIN'), handler)`
3. The handler can access any user's data (admin has full access)
4. Always create an audit log entry for admin actions

---

*End of Architecture Document*
