import cors from "@fastify/cors"
import Fastify, { type FastifyInstance } from "fastify"
import { hasZodFastifySchemaValidationErrors, serializerCompiler, validatorCompiler } from "fastify-type-provider-zod"
import type { Container } from "./container.js"
import { ConflictError, DomainError, NotFoundError, UnauthorizedError, ValidationError } from "./errors/domain.error.js"

export type AppOptions = {
    logger?: boolean
    /** L'origine du front autorisée par CORS. */
    webOrigin?: string
}

/** Le corps de toute réponse d'erreur de l'API. */
export type ErrorBody = {
    error: string
    message: string
    details?: { path: string; message: string }[]
}

/** Construit l'application sans la lancer : `server.ts` la lance, les tests l'appellent par `app.inject`. */
export function buildApp(container: Container, options: AppOptions = {}): FastifyInstance {
    const app = Fastify({ logger: options.logger ?? false })

    // Zod valide les params et les bodies déclarés dans `schema`, à la place de JSON Schema.
    app.setValidatorCompiler(validatorCompiler)
    app.setSerializerCompiler(serializerCompiler)

    //  le front (port 5173) a le droit d'appeler l'API (port 3000).
    app.register(cors, {
        origin: options.webOrigin ?? "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"],
    })

    // une route qui n'existe pas répond 404 RouteNotFound ; le front affiche « Route non implémentée ».
    app.setNotFoundHandler((request, reply) => {
        const body: ErrorBody = { error: "RouteNotFound", message: `Route ${request.method} ${request.url} inconnue` }
        return reply.code(404).send(body)
    })

    app.setErrorHandler((error, request, reply) => {

        if (error instanceof DomainError) {
            if (error instanceof NotFoundError) {
                const body: ErrorBody = { error: error.name, message: error.message }
                return reply.code(404).send(body)
            }
            if (error instanceof ValidationError) {
                const body: ErrorBody = { error: error.name, message: error.message }
                return reply.code(400).send(body)
            }
            if (error instanceof ConflictError) {
                const body: ErrorBody = { error: error.name, message: error.message }
                return reply.code(409).send(body)
            }
            if (error instanceof UnauthorizedError) {
                const body: ErrorBody = { error: error.name, message: error.message }
                return reply.code(401).send(body)
            }
        }

        if (hasZodFastifySchemaValidationErrors(error)) {
            const details = error.validation.map((issue) => ({
                path: issue.instancePath,
                message: issue.message ?? "Valeur invalide",
            }))
            const body: ErrorBody = {
                error: "ValidationError",
                message: details.map((detail) => detail.message).join(", "),
                details,
            }
            return reply.code(400).send(body)
        }

        if (
            error instanceof Error &&
            "statusCode" in error &&
            typeof error.statusCode === "number" &&
            error.statusCode >= 400 &&
            error.statusCode < 500
        ) {
            const body: ErrorBody = { error: error.name, message: error.message }
            return reply.code(error.statusCode).send(body)
        }

        request.log.error(error)
        const body: ErrorBody = { error: "InternalServerError", message: "Erreur interne du serveur" }
        return reply.code(500).send(body)
    })

    for (const router of container.routers) router.register(app)

    return app
}