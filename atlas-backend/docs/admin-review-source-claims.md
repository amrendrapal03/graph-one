# Admin Review and Source Claims Module

## Overview

This module handles data quality for the GraphOne platform. When ingestion
extracts a fact from an external source, it creates a Source Claim. Claims that
are unresolved, conflicting, missing evidence, manually flagged, or below the
confidence threshold enter the Admin Review Queue.

## API Endpoints

### Source Claims

| Method | Path | Authentication | Description |
| --- | --- | --- | --- |
| POST | `/api/source-claims` | Ingestion Bearer token + `x-actor-id` | Create a source claim |
| GET | `/api/source-claims` | Admin Bearer token + `x-admin-id` | List and filter claims |
| GET | `/api/source-claims/:id` | Admin Bearer token + `x-admin-id` | Retrieve one claim |

### Admin Review Queue

| Method | Path | Authentication | Description |
| --- | --- | --- | --- |
| GET | `/api/admin/review-queue` | Admin Bearer token + `x-admin-id` | List queue items |
| GET | `/api/admin/review-queue/:id` | Admin Bearer token + `x-admin-id` | Get one item |
| POST | `/api/admin/review-queue/:id/assign` | Admin Bearer token + `x-admin-id` | Assign a reviewer |
| POST | `/api/admin/review-queue/:id/approve` | Admin Bearer token + `x-admin-id` | Approve a claim |
| POST | `/api/admin/review-queue/:id/reject` | Admin Bearer token + `x-admin-id` | Reject a claim |
| POST | `/api/admin/review-queue/:id/merge` | Admin Bearer token + `x-admin-id` | Merge a duplicate |

## Architecture

```text
routes.ts         -> HTTP layer (Hono)
  |
service.ts        -> Business logic (framework-agnostic)
  |
prisma-repository -> Data access (Prisma + Neon adapter)
```

- `contracts.ts` - Zod schemas and TypeScript types
- `errors.ts` - Structured module errors
- `auth.ts` - Bearer-token verification and audit actor extraction
- `repository.ts` - Repository contract used by Prisma and tests

## Worker Secrets

Use separate secrets for ingestion and administrative access:

```bash
npx wrangler secret put INGESTION_TOKEN
npx wrangler secret put ADMIN_TOKEN
```

Actor headers identify the authenticated caller in the audit trail. They do not
grant access by themselves.

## Unresolved Entities

Every source claim includes `entityName`. `entityId` remains optional while
entity resolution is pending. An unresolved claim always enters review and
cannot be auto-approved. Claims without an entity ID are not compared against
one another as entity conflicts.

## Ingestion Integration

The ingestion module can call the framework-independent service directly:

```typescript
import {
  AdminReviewService,
  PrismaAdminReviewRepository,
} from "./modules/admin-review/index.js";

const repository = new PrismaAdminReviewRepository(prisma);
const service = new AdminReviewService(repository);
await service.createSourceClaim(claimData, actorId);
```
