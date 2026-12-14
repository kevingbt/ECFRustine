import type { FastifyInstance } from "fastify"

export interface Router {
    register(app: FastifyInstance): void
}
