import { ref } from "vue"
import { router } from "./router"

const API = "api"
export const token = ref<string | null>(localStorage.getItem("token"))

async function post(path: string, body: object) {
    const response = await fetch(`${API}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.message ?? "Erreur")
    return data
}

export function register(email: string, mdp: string) {
    return post("/auth/register", { email, mdp })
}

export async function login(email: string, mdp: string) {
    const data = await post("/auth/login", { email, mdp })
    token.value = data.token
    localStorage.setItem("token", data.token)
}

export function logout() {
    token.value = null
    localStorage.removeItem("token")
}

export async function getUser() {
    if (!token.value) return null

    const response = await fetch(`${API}/auth/me`, {
        headers: { Authorization: `Bearer ${token.value}` },
    })
    if (!response.ok) {
        logout()
        return null
    }
    return (await response.json()) as { id: number; email: string; role: "mecanicien" | "responsable" }
}