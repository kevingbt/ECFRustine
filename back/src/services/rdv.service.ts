import type { Rdv, Creneau } from "../domain/rdv"
import { ConflictError, NotFoundError } from "../errors/domain.error"
import type { RdvRepository } from "../repository/rdv.repository"
import type { RdvInput } from "../schemas/rdv.schemas"

export class RdvService {
    constructor(
        private rdvs: RdvRepository,
    ) { }

    /** Les rendez vous pour une date ou un créneau donné. Lever une NotFoundError s'ils n'existent pas. */
    getByTime(date: string, creneau?: Creneau): Rdv[] {
        const rdvs = this.rdvs.findByTime(date, creneau)
        if (!rdvs) throw new NotFoundError("Rendez-vous introuvable")

        return { ...rdvs }
    }

    /**
     * Créer un rendez-vous
     * Lever une ConflictError si un rendez vous est demandé sur un créneau non disponible (+ de 3 rdv sur le même).
     */
    create(input: RdvInput): Rdv {

        const rdvCreneau = this.rdvs.findByTime(input.date, input.creneau);
        if (rdvCreneau.length >= 3) throw new ConflictError("Aucun rendez-vous disponible à ce créneau")

        const rdv = this.rdvs.create({
            nom: input.nom,
            prenom: input.prenom,
            email: input.email,
            date: input.date,
            creneau: input.creneau,
            prestation: input.prestation
        })
        return { ...rdv }
    }
}
