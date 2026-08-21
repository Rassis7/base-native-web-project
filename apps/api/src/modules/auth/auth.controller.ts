import type { FastifyReply, FastifyRequest } from "fastify";
import type { LoginInput } from "./auth.schema.js";
import { login, me, refreshAccessToken, revokeTokens } from "./auth.service.js";
import { getEnv } from "../../config/env.js";
import { UnauthorizedError } from "../../shared/errors/app-error.js";
import { HTTP_CODE } from "../../shared/http/codes.js";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/api/auth",
};

function setRefreshCookie(reply: FastifyReply, token: string) {
  const env = getEnv();
  reply.setCookie("refresh_token", token, {
    ...COOKIE_OPTIONS,
    secure: env.NODE_ENV === "production",
    maxAge: env.JWT_REFRESH_TTL_DAYS * 24 * 60 * 60,
  });
}

function getRefreshToken(request: FastifyRequest): string {
  const { refresh_token } = request.cookies;
  if (!refresh_token) {
    throw new UnauthorizedError("No refresh token provided", "MISSING_REFRESH_TOKEN");
  }
  return refresh_token;
}

export async function loginHandler(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  const body = request.body as LoginInput;
  const result = await login(request.server.prisma, request.server.jwt, body);

  setRefreshCookie(reply, result.refreshToken);

  reply.code(HTTP_CODE.OK).send({
    accessToken: result.accessToken,
    user: result.user,
  });
}

export async function meHandler(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  const userId = (request as unknown as Record<string, unknown>).userId as string;

  const user = await me(request.server.prisma, userId);
  reply.code(HTTP_CODE.OK).send(user);
}

export async function refreshTokenHandler(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const currentToken = getRefreshToken(request);
  const result = await refreshAccessToken(request.server.prisma, request.server.jwt, currentToken);

  setRefreshCookie(reply, result.refreshToken);

  reply.code(HTTP_CODE.OK).send({
    accessToken: result.accessToken,
    user: result.user,
  });
}

export async function logoutHandler(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  const refreshToken = request.cookies.refresh_token;
  await revokeTokens(request.server.prisma, refreshToken);

  reply.clearCookie("refresh_token", { path: "/api/auth" });
  reply.code(HTTP_CODE.NO_CONTENT).send();
}
