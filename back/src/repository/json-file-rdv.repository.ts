import { CRENEAUX, type NewRdv, type Rdv, type Creneau } from "../domain/rdv"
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

    findByDate(date: string): Rdv[] {
        return this.rdvs.filter((rdv) => rdv.date === date)
    }

    findCreneauByDate(date: string): Creneau[] {
        const rdv = this.findByDate(date)
        const creneaux = rdv.map((rdv) => rdv.creneau) //on liste tous les créneaux des rdv pour la date donnée
        const occurences: Record<Creneau, number> = {} as Record<Creneau, number>
        for (const creneau of creneaux) {
            occurences[creneau] = (occurences[creneau] || 0) + 1 //on compte le nombre d'occurences de chaque créneau
        }
        return CRENEAUX.filter((creneau) => (occurences[creneau] ?? 0) < 3) //on retourne uniquement les créneaux disponibles
    }

    create(data: NewRdv): Rdv {
        const id = Math.max(0, ...this.rdvs.map((rdv) => rdv.id)) + 1
        const rdv: Rdv = { ...data, id }
        this.rdvs.push(rdv)
        this.file.write(this.rdvs)
        return rdv
    }

}
