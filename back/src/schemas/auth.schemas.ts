import { z } from "zod"

export const loginSchema = z.object({
    email: z.string().trim().lowercase().email("Email invalide"),
    mdp: z.string().min(8, "8 caractères minimum"),
})

// on créer un type ts à partir du schéma zod 
export type LoginInput = z.infer<typeof loginSchema>

export const userRecordSchema = z.object({
    id: z.number().int(),
    email: z.string(),
    mdp: z.string(),
    role: z.enum(["mecanicien", "responsable"]),
})