export const CRENEAUX = ["9:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17h00"] as const;

export type Creneau = (typeof CRENEAUX)[number]

export type Rdv = { id: number, nom: string, prenom: string, email: string, date: string, creneau: Creneau, prestation: string }

export type NewRdv = Omit<Rdv, "id">