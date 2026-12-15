import { createRouter, createWebHistory } from "vue-router"
import { getUser } from "./auth"
import AccueilView from "./views/AccueilView.vue"
import AdminView from "./views/AdminView.vue"
import RegisterView from "./views/RegisterView.vue"
import LoginView from "./views/LoginView.vue"

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: "/", name: "accueil", component: AccueilView },
        { path: "/:pathMatch(.*)*", redirect: "/" },
        { path: "/login", name: "login", component: LoginView },
        { path: "/admin", name: "admin", component: AdminView, meta: { auth: true } },
        { path: "/register", name: "register", component: RegisterView },
    ],
})

router.beforeEach(async (to) => { //fonction qui s'exécute avant chaque changement de route et permet la vérification de l'auth
    if (!to.meta.auth) return true

    const user = await getUser()
    if (!user) return { name: "login" }
    if (to.meta.role && user.role !== to.meta.role) return { name: "accueil" }
    return true
})