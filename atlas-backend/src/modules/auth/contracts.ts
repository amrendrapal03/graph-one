import { z } from "zod";

export const registerRequestSchema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(8).max(128),
});

export const loginRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const authUserResponseSchema = z.object({
  id: z.string(),
  email: z.string(),
  name: z.string().nullable(),
  imageUrl: z.string().nullable(),
  role: z.enum(["USER", "ADMIN"]),
  plan: z.enum(["FREE", "PRO", "ENTERPRISE"]),
  createdAt: z.date(),
});

export type RegisterRequest = z.infer<typeof registerRequestSchema>;
export type LoginRequest = z.infer<typeof loginRequestSchema>;
export type AuthUserResponse = z.infer<typeof authUserResponseSchema>;

export type UserRole = "USER" | "ADMIN";
export type UserPlan = "FREE" | "PRO" | "ENTERPRISE";
