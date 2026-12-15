import type { NewUser, User } from "../domain/user"
import type { UserRepository } from "./user.repository.js"
import type { JsonFile } from "./json-file.js"

/**
 * Lire le fichier une fois à la construction, le réécrire après chaque create, update, delete.
 * Id neuf : le plus grand id existant plus un (un redémarrage ne doit pas repartir à 1).
 */
export class JsonFileUserRepository implements UserRepository {
    private users: User[]

    constructor(private readonly file: JsonFile<User>) {
        this.users = file.read()
    }

    findByEmail(email: string): User | undefined {
        return this.users.find((user) => user.email === email)
    }

    findById(id: number): User | undefined {
        return this.users.find((user) => user.id === id)
    }

    create(data: NewUser): User {
        const id = Math.max(0, ...this.users.map((user) => user.id)) + 1
        const user: User = { ...data, id }
        this.users.push(user)
        this.file.write(this.users)
        return user
    }

}
