<!-- <script setup>
import { ref, computed } from "vue";
const emit = defineEmits(["add-user"]);

import { useRouter } from "vue-router";

const router = useRouter();

const newName = ref("");
const newFirstname = ref("");
const newEmail = ref("");
const newPassword = ref("");

const isFormValid = computed(
  () =>
    newName.value && newFirstname.value && newEmail.value && newPassword.value,
);

const props = defineProps({
  addUser: Function,
});

function submitForm() {
  if (!isFormValid.value) return;

  const success = props.addUser({
    Name: newName.value.trim(),
    Firstname: newFirstname.value.trim(),
    Email: newEmail.value.trim(),
    Password: newPassword.value.trim(),
  });

  if (!success) return;

  router.push("/connexion");
}
</script> -->
<script setup>
import { ref, computed } from "vue";
import bcrypt from "bcryptjs";
import { useRouter } from "vue-router";

const router = useRouter();
const emit = defineEmits(["add-user"]);
const passwordRules = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/; //permet de définir les critères du mot de passe

const newName = ref("");
const newFirstname = ref("");
const newEmail = ref("");
const newPassword = ref("");
const confirmPassword = ref("");
const message = ref("");

const isFormValid = computed(
  () =>
    newName.value &&
    newFirstname.value &&
    newEmail.value &&
    newPassword.value &&
    confirmPassword.value,
);

const props = defineProps({
  addUser: Function,
});

function submitForm() {
  if (!isFormValid.value) {
    message.value = "Veuillez remplir tous les champs";
    return;
  }

  if (!passwordRules.test(newPassword.value)) {
    message.value =
      "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.";
    return;
  }

  if (newPassword.value !== confirmPassword.value) {
    message.value = "Les mots de passe ne correspondent pas";
    return;
  }

  // Hasher le mot de passe avant l'envoi
  const salt = bcrypt.genSaltSync(10);
  const hashedPassword = bcrypt.hashSync(newPassword.value, salt);

  const success = props.addUser({
    Name: newName.value.trim(),
    Firstname: newFirstname.value.trim(),
    Email: newEmail.value.trim(),
    Password: hashedPassword, // On envoie le hash
  });

  if (!success) return;

  router.push("/connexion");
}
const showPassword = ref(false);

// const passwordValid = computed(() => passwordRules.test(newPassword.value));
</script>

<template>
  <h2>Veuillez vous inscrire</h2>
  <form @submit.prevent="submitForm">
    <div>
      <label for="">Nom</label>
      <input type="text" placeholder="Nom" v-model="newName" />
    </div>
    <div>
      <label for="">Prénoms</label>
      <input type="text" placeholder="Prénoms" v-model="newFirstname" />
    </div>
    <div>
      <label for="">Email</label>
      <input type="email" placeholder="Email" v-model="newEmail" />
    </div>
    <div style="position: relative">
      <label for="">Mot de passe</label>
      <input
        type="password"
        placeholder="Mot de passe"
        v-model="newPassword"
        :type="showPassword ? 'text' : 'password'"
      />
      <span class="eye" @click="showPassword = !showPassword"> 👁️ </span>
    </div>
    <div style="position: relative">
      <label for="">Confirmer votre mot de passe</label>
      <input
        :type="showPassword ? 'text' : 'password'"
        placeholder="Confirmer le mot de passe"
        v-model="confirmPassword"
      />
      <span class="eye" @click="showPassword = !showPassword"> 👁️ </span>
    </div>
    <p style="color: red">{{ message }}</p>
    <!-- <p v-if="message" class="success">{{ message }}</p> -->

    <button :disabled="!isFormValid">S'inscrire</button>
  </form>

  <ul class="password-rules">
    <li :class="{ ok: newPassword.length >= 8 }">8 caractères minimum</li>
    <li :class="{ ok: /[A-Z]/.test(newPassword) }">1 majuscule</li>
    <li :class="{ ok: /[a-z]/.test(newPassword) }">1 minuscule</li>
    <li :class="{ ok: /\d/.test(newPassword) }">1 chiffre</li>
    <li :class="{ ok: /[^A-Za-z\d]/.test(newPassword) }">
      1 caractère spécial
    </li>
  </ul>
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
.password-rules {
  list-style: none;
  padding: 0;
  font-size: 1.2rem;
}

.password-rules li {
  color: #94a3b8;
  transition: 0.2s;
}

.password-rules li.ok {
  color: #22c55e;
  font-weight: 600;
}

.success {
  color: var(--primary-dark);
  font-weight: 600;
  text-align: center;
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
