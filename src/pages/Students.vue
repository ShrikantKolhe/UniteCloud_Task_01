<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Students Dashboard</h1>
    <StudentCharts :studentData="studentMock" />
  </div>
</template>

<script setup>
import StudentCharts from "../components/StudentCharts.vue";
import studentMock from "../data/studentMock.js";
</script>
