<script setup>
    import {ref, onMounted} from "vue";
    import api from "@/services/api";

</script>

<template>
    <div class="login-container">
        <h2>Login</h2>

        <form @submit.prevent="fazerLogin">
            <div class="form-group">
                <label for="email">E-mail</label>
                <input type="email" id="email" required>
            </div>

            <div class="form-group">
                <label for="senha">Senha</label>
                <input type="password" id="senha" required>
            </div>

            <button type="submit">Entrar</button>
            
            <div class="links">
                <a>Esqueci minha senha</a>
                <span>|</span>
                <RouterLink :to="{name: 'cadastrar'}">Cadastrar</RouterLink>
            </div>
        </form>
    </div>
</template>

<style scoped>
    :global(body) {
        margin: 0;
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        background-color: #f2f4f8;
        font-family: Arial, Helvetica, sans-serif;
    }

    .login-container {
        background-color: white;
        width: 300px;
        height: 360px;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgb(0, 0, 0, 0.15);
    }

    .login-container h2 {
        text-align: center;
        margin-bottom: 30px;
    }

    .form-group {
        margin-bottom: 30px;
    }

    .form-group label {
        display: block;
        margin-bottom: 14px;

    }

    .form-group input {
        width: 100%;
        border-radius: 5px;
        padding: 12px;
        box-sizing: border-box;
        border: 1px solid #ccc;
    }

    button {
        width: 100%;
        padding: 15px;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        background-color: #4a90e2;
        color: white;
        font-size: 15px;
        transition: background-color 0.1s;
    }

    button:hover {
        background-color: #357abd;
    }

    .links {
        margin-top: 20px;
        text-align: center;
        font-size: 13px;
    }

    .links a {
        color: gray;
        text-decoration: none;
    }

    .links a:hover {
        text-decoration: underline;
    }

    .links span {
        color: #999;
        margin: 0 10px
    }

</style>
