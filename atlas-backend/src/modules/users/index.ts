import { PrismaUsersRepository } from "./prisma-repository.js";
import { createUsersRoutes } from "./routes.js";
import { UsersService } from "./service.js";

export function buildUsersModule() {
  return createUsersRoutes(
    (c) => new UsersService(new PrismaUsersRepository(c.var.prisma)),
  );
}

export { UsersService } from "./service.js";
export { PrismaUsersRepository } from "./prisma-repository.js";
export type { UserRepository } from "./repository.js";
export type { UpdateUserInput } from "./contracts.js";
