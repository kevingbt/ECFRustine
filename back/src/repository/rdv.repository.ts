import type { NewRdv, Rdv, Creneau } from "../domain/rdv"
export interface RdvRepository {
    findByTime(date: string, creneau?: Creneau): Rdv[]
    create(data: NewRdv): Rdv
}