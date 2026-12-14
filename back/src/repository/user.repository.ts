import type { NewUser, User } from "../domain/user"

export interface UserRepository {
    findById(id: number): User | undefined
    findByEmail(email: string): User | undefined
    create(data: NewUser): User
}