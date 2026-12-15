import { fileURLToPath } from "node:url"
import type { UserRepository } from "./repository/user.repository.js"
import { JsonFileUserRepository } from "./repository/json-file-user.repository.js"
import { JsonFile } from "./repository/json-file"
import { AuthRouter } from "./routers/auth.router.js"
import type { Router } from "./routers/router"
import type { User } from "./domain/user"
import { AuthService } from "./services/auth.service.js"
import { userRecordSchema } from "./schemas/auth.schemas.js"

export type Storage = "json"

const STORAGE: Storage = "json"

export type ContainerOptions = {
    storage: Storage
    /** Le dossier des fichiers JSON. */
    dataDir: string
    jwtSecret: string
}

const defaults: ContainerOptions = {
    storage: STORAGE,
    dataDir: fileURLToPath(new URL("../data", import.meta.url)),
    // jwtSecret: "jzvbreziuvbhz"
    jwtSecret: process.env.JWT_SECRET ?? "secret-de-dev-uniquement"
}

/**
 * Le seul endroit qui fait des `new` sur les classes du projet.
 */
export class Container {
    readonly routers: readonly Router[]

    constructor(options: Partial<ContainerOptions> = {}) {
        const config: ContainerOptions = { ...defaults, ...options }

        // const bookRepository: BookRepository =
        //     config.storage === "json"
        //         ? new JsonFileBookRepository(
        //             new JsonFile<BookRecord>(`${config.dataDir}/books.json`, bookRecordSchema),
        //         )
        //         : new InMemoryBookRepository()

        // const pageRepository: PageRepository =
        //     config.storage === "json"
        //         ? new JsonFilePageRepository(
        //             new JsonFile<Page>(`${config.dataDir}/pages.json`, pageRecordSchema),
        //         )
        //         : new InMemoryPageRepository()

        const userRepository: UserRepository = new JsonFileUserRepository(new JsonFile<User>(`${config.dataDir}/users.json`, userRecordSchema))

        const authService = new AuthService(userRepository, config.jwtSecret)

        this.routers = [new AuthRouter(authService),
            //  new BookRouter(bookService, authService), new PageRouter(pageService, authService),
        ]
    }
} 
