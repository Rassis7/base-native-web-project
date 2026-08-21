import type { FastifyInstance, FastifyError } from "fastify";
import { isAppError } from "../shared/errors/app-error.js";
import { getEnv } from "../config/env.js";

export async function initErrorHandler(app: FastifyInstance) {
  const env = getEnv();
  const isProd = env.NODE_ENV === "production";

  app.setErrorHandler((rawError, request, reply) => {
    const error = rawError as Error;
    if (isAppError(error)) {
      reply.code(error.statusCode).send({
        error: error.code,
        message: error.message,
      });
      return;
    }

    const fastifyErr = error as FastifyError;

    if (fastifyErr.validation) {
      reply.code(400).send({
        error: "VALIDATION_ERROR",
        message: fastifyErr.message,
      });
      return;
    }

    if (fastifyErr.statusCode === 429) {
      reply.code(429).send({
        error: "TOO_MANY_REQUESTS",
        message: fastifyErr.message || "Too many requests",
      });
      return;
    }

    if (fastifyErr.statusCode === 401) {
      reply.code(401).send({
        error: "UNAUTHORIZED",
        message: fastifyErr.message || "Unauthorized",
      });
      return;
    }

    request.log.error({ err: error }, "Unhandled error");

    reply.code(500).send({
      error: "INTERNAL_SERVER_ERROR",
      message: isProd ? "An unexpected error occurred" : error.message,
    });
  });

  app.setNotFoundHandler((_request, reply) => {
    reply.code(404).send({
      error: "NOT_FOUND",
      message: "Route not found",
    });
  });
}
