import type { FastifyInstance } from "fastify"
import type { ZodTypeProvider } from "fastify-type-provider-zod"
import type { Router } from "./router.js"
import { loginSchema } from "../schemas/auth.schemas.js"
import type { AuthService } from "../services/auth.service.js"

export class AuthRouter implements Router {
    constructor(private auth: AuthService) { }

    register(app: FastifyInstance): void {
        const routes = app.withTypeProvider<ZodTypeProvider>()

        routes.post("/auth/register", { schema: { body: loginSchema } }, async (request, reply) => {
            const user = await this.auth.register(request.body)
            return reply.code(201).send(user)
        })

        routes.post("/auth/login", { schema: { body: loginSchema } }, async (request, reply) => {
            return this.auth.login(request.body)
        })

        routes.get("/auth/me", async (request) => {
            const token = request.headers.authorization?.replace("Bearer ", "") ?? ""
            const { id, email, role } = this.auth.authenticate(token)
            return { id, email, role }
        })
    }
}
