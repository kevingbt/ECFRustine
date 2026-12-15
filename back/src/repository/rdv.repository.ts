import type { NewRdv, Rdv, Creneau } from "../domain/rdv"
export interface RdvRepository {
    findByDate(date: string): Rdv[]
    findCreneauByDate(date: string): Creneau[]
    create(data: NewRdv): Rdv
}