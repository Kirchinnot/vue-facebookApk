<!-- <script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const email = ref("");
const password = ref("");
const error = ref("");
const router = useRouter();

function login() {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    (u) =>
      u.Email.toLowerCase() === email.value.trim().toLowerCase() &&
      u.Password === password.value.trim(),
  );

  if (!user) {
    error.value = "Email ou mot de passe incorrect";
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  router.push("/");
}
</script> -->
<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import bcrypt from "bcryptjs"; // importer bcryptjs

const email = ref("");
const password = ref("");
const error = ref("");
const router = useRouter();

function login() {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Trouver l'utilisateur par email
  const user = users.find(
    (u) => u.Email.toLowerCase() === email.value.trim().toLowerCase(),
  );

  if (!user) {
    error.value = "Email ou mot de passe incorrect";
    return;
  }

  // Vérifier le mot de passe avec bcrypt
  const isValid = bcrypt.compareSync(password.value, user.Password);

  if (!isValid) {
    error.value = "Email ou mot de passe incorrect";
    return;
  }

  // Connexion réussie
  localStorage.setItem("currentUser", JSON.stringify(user));
  router.push("/");
}
const showPassword = ref(false);
</script>

<template>
  <h2>Veuillez vous connecter</h2>
  <form @submit.prevent="login">
    <div>
      <label for="">Email</label>
      <input type="email" v-model="email" placeholder="Email" />
    </div>
    <div style="position: relative">
      <label for="">Mot de passe</label>
      <input type="password" v-model="password" placeholder="Mot de passe" :type="showPassword ? 'text' : 'password'"/>
      <span class="eye" @click="showPassword = !showPassword"> 👁️ </span>
    </div>
    <button>Se connecter</button>
    <p v-if="error">{{ error }}</p>
  </form>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
div {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.eye {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
}

form {
  background: white;
  border-radius: var(--radius);
  padding: 2rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
  animation: fadeIn 0.4s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

input {
  border: 1px solid #e2e8f0;
  padding: 12px;
  border-radius: 8px;
  transition: 0.2s;
}

input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.2);
}

button {
  border-radius: 10px;
  font-weight: 600;
  width: 120px;
  height: 30px;
}

button:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}
</style>
