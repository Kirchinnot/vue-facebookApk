import { createRouter, createWebHistory } from 'vue-router'

import Connexion from '../Components/ConnexionComponent.vue'
import Inscription from '../Components/InscriptionComponent.vue'
import Bienvenu from '../Components/BienvenuComponent.vue'

const routes = [
  { 
    path: '/', 
    component: Bienvenu,
    meta: { requiresAuth: true }, // 🔒 protégée
  },
  { 
    path: '/connexion', 
    component: Connexion
  },
  { 
    path: '/inscription', 
    component: Inscription 
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem("currentUser");

  if (to.meta.requiresAuth && !isAuthenticated) {
    next("/connexion");
  } else if (
    (to.path === "/connexion" || to.path === "/inscription") &&
    isAuthenticated
  ) {
    next("/");
  } else {
    next();
  }
});



export default router
