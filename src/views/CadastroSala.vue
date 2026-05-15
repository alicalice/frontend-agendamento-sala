<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';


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

    await carregarSalas();

    } catch (error) {
        console.log(error);
        alert('Erro ao cadastrar!');
    }

}
onMounted(() => {
    carregarSalas();
});


async function carregarSalas() {
    const response = await axios.get("http://localhost:8080/salas");
    salas.value = response.data;
}



</script>

<template>
    <main>
       
        <img src="../assets/logo.png" width="200">
        <section>

            <div>
            <h2>Cadastrar Sala</h2>

            <input v-model="nome" placeholder="Ex: sala 01">
            

            <button @click="cadastroSala">Cadastrar Sala</button>
            </div>
            <div >
                
                <h3>Salas cadastradas</h3>

                <ul>
                    <li v-for="sala in salas" :key="sala.id">
                        {{ sala.nome }}
                    </li>
                </ul>

            </div>
        </section>
    </main>
</template>