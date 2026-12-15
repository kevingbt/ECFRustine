import { request } from "./http"
import type { Creneau, Rdv } from "../types"

export function listRdv(date: string) {
    const url = `/rdv?date=${date}`
    return request<Rdv[]>(url)
}

export function createRdv(nom: string, prenom: string, email: string, date: string, creneau: Creneau, prestation: string) {
    return request<Rdv>("/rdv", {
        method: "POST",
        body: JSON.stringify({ nom, prenom, email, date, creneau, prestation }),
    })
}

export function getCreneaux(date: string) {
    const url = `/rdv/creneaux?date=${date}`
    return request<Creneau[]>(url)
}