<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';


const usuarios = ref([]);
const salas = ref([]);
const reservas = ref([]);


const usuarioId = ref('');
const salaId = ref('');
const data = ref('');
const horaInicio = ref('');
const horaFim = ref('');

async function Reservar() {
    const reserva = {
        data:data.value,
        horaInicio:horaInicio.value,
        horaFim:horaFim.value,
        status: 'PENDENTE',

        usuario:{
            id:usuarioId.value
        },
        sala:{
            id:salaId.value
        }
    }


    

    try{ console.log(reserva);
        
        const res = await axios.post('http://localhost:8080/reservas',reserva)

        if(res){
            alert("Reserva Realizada")
        }
    } catch (error){
        console.log(error);
    }


}

onMounted(()=>{
carregarDados()});

async function carregarDados() {
    usuarios.value = (await axios.get('http://localhost:8080/usuarios')).data;
    salas.value = (await axios.get('http://localhost:8080/salas')).data;

    reservas.value = (await axios.get('http://localhost:8080/reservas')).data;
}



</script>

<template>

<main class="container px-6">
    <div class="app-card w-full max-w-md p-8 space-y-8">
        <h2 class="text-title text-3xl font-bold">Reservar Sala</h2>

        <select v-model="usuarioId">
            <option disabled value="">Professor</option>
            <option v-for="u in usuarios" :key="u.id" :value="u.id">
                {{ u.nome }}
            </option>
        </select>

        <select v-model="salaId">
            <option disabled value="">Sala</option>
            <option v-for="s in salas" :key="s.id" :value="s.id">
                {{ s.nome }}
            </option>
        </select>

        <input type="date" v-model="data">

        <label for="">Hora de Início</label>
        <input type="time" v-model="horaInicio">

        <label for="">Hora de Término</label>
        <input type="time" v-model="horaFim">

        <button @click="Reservar">Reservar Sala</button>
    </div>

    <div>
    <h3>Reservas cadastradas</h3>

        <ul>
            <li v-for="reserva in reservas" :key="reserva.id">
                Professor: {{ reserva.usuario?.nome }} <br>
                Sala: {{ reserva.sala?.nome }} <br>
                Data: {{ reserva.data }} <br>
                Horário: {{ reserva.horaInicio }} até {{ reserva.horaFim }} <br>
                Status: {{ reserva.status }}
            </li>
        </ul>
    </div>
</main>



</template>