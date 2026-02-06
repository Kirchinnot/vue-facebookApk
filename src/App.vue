<script setup>
import { ref } from "vue";
const users = ref([]);

function addUser(user) {
  // 1️⃣ Récupérer les utilisateurs existants
  const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

  // 2️⃣ Vérifier si l'email existe déjà
  const exists = storedUsers.find((u) => u.Email === user.Email);
  if (exists) {
    alert("Cet email est déjà utilisé");
    return false;
  }

  // 3️⃣ Ajouter le nouvel utilisateur
  const newUser = { id: Date.now(), ...user };
  storedUsers.push(newUser);

  // 4️⃣ Sauvegarder dans le localStorage
  localStorage.setItem("users", JSON.stringify(storedUsers));

  // 5️⃣ Mettre à jour le state Vue
  users.value = storedUsers;

  console.log("Utilisateur ajouté :", newUser);
  return true;
}

console.log("USERS:", users);
</script>

<template>
  <nav class="menu">
    <router-link to="/">Bienvenue</router-link>
    <router-link to="/connexion">Connexion</router-link>
    <router-link to="/inscription">Inscription</router-link>
  </nav>
  <main>
    <router-view v-slot="{ Component }">
      <component :is="Component" :addUser="addUser" />
    </router-view>
  </main>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.menu {
  display: flex;
  gap: 1.5rem;
  align-items: center;
  background: var(--dark);
  height: 64px;
  padding: 0 2rem;
}

.menu a {
  color: #cbd5f5;
  font-weight: 600;
  text-decoration: none;
  position: relative;
}

.menu a.router-link-active {
  color: white;
}

.menu a.router-link-active::after {
  content: "";
  position: absolute;
  bottom: -6px;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--primary);
}
</style>
