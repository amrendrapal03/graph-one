import type { ListUsersQuery, UpdateUserInput } from "./contracts.js";
import { UserNotFoundError } from "./errors.js";
import type { ListUsersResult, UserRepository, UserRecord } from "./repository.js";

export class UsersService {
  constructor(private readonly repository: UserRepository) {}

  async getUser(id: string): Promise<UserRecord> {
    const user = await this.repository.findById(id);
    if (!user) {
      throw new UserNotFoundError(id);
    }
    return user;
  }

  async updateUser(id: string, input: UpdateUserInput): Promise<UserRecord> {
    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new UserNotFoundError(id);
    }
    return this.repository.update(id, input);
  }

  async listUsers(query: ListUsersQuery): Promise<ListUsersResult> {
    return this.repository.listUsers(query);
  }
}
