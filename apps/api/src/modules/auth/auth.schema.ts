import { z } from "zod";
import { userResponseSchema } from "../users/users.schema.js";

export const loginInputSchema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(1),
});

export type LoginInput = z.infer<typeof loginInputSchema>;

export const refreshInputSchema = z
  .object({
    refreshToken: z.string().optional(),
  })
  .nullable()
  .optional();

export type RefreshInput = z.infer<typeof refreshInputSchema>;

export const loginResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  user: userResponseSchema,
});

export type LoginResponse = z.infer<typeof loginResponseSchema>;

export const meResponseSchema = userResponseSchema;

export const refreshTokenResponseSchema = loginResponseSchema;

export type RefreshTokenResponse = z.infer<typeof refreshTokenResponseSchema>;

export const tokenPayloadSchema = z.object({
  sub: z.string(),
  iat: z.number(),
  exp: z.number(),
});

export type TokenPayload = z.infer<typeof tokenPayloadSchema>;
