<script setup>
import axios from 'axios';
import { ref } from 'vue';


const nome = ref('');
const salas = ref([]);

async function cadastroSala() {
    const sala = {
        nome: nome.value
    }

    try{
        
    const res = await axios.post("http://localhost:8080/salas",sala);

    alert('Sala cadastrada com sucesso!');

    nome.value = "";

    } catch (error) {
        console.log(error);
        alert('Erro ao cadastrar!');
    }

}


</script>

<template>
    <main>
        
        <img src="../assets/logo.png" width="200">
        <section>
            <h2>Cadastrar Sala</h2>

            <input v-model="nome" placeholder="Ex: sala 01">
            

            <button @click="cadastroSala">Cadastrar Sala</button>
        </section>
    </main>
</template>