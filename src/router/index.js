import { createRouter, createWebHistory } from "vue-router"

import CadastroSala from "@/views/CadastroSala.vue"
import CadastrarProfessor from "@/views/CadastrarProfessor.vue"
import ReservarSala from "@/views/ReservarSala.vue"
const routes =[
    {
    path: '/',
    component: CadastrarProfessor
},
{
    path: '/salas',
    component: CadastroSala
},
{
    path: '/reservas',
    component: ReservarSala    
}

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router