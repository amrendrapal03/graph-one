import { z } from "zod";

export const userRoles = ["USER", "ADMIN"] as const;
export const userPlans = ["FREE", "PRO", "ENTERPRISE"] as const;

export const userRoleSchema = z.enum(userRoles);
export const userPlanSchema = z.enum(userPlans);

export const userIdParamsSchema = z.object({
  id: z.string().min(1),
});

export const updateUserSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  imageUrl: z.string().url().max(500).optional(),
});

export type UserRole = (typeof userRoles)[number];
export type UserPlan = (typeof userPlans)[number];
export type UpdateUserInput = z.infer<typeof updateUserSchema>;

export const listUsersQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1).optional(),
  limit: z.coerce.number().int().positive().max(100).default(20).optional(),
  search: z.coerce.string().trim().optional(),
  role: userRoleSchema.optional(),
  plan: userPlanSchema.optional(),
});

export type ListUsersQuery = z.infer<typeof listUsersQuerySchema>;
