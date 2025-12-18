<template>
  <div class="pt-[18px] pb-[6px]">
    <div class="text-center text-[#2366a2] text-lg font-medium mb-4">
      Setup your company's inventory management/ buying system in 3 steps
    </div>

    <div class="flex items-center justify-center" role="navigation" aria-label="Setup steps">
      <div
        class="flex flex-col items-center min-w-[160px]"
        :class="{ 'text-[#2366a2]': currentStep >= 1 }"
      >
        <div
          class="w-[46px] h-[46px] rounded-full flex items-center justify-center text-white"
          :class="currentStep >= 1 ? 'bg-[#2366a2]' : 'bg-[#bdbdbd]'"
        >
          <v-icon size="22">mdi-office-building</v-icon>
        </div>
        <div class="mt-2 text-sm text-[#111]">Company Details</div>
      </div>

      <div
        class="h-[6px] w-[140px] rounded-full mx-[10px] -translate-y-3"
        :class="currentStep > 1 ? 'bg-[#2366a2]' : 'bg-[#d6d6d6]'"
        aria-hidden="true"
      />

      <div
        class="flex flex-col items-center min-w-[160px]"
        :class="{ 'text-[#2366a2]': currentStep >= 2 }"
      >
        <div
          class="w-[46px] h-[46px] rounded-full flex items-center justify-center text-white"
          :class="currentStep >= 2 ? 'bg-[#2366a2]' : 'bg-[#bdbdbd]'"
        >
          <v-icon size="22">mdi-account-plus</v-icon>
        </div>
        <div class="mt-2 text-sm text-[#111]">Add Users</div>
      </div>

      <div
        class="h-[6px] w-[140px] rounded-full mx-[10px] -translate-y-3"
        :class="currentStep > 2 ? 'bg-[#2366a2]' : 'bg-[#d6d6d6]'"
        aria-hidden="true"
      />

      <div
        class="flex flex-col items-center min-w-[160px]"
        :class="{ 'text-[#2366a2]': currentStep >= 3 }"
      >
        <div
          class="w-[46px] h-[46px] rounded-full flex items-center justify-center text-white"
          :class="currentStep >= 3 ? 'bg-[#2366a2]' : 'bg-[#bdbdbd]'"
        >
          <v-icon size="22">mdi-send</v-icon>
        </div>
        <div class="mt-2 text-sm text-[#111]">Submit for Approval</div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  currentStep: {
    type: Number,
    required: true,
    validator: (v) => [1, 2, 3].includes(v),
  },
});
</script>
