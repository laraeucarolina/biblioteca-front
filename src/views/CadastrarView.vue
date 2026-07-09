<script setup>
    import api from "@/services/api"
    import { ref } from "vue"

    const usuario = ref({
        email: "",
        nome: "",
        cpf: "",
        cep: "",
        complemento: "",
        numero: "",
        telefone: "",
        senha: ""
    })

    const repetirSenha = ref("")

    async function cadastrarUsuario() {
        console.log("entrou na função")
        if (
            usuario.value.senha !== repetirSenha.value ||
            !usuario.value.email.includes("@") ||
            usuario.value.cpf.length !== 11
         ) {
            alert("existem dados inválidos");
            return;
        }

        try {
            await api.post("/usuario/cadastrar", usuario.value);
            alert("Usuário cadastrado com sucesso");
        }
        catch (error) {
            console.error(error);

            console.log("Status:", error.response?.status);
            console.log("Resposta:", error.response?.data);

            alert("Erro ao cadastrar usuário.");
        }
    }
</script>

<template>
    <div class="cadastro-container">
        <h2>Criar conta</h2>

        <form @submit.prevent="cadastrarUsuario">
            <div class="form-group">
                <label for="nome">Nome</label>
                <input
                    id="nome"
                    type="text" 
                    v-model="usuario.nome"
                    required
                >
            </div>

            <div class="form-group">
                <label for="email">E-mail</label>
                <input 
                    id="email"
                    type="email"
                    v-model="usuario.email"
                    required
                >
            </div>

            <div class="form-group">
                <label for="cpf">CPF</label>
                <input 
                    id="cpf"
                    type="text" 
                    v-model="usuario.cpf"
                    required>
            </div>

            <div class="form-group">
                <label for="cep">CEP</label>
                <input
                    id="cep"
                    type="text" 
                    v-model="usuario.cep"
                    required
                >
            </div>

            <div class="form-group">
                <label for="complemento">complemento</label>
                <input
                    id="complemento"
                    type="text" 
                    v-model="usuario.complemento"
                    required
                >
            </div>

            <div class="form-group">
                <label for="numero">Número</label>
                <input 
                    id="numero"
                    type="text"  
                    v-model="usuario.numero"
                    required>
            </div>

            <div class="form-group">
                <label for="telefone">Telefone</label>
                <input
                    id="telefone"
                    type="text" 
                    v-model="usuario.telefone"
                    required
                >
            </div>

            <div class="form-group">
                <label for="senha">Senha</label>
                <input 
                    id="senha"
                    type="password"
                    v-model="usuario.senha"
                    required
                >
            </div>

            <div class="form-group">
                <label for="repetirSenha">Repetir senha</label>
                <input 
                    id="repetirSenha"
                    type="password"
                    v-model="repetirSenha"
                    required
                >
            </div>

            <button type="submit">
                Cadastrar
            </button>

        </form>
    </div>
</template>

<style scoped>
    :global(body) {
        margin: 0;
        justify-content: center;
        align-items: center;
        display: flex;
        background-color: #f2f4f8;
        font-family: Arial, Helvetica, sans-serif;
    }

    .cadastro-container {
        background-color: white;
        width: 700px;
        height: 600px;
        border-radius: 10px;
        box-shadow: 0 4px 40px rgb(0, 0, 0, 0.15);
    }

    .cadastro-container h2 {
        text-align: center;
        padding-top: 20px;
        margin-bottom: 40px;
        font-size: 30px;
    }

    .cadastro-container form-group {
        display: flex;
    }
</style>