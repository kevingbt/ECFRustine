export abstract class DomainError extends Error {
  constructor(message: string) {
    super(message)
    this.name = new.target.name
  }
}

/** La ressource demandée n'existe pas : 404. */
export class NotFoundError extends DomainError {}

/** Les données sont bien formées mais une règle métier les refuse : 400. */
export class ValidationError extends DomainError {}

/** L'opération entre en conflit avec l'existant (doublon) : 409. */
export class ConflictError extends DomainError {}

/** Pas authorisé : 401 */
export class UnauthorizedError extends DomainError {}

