<template>
  <v-app class="min-h-screen flex flex-col bg-[#f5f7fa]">
    <AppHeader />
    <v-main class="flex-1 bg-[#f5f7fa]">
      <router-view />
    </v-main>
    <AppFooter />
  </v-app>
</template>

<script setup>
import AppHeader from "./components/AppHeader.vue";
import AppFooter from "./components/AppFooter.vue";
</script>

<style>
html,
body,
#app,
.v-application {
  height: 100%;
  margin: 0;
  padding: 0;
  background: #f5f7fa;
}

/* Keep outlined fields green on focus for better feedback. */
.v-field--variant-outlined.v-field--focused .v-field__outline__start,
.v-field--variant-outlined.v-field--focused .v-field__outline__notch,
.v-field--variant-outlined.v-field--focused .v-field__outline__end {
  border-color: rgb(var(--v-theme-success)) !important;
}
</style>
