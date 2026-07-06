import type { UserPlan, UserRole } from "./contracts.js";

export interface UserRecord {
  id: string;
  email: string;
  passwordHash: string | null;
  name: string | null;
  imageUrl: string | null;
  role: UserRole;
  plan: UserPlan;
  createdAt: Date;
}

export interface SessionRecord {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  createdAt: Date;
}

export interface PasswordResetTokenRecord {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  usedAt: Date | null;
  createdAt: Date;
}

export interface CreateUserData {
  email: string;
  passwordHash: string;
}

export interface CreateSessionData {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
}

export interface CreatePasswordResetTokenData {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
}

export interface AuthRepository {
  findUserByEmail(email: string): Promise<UserRecord | null>;
  findUserById(id: string): Promise<UserRecord | null>;
  createUser(data: CreateUserData): Promise<UserRecord>;
  createSession(data: CreateSessionData): Promise<SessionRecord>;
  findSessionByTokenHash(tokenHash: string): Promise<SessionRecord | null>;
  findSessionById(id: string): Promise<SessionRecord | null>;
  listSessionsByUserId(userId: string): Promise<SessionRecord[]>;
  deleteSession(id: string): Promise<void>;
  createPasswordResetToken(data: CreatePasswordResetTokenData): Promise<PasswordResetTokenRecord>;
  findPasswordResetTokenByHash(tokenHash: string): Promise<PasswordResetTokenRecord | null>;
  markPasswordResetTokenUsed(id: string): Promise<void>;
  updateUserPassword(id: string, passwordHash: string): Promise<void>;
  deleteSessionsByUserId(userId: string): Promise<void>;
  consumePasswordResetToken(
    tokenId: string,
    userId: string,
    passwordHash: string,
  ): Promise<boolean>;
}
