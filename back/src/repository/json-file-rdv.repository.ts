import type { NewRdv, Rdv, Creneau } from "../domain/rdv"
import type { RdvRepository } from "./rdv.repository.js"
import type { JsonFile } from "./json-file.js"

/**
 * Lire le fichier une fois à la construction, le réécrire après chaque create, update, delete.
 * Id neuf : le plus grand id existant plus un (un redémarrage ne doit pas repartir à 1).
 */
export class JsonFileRdvRepository implements RdvRepository {
    private rdvs: Rdv[]

    constructor(private readonly file: JsonFile<Rdv>) {
        this.rdvs = file.read()
    }

    findByTime(date: string, creneau?: Creneau): Rdv[] {
        const rdv = this.rdvs.filter((rdv) => rdv.date === date)
        if (creneau) {
            return rdv.filter((rdvAjd) => rdvAjd.creneau == creneau)
        } else {
            return rdv
        }
    }

    create(data: NewRdv): Rdv {
        const id = Math.max(0, ...this.rdvs.map((rdv) => rdv.id)) + 1
        const rdv: Rdv = { ...data, id }
        this.rdvs.push(rdv)
        this.file.write(this.rdvs)
        return rdv
    }

}
