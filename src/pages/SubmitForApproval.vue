<template>
  <v-container class="px-4 md:px-10 py-2" fluid>
    <SetupStepper :currentStep="3" />

    <v-card class="w-full max-w-full mt-3 border border-[#dedede]" rounded="lg" variant="elevated">
      <div class="flex items-center gap-3 px-4 py-3">
        <div class="w-10 h-10 rounded-md bg-[#2366a2] flex items-center justify-center">
          <v-icon size="24" color="white">mdi-send</v-icon>
        </div>
        <div>
          <div class="font-semibold text-[#2366a2]">Submit for Approval</div>
          <div class="text-xs text-[#333]">
            Review and submit your registration for approval
          </div>
        </div>
      </div>
      <v-divider />

      <v-card-text class="px-5 py-7">
        <div class="flex flex-col items-center gap-1 mb-4">
          <div class="font-semibold text-lg text-[#111]">Review before submitting</div>
          <div class="text-xs text-[#666]">Please verify your details below.</div>
        </div>

        <div class="border border-[#e2e6eb] rounded-xl p-4 mb-4">
          <div class="font-semibold text-[#2366a2] mb-2">Company Details</div>
          <div class="grid [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))] gap-x-5 gap-y-2">
            <div
              v-for="item in companyFields"
              :key="item.label"
              class="grid [grid-template-columns:150px_1fr] gap-2"
            >
              <div class="text-[12px] text-[#555]">{{ item.label }}</div>
              <div class="text-[12px] text-[#111] break-words">
                <template v-if="item.type === 'doc'">
                  <div v-if="item.value" class="inline-flex items-center gap-1.5">
                    <img src="/pdf.png" alt="PDF" class="w-[18px] h-[18px] object-contain" />
                    <span class="underline underline-offset-2">{{ item.value }}</span>
                  </div>
                  <span v-else>Not uploaded</span>
                </template>
                <template v-else>
                  {{ item.value }}
                </template>
              </div>
            </div>
          </div>
        </div>

        <div class="border border-[#e2e6eb] rounded-xl p-4 mb-4">
          <div class="font-semibold text-[#2366a2] mb-2">Users</div>
          <div v-if="users.length === 0" class="text-xs text-[#666]">No users added.</div>
          <v-table v-else density="compact" class="border border-[#e3e3e3]">
            <thead>
              <tr>
                <th>Name</th>
                <th>Designation</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Profile</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(u, idx) in users" :key="idx">
                <td>{{ u.name }}</td>
                <td>{{ u.designation }}</td>
                <td>{{ u.email }}</td>
                <td>{{ u.mobile }}</td>
                <td>{{ u.profile.join(', ') }}</td>
              </tr>
            </tbody>
          </v-table>
        </div>

        <div class="flex justify-center gap-3 mt-3">
          <v-btn
            class="border-[#2366a2] text-[#2366a2] min-w-[86px]"
            variant="outlined"
            @click="router.push('/add-users')"
            >Back</v-btn
          >
          <v-btn class="bg-[#2366a2] text-white normal-case" variant="flat" @click="submit">
            Submit for Approval
            <v-icon size="18" class="ml-2">mdi-check</v-icon>
          </v-btn>
        </div>

        <v-dialog v-model="successDialog" max-width="480">
          <v-card rounded="lg">
            <v-card-text class="flex flex-col items-center gap-2 px-6 pt-6 pb-3 text-center">
              <div class="w-16 h-16 rounded-full bg-[#34a853] flex items-center justify-center">
                <v-icon size="40" color="white">mdi-check</v-icon>
              </div>
              <div class="font-bold text-[#111]">Submission Received</div>
              <div class="text-xs text-[#555] leading-snug">
                Your details have been submitted for approval. You can start a new registration if needed.
              </div>
            </v-card-text>
            <v-card-actions class="justify-center pb-4">
              <v-btn variant="flat" color="primary" @click="goToStart" class="normal-case">Start Over</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useCompanyStore } from "../composables/useCompanyStore";
import SetupStepper from "../components/SetupStepper.vue";

const router = useRouter();
const companyStore = useCompanyStore();
const company = computed(() => companyStore.companyDetails || {});
const users = computed(() => companyStore.users || []);
const successDialog = ref(false);

const companyFields = computed(() => [
  { label: "Registered Company Name", value: company.value.name || "—" },
  { label: "Website URL", value: company.value.website || "—" },
  { label: "Your Name", value: company.value.yourName || "—" },
  { label: "Your Email ID", value: company.value.email || "—" },
  { label: "Your Mobile No.", value: company.value.mobile || "—" },
  { label: "Billing Address", value: company.value.address || "—" },
  { label: "PAN No.", value: company.value.pan || "—" },
  { label: "TAN No.", value: company.value.tan || "—" },
  { label: "CIN No.", value: company.value.cin || "—" },
  { label: "GST No.", value: company.value.gst || "—" },
  {
    label: "PAN Document",
    value: company.value.panDoc?.name || "",
    type: "doc",
  },
  {
    label: "TAN Document",
    value: company.value.tanDoc?.name || "",
    type: "doc",
  },
  {
    label: "CIN Document",
    value: company.value.cinDoc?.name || "",
    type: "doc",
  },
  {
    label: "GST Document",
    value: company.value.gstDoc?.name || "",
    type: "doc",
  },
  {
    label: "Company Registration Certificate",
    value: company.value.registrationCertificate?.name || "",
    type: "doc",
  },
  {
    label: "Management Authorization",
    value: company.value.managementAuthorization?.name || "",
    type: "doc",
  },
  {
    label: "Cancelled Cheque",
    value: company.value.cancelledCheque?.name || "",
    type: "doc",
  },
]);

function submit() {
  // UI-only placeholder; no API call in this task
  companyStore.resetAll();
  successDialog.value = true;
}

function goToStart() {
  successDialog.value = false;
  router.push("/company-details");
}
</script>
