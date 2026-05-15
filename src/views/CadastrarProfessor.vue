<script setup>
import axios from 'axios';
import { ref, onMounted } from 'vue';

//estados
const nome = ref('');
const email = ref('');
const role = ref('PROFESSOR');
const usuarios = ref([]);

async function cadastrarUsuario() {
    const usuarios = {
        nome:nome.value,
        email:email.value,
        role:role.value
    }
    console.log(usuarios);

    try {const res = await axios.post("http://localhost:8080/usuarios",usuarios)
        
    if(res){
        alert("Usuário cadastrado com sucesso!");
    }
    nome.value =  "";
    email.value = "";
    carregarUsuarios();} catch (erro) {
        console.log("Status:", erro.response?.status);
        console.log("Erro do backend:", erro.response?.data);
        console.log("Mensagem:", erro.message);

        alert("Erro ao cadastrar. Veja o console.");
    }
}
async function carregarUsuarios() {
    const response = await axios.get("http://localhost:8080/usuarios");
    usuarios.value = response.data;

}
onMounted(()=>{
    carregarUsuarios()
})


</script>
<template>
    <main class="container px-6">
        <section class="app-card w-full max-w-md p-8 space-y-8">
            <img src="@/assets/logo.png" width="200" alt="logo da escola"/>
            <div class="text-center">
                <h1 class="text-title text-3xl font-bold">Sistema de Cadastro de Professores</h1>
                <p class="text-description mt-2 text-sm">Cadastre Professores para usar o Sistema.</p>
            </div>

            <div class="flex flex-col gap-8">
                <div class="flex flex-col gap-4">
                    <h3 class="text-subtitle text-lg font-semibold text-center">Cadastrar Professor</h3>
                
                    <input v-model="nome"
                    class="form-input w-full px-4 py-3" 
                    placeholder="Nome...">

                    <input v-model="email" 
                    class="form-input w-full px-4 py-3" 
                    placeholder="Email...">

                    <select v-model="role" class="form-input px-4 py-3">
                        <option value="PROFESSOR">Professor</option>
                        <option value="ADMIN">Administrador</option>
                    </select>

                </div>

                    <button class="primary-button w-full px-4 py-3 font-semibold mt-10"
                    @click="cadastrarUsuario">
                        Cadastrar
                    </button>
                
            </div>
            <div>
                <div class="mt-8">

                    <h3 class="text-subtitle text-lg font-semibold text-center">
                        Professores cadastrados
                    </h3>

                    <ul class="mt-4 space-y-2">
                        <li 
                            v-for="usuario in usuarios" 
                            :key="usuario.id"
                            class="app-card px-4 py-3"
                        >
                            <strong>{{ usuario.nome }}</strong>
                            <p>{{ usuario.email }}</p>
                            <small>{{ usuario.role }}</small>
                        </li>
                    </ul>
                </div>
            </div>

        </section>
    </main>
</template>