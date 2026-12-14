import type { UserRepository } from "../repository/user.repository.js"
import { ConflictError, UnauthorizedError } from "../errors/domain.error.js"
import type { User } from "../domain/user"
import type { LoginInput } from "../schemas/auth.schemas.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export class AuthService {
  constructor(
    private readonly users: UserRepository,
    private readonly jwtSecret: string,
  ) { }

  register(input: LoginInput): { id: number; email: string } {
    if (this.users.findByEmail(input.email)) throw new ConflictError("Email déjà utilisé")
    const user = this.users.create({
      email: input.email,
      mdp: bcrypt.hashSync(input.mdp, 10),
      role: "mecanicien",
    })
    return { id: user.id, email: user.email }
  }

  login(input: LoginInput): { token: string } {
    const user = this.users.findByEmail(input.email)
    if (!user || !bcrypt.compareSync(input.mdp, user.mdp)) {
      throw new UnauthorizedError("Identifiants invalides")
    }
    const token = jwt.sign({ sub: String(user.id) }, this.jwtSecret, { expiresIn: "1h" })
    return { token }
  }

  authenticate(token: string): User {
    try {
      const payload = jwt.verify(token, this.jwtSecret)
      const user = typeof payload === "object" ? this.users.findById(Number(payload.sub)) : undefined
      if (!user) throw new UnauthorizedError("Token invalide")
      return user
    } catch {
      throw new UnauthorizedError("Token invalide")
    }
  }
}