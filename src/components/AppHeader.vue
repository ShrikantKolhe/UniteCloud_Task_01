<template>
  <v-app-bar
    app
    color="white"
    elevation="0"
    height="72"
    class="border-b border-gray-200 px-4"
  >
    <v-toolbar-title class="text-lg font-semibold text-[#2366a2]">UniteCloud</v-toolbar-title>

    <div class="ml-6 flex items-center gap-2">
      <v-btn variant="text" to="/company-details">Company</v-btn>
      <v-btn variant="text" to="/students">Charts</v-btn>
    </div>

    <v-spacer />

    <v-btn
      variant="outlined"
      rounded="pill"
      class="text-[#2366a2] border-2 border-[#2366a2] font-medium capitalize min-w-[110px] h-10 text-base hover:bg-[#e3f0fa] transition"
    >
      Login
    </v-btn>
  </v-app-bar>
</template>
