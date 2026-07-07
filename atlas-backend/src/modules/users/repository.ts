import type { ListUsersQuery, UpdateUserInput, UserPlan, UserRole } from "./contracts.js";

export interface UserRecord {
  id: string;
  email: string;
  name?: string | undefined;
  imageUrl?: string | undefined;
  role: UserRole;
  plan: UserPlan;
  createdAt: Date;
  updatedAt: Date;
}

export interface ListUsersResult {
  items: UserRecord[];
  total: number;
  page: number;
  limit: number;
}

export interface UserRepository {
  findById(id: string): Promise<UserRecord | null>;
  update(id: string, input: UpdateUserInput): Promise<UserRecord>;
  listUsers(query: ListUsersQuery): Promise<ListUsersResult>;
}
