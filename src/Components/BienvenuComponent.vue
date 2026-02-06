<script setup>
import { ref, onMounted } from "vue";

const currentUser = ref(null);

onMounted(() => {
  currentUser.value = JSON.parse(localStorage.getItem("currentUser"));
});

function logout() {
  localStorage.removeItem("currentUser");
  location.reload();
}
</script>

<template>
  <h1>Accueil</h1>

  <p v-if="currentUser">
    Bienvenue
    <strong>{{ currentUser.Firstname }} {{ currentUser.Name }}</strong> 👋
  </p>

  <p v-else>Bienvenue invité</p>
  <button @click="logout">Se déconnecter</button>
</template>

<style scoped>
button {
  border-radius: 10px;
  font-weight: 600;
  width: 120px;
  height: 30px;
}
</style>
