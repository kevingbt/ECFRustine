import { token, logout } from "../auth"

const API = "/api"

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${API}${path}`, {
        ...options,
        headers: {
            ...(options.body ? { "Content-Type": "application/json" } : {}),
            ...(token.value ? { Authorization: `Bearer ${token.value}` } : {}),
        },
    })

    const data = await response.json()
    if (response.status === 401) logout()
    if (!response.ok) throw new Error(data.message ?? "Erreur")
    return data as T
}