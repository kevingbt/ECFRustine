import type { FastifyInstance } from "fastify"
import type { ZodTypeProvider } from "fastify-type-provider-zod"
import type { Router } from "./router.js"
import { rdvSchema, rdvSearchSchema } from "../schemas/rdv.schemas.js"
import type { AuthService } from "../services/auth.service"
import type { RdvService } from "../services/rdv.service.js"

export class RdvRouter implements Router {
    constructor(
        private rdv: RdvService,
        private auth: AuthService) { }

    register(app: FastifyInstance): void {
        const routes = app.withTypeProvider<ZodTypeProvider>()

        routes.get("/rdv", { schema: { querystring: rdvSearchSchema } },
            async (request) => {
                const token = request.headers.authorization?.replace("Bearer ", "") ?? ""
                this.auth.authenticate(token) //impose à mon utilisateur d'avoir un compte pour récupérer les rdvs
                return this.rdv.getByDate(request.query.date)
            }
        )

        routes.post("/rdv", { schema: { body: rdvSchema } }, async (request, reply) => {
            const rdv = await this.rdv.create(request.body)
            return reply.code(201).send(rdv)
        })

        routes.get("/rdv/creneaux", { schema: { querystring: rdvSearchSchema } },
            async (request) => {
                return this.rdv.findCreneau(request.query.date)
            }
        )
    }
}
