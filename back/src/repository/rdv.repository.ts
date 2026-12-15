import type { NewRdv, Rdv } from "../domain/rdv"
export interface RdvRepository {
    findByDate(date: string): Rdv[]
    create(data: NewRdv): Rdv
}