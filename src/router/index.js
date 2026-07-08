import { createRouter, createWebHistory} from "vue-router";
import LoginView from "@/views/LoginView.vue";
import CadastrarView from "@/views/CadastrarView.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: "Login", 
            component: LoginView
        },

        {
            path: "/cadastrar",
            name: "cadastrar",
            component: CadastrarView
        }
    ]
});

export default router;