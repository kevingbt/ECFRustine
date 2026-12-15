import { z } from "zod"
import { CRENEAUX } from "../domain/rdv"

export const rdvSchema = z.object({
    nom: z.string("Pas un string"),
    prenom: z.string("Pas un string"),
    email: z.string().trim().lowercase().email("Email invalide"),
    date: z.iso.date("Date invalide"),
    creneau: z.enum(CRENEAUX, "Créneau invalide"),
    prestation: z.string("Prestation invalide")
})

// on créer un type ts à partir du schéma zod 
export type RdvInput = z.infer<typeof rdvSchema>

export const rdvRecordSchema = z.object({
    id: z.number().int(),
    nom: z.string("Pas un string"),
    prenom: z.string("Pas un string"),
    email: z.string().trim().lowercase().email("Email invalide"),
    date: z.iso.date("Date invalide"),
    creneau: z.enum(CRENEAUX, "Créneau invalide"),
    prestation: z.string("Prestation invalide")
})

export const rdvSearchSchema = z.object({
    date: z.iso.date("Date invalide"),
    creneau: z.enum(CRENEAUX, "Créneau invalide").optional(),
})