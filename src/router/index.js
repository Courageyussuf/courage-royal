// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/about",
    name: "About",
    component: () => import("../views/About.vue"),
  },
  {
    path: "/services",
    name: "Services",
    component: () => import("../views/Services.vue"),
  },
  {
    path: "/why-us",
    name: "WhyUs",
    component: () => import("../views/WhyUs.vue"),
  },
  {
    path: "/contact",
    name: "Contact",
    component: () => import("../views/Contact.vue"),
  },
  // Add quote route if needed later
  // {
  //   path: "/quote",
  //   name: "Quote",
  //   component: () => import("../views/Quote.vue"),
  // },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;