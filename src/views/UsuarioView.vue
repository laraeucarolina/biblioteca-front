<script setup>
import {ref, onMounted} from "vue";
import api from "@/services/api"

const usuarios = ref([]);

async function carregarUsuarios() {
    const response = await api.get("/usuario/listar");
    usuarios.value = response.data;
}

onMounted(() => {
    carregarUsuarios();
});
</script>

<template>
    <h1>Usuários</h1>

    <ul>
        <li v-for="usuario in usuarios" :key="usuario.id">
            {{usuario.nome}}
        </li>
    </ul>
</template>