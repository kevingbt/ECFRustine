export type User = { id: number, email: string, mdp: string, role: "mecanicien" | "responsable" };

export type NewUser = Omit<User, "id">
