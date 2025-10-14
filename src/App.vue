<template>
  <div id="app">
    <HeaderNav />
    <router-view />
  </div>
</template>

<script setup>
import { provide, ref } from "vue";

const isMenuOpen = ref(false);
provide("menuState", {
  isMenuOpen,
  toggleMenu: () => {
    isMenuOpen.value = !isMenuOpen.value;
  },
  closeMenu: () => {
    isMenuOpen.value = false;
  },
});
</script>

<style>
#app {
  min-height: 100vh;
  overflow: visible; /* Ensure dropdowns aren't clipped */
  background: var(--color-background, #ffffff); /* Fallback for lovely white bg */
}
</style>
