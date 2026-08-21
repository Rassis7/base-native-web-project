import { z } from "zod";

export const userResponseSchema = z.object({
  id: z.string(),
  email: z.string(),
  name: z.string(),
  active: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type UserResponse = z.infer<typeof userResponseSchema>;

export const loginInputSchema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(1),
});

export type LoginInput = z.infer<typeof loginInputSchema>;

export const loginResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  user: userResponseSchema,
});

export type LoginResponse = z.infer<typeof loginResponseSchema>;

export type RefreshTokenResponse = LoginResponse;

export const refreshInputSchema = z
  .object({
    refreshToken: z.string().optional(),
  })
  .nullable()
  .optional();

export type RefreshInput = z.infer<typeof refreshInputSchema>;