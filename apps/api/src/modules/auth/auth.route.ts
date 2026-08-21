import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "@fastify/type-provider-zod";
import {
  loginInputSchema,
  loginResponseSchema,
  meResponseSchema,
  refreshTokenResponseSchema,
} from "./auth.schema.js";
import {
  loginHandler,
  meHandler,
  refreshTokenHandler,
  logoutHandler,
} from "./auth.controller.js";
import { authGuard } from "./auth.guard.js";

export async function initAuthRoutes(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "POST",
    url: "/api/auth/login",
    schema: {
      tags: ["Auth"],
      description: "Authenticate with email and password. Returns an access token and sets a refresh token cookie.",
      body: loginInputSchema,
      response: {
        200: loginResponseSchema,
      },
    },
    handler: loginHandler,
  });

  app.withTypeProvider<ZodTypeProvider>().route({
    method: "GET",
    url: "/api/auth/me",
    preHandler: [authGuard],
    schema: {
      tags: ["Auth"],
      description: "Get the authenticated user's profile.",
      security: [{ bearerAuth: [] }],
      response: {
        200: meResponseSchema,
      },
    },
    handler: meHandler,
  });

  app.withTypeProvider<ZodTypeProvider>().route({
    method: "POST",
    url: "/api/auth/refresh-token",
    schema: {
      tags: ["Auth"],
      description: "Rotate the refresh token and get a new access token.",
      response: {
        200: refreshTokenResponseSchema,
      },
    },
    handler: refreshTokenHandler,
  });

  app.withTypeProvider<ZodTypeProvider>().route({
    method: "POST",
    url: "/api/auth/logout",
    schema: {
      tags: ["Auth"],
      description: "Revoke the current session and clear the refresh token cookie.",
    },
    handler: logoutHandler,
  });
}
