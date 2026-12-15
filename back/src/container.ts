import { fileURLToPath } from "node:url"
import type { UserRepository } from "./repository/user.repository.js"
import type { RdvRepository } from "./repository/rdv.repository.js"
import { JsonFileUserRepository } from "./repository/json-file-user.repository.js"
import { JsonFileRdvRepository } from "./repository/json-file-rdv.repository.js"
import { JsonFile } from "./repository/json-file"
import { AuthRouter } from "./routers/auth.router.js"
import { RdvRouter } from "./routers/rdv.router.js"
import type { Router } from "./routers/router"
import type { User } from "./domain/user"
import type { Rdv } from "./domain/rdv.js"
import { AuthService } from "./services/auth.service.js"
import { RdvService } from "./services/rdv.service.js"
import { userRecordSchema } from "./schemas/auth.schemas.js"
import { rdvRecordSchema } from "./schemas/rdv.schemas.js"


export type ContainerOptions = {
    storage: "json"
    /** Le dossier des fichiers JSON. */
    dataDir: string
    jwtSecret: string
}

const defaults: ContainerOptions = {
    storage: "json",
    dataDir: fileURLToPath(new URL("../data", import.meta.url)),
    jwtSecret: process.env.JWT_SECRET ?? "jzvbreziuvbhz"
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

        const RdvRepository: RdvRepository = new JsonFileRdvRepository(new JsonFile<Rdv>(`${config.dataDir}/rdv.json`,
            rdvRecordSchema
        ))

        const userRepository: UserRepository = new JsonFileUserRepository(new JsonFile<User>(`${config.dataDir}/users.json`, userRecordSchema))

        const authService = new AuthService(userRepository, config.jwtSecret)
        const rdvService = new RdvService(RdvRepository)

        this.routers = [new AuthRouter(authService), new RdvRouter(rdvService, authService)
            //  new BookRouter(bookService, authService), new PageRouter(pageService, authService),
        ]
    }
} 
