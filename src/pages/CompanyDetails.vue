<template>
  <v-container class="px-4 md:px-10 py-2" fluid>
    <SetupStepper :currentStep="1" />

    <v-card class="w-full max-w-full mt-3 border border-[#dedede]" rounded="lg" variant="elevated">
      <div class="flex items-center gap-3 px-4 py-3">
        <div class="w-10 h-10 rounded-md bg-[#2366a2] flex items-center justify-center">
          <v-icon size="24" color="white">mdi-office-building</v-icon>
        </div>
        <div>
          <div class="font-semibold text-[#2366a2]">Company Details</div>
          <div class="text-xs text-[#333]">
            Adding your company's details is a mandatory step in registering
            your company
          </div>
        </div>
      </div>
      <v-divider />

      <v-card-text class="px-6 py-6">
        <v-form ref="formRef" @submit.prevent="submitCompanyDetails">
          <v-row>
            <v-col cols="12" md="6">
              <div class="grid md:grid-cols-[190px_1fr] gap-4 items-center mb-5">
                <div class="text-[13px] text-right text-[#222]">
                  Registered Company Name<span class="text-red-600 ml-0.5">*</span>
                </div>
                <div class="flex items-center gap-3 w-full">
                  <v-text-field
                    v-model="form.name"
                    placeholder="Enter the Company Name"
                    density="compact"
                    variant="outlined"
                    :rules="nameRules"
                    required
                  />
                  <div class="flex-0 w-[110px]" aria-hidden="true" />
                </div>
              </div>

              <div class="grid md:grid-cols-[190px_1fr] gap-4 items-center mb-5">
                <div class="text-[13px] text-right text-[#222]">
                  Website URL<span class="text-red-600 ml-0.5">*</span>
                </div>
                <div class="flex items-center gap-3 w-full">
                  <v-text-field
                    v-model="form.website"
                    placeholder="For Eg. www.PNG.com"
                    density="compact"
                    variant="outlined"
                    :rules="websiteRules"
                    required
                  />
                  <div class="flex-0 w-[110px]" aria-hidden="true" />
                </div>
              </div>

              <div class="grid md:grid-cols-[190px_1fr] gap-4 items-center mb-5">
                <div class="text-[13px] text-right text-[#222]">
                  Your Name<span class="text-red-600 ml-0.5">*</span>
                </div>
                <div class="flex items-center gap-3 w-full">
                  <v-text-field
                    v-model="form.yourName"
                    placeholder="Enter Your Name"
                    density="compact"
                    variant="outlined"
                    :rules="nameRules"
                    required
                  />
                  <div class="flex-0 w-[110px]" aria-hidden="true" />
                </div>
              </div>

              <div class="grid md:grid-cols-[190px_1fr] gap-4 items-center mb-3">
                <div class="text-[13px] text-right text-[#222]">
                  Your Email ID<span class="text-red-600 ml-0.5">*</span>
                </div>
                <div class="flex items-center gap-3 w-full">
                  <v-text-field
                    v-model="form.email"
                    placeholder="Enter your Email ID"
                    type="email"
                    density="compact"
                    variant="outlined"
                    :rules="emailRules"
                    required
                  />
                  <div class="flex-0 w-[110px]" aria-hidden="true" />
                </div>
              </div>

              <div class="text-[11px] text-[#666] leading-tight md:ml-[190px] mb-5">
                The above Email ID will be treated as company's admin ID<br />
                and will be used for registration process
              </div>

              <div class="grid md:grid-cols-[190px_1fr] gap-4 items-center mb-3">
                <div class="text-[13px] text-right text-[#222]">
                  Your Mobile No.<span class="text-red-600 ml-0.5">*</span>
                </div>
                <div class="flex items-center gap-3 w-full">
                  <v-text-field
                    v-model="form.mobile"
                    placeholder="Enter Your Mobile No."
                    density="compact"
                    variant="outlined"
                    :rules="mobileRules"
                    required
                  />
                  <div class="flex-0 w-[110px]" aria-hidden="true" />
                </div>
              </div>

              <div class="text-[11px] text-[#666] leading-tight md:ml-[190px] mb-5">
                The above mobile no. will be treated as company's admin<br />
                no. and will be used for registration process
              </div>

              <div class="grid md:grid-cols-[190px_1fr] gap-4 items-start mb-4">
                <div class="text-[13px] text-right text-[#222]">Billing Address</div>
                <div class="flex items-start gap-3 w-full">
                  <v-textarea
                    v-model="form.address"
                    placeholder="Enter the Company billing address"
                    density="compact"
                    variant="outlined"
                    rows="4"
                    :rules="[]"
                  />
                  <div class="flex-0 w-[110px]" aria-hidden="true" />
                </div>
              </div>

              <div class="text-[11px] text-[#666] leading-tight md:ml-[190px] mb-1">
                Will be used for all offline communications and billing purposes
              </div>
            </v-col>

            <v-col cols="12" md="6">
              <div class="grid md:grid-cols-[190px_1fr] gap-4 items-center mb-5">
                <div class="text-[13px] text-right text-[#222]">
                  PAN No.<span class="text-red-600 ml-0.5">*</span>
                </div>
                <div class="flex items-center gap-3 w-full">
                  <v-text-field
                    v-model="form.pan"
                    placeholder="Enter the Company PAN no."
                    density="compact"
                    variant="outlined"
                    :rules="panRules"
                    required
                  />

                  <template v-if="!form.panDoc">
                    <v-btn
                      class="border-[#2366a2] text-[#2366a2] bg-white rounded-full px-4 font-semibold normal-case"
                      variant="outlined"
                      size="small"
                      @click="triggerFile('panDoc')"
                    >
                      Upload
                    </v-btn>
                  </template>

                  <template v-else>
                    <div class="relative flex flex-col items-center justify-center gap-1 p-1.5 min-h-[48px] w-[110px]">
                      <v-btn
                        class="absolute -top-1.5 -right-1.5"
                        icon
                        size="x-small"
                        variant="text"
                        @click="clearFile('panDoc')"
                        aria-label="Remove selected file"
                      >
                        <v-icon size="18">mdi-close-circle</v-icon>
                      </v-btn>
                      <div class="file-badge">
                        <img src="/pdf.png" alt="PDF" class="w-9 h-9 object-contain" />
                        <div class="file-type" />
                      </div>
                      <div class="text-[12px] text-[#666] text-center underline underline-offset-2 max-w-[96px] truncate">
                        {{ form.panDoc?.name }}
                      </div>
                    </div>
                  </template>
                </div>
              </div>

              <div class="grid md:grid-cols-[190px_1fr] gap-4 items-center mb-5">
                <div class="text-[13px] text-right text-[#222]">TAN No.</div>
                <div class="flex items-center gap-3 w-full">
                  <v-text-field
                    v-model="form.tan"
                    placeholder="Enter Company TAN no."
                    density="compact"
                    variant="outlined"
                    hide-details
                  />

                  <template v-if="!form.tanDoc">
                    <v-btn
                      class="border-[#2366a2] text-[#2366a2] bg-white rounded-full px-4 font-semibold normal-case"
                      variant="outlined"
                      size="small"
                      @click="triggerFile('tanDoc')"
                    >
                      Upload
                    </v-btn>
                  </template>

                  <template v-else>
                    <div class="relative flex flex-col items-center justify-center gap-1 p-1.5 min-h-[48px] w-[110px]">
                      <v-btn
                        class="absolute -top-1.5 -right-1.5"
                        icon
                        size="x-small"
                        variant="text"
                        @click="clearFile('tanDoc')"
                        aria-label="Remove selected file"
                      >
                        <v-icon size="18">mdi-close-circle</v-icon>
                      </v-btn>
                      <div class="file-badge">
                        <img src="/pdf.png" alt="PDF" class="w-9 h-9 object-contain" />
                      </div>
                      <div class="text-[12px] text-[#666] text-center underline underline-offset-2 max-w-[96px] truncate">
                        {{ form.tanDoc?.name }}
                      </div>
                    </div>
                  </template>
                </div>
              </div>

              <div class="text-[11px] text-[#666] leading-tight md:ml-[190px] mb-5">
                TAN : Tax Deduction Account Number<br />of the company
              </div>

              <div class="grid md:grid-cols-[190px_1fr] gap-4 items-center mb-5">
                <div class="text-[13px] text-right text-[#222]">
                  CIN No.<span class="text-red-600 ml-0.5">*</span>
                </div>
                <div class="flex items-center gap-3 w-full">
                  <v-text-field
                    v-model="form.cin"
                    placeholder="Enter the CIN no."
                    density="compact"
                    variant="outlined"
                    :rules="cinRules"
                    required
                    hide-details
                  />

                  <template v-if="!form.cinDoc">
                    <v-btn
                      class="border-[#2366a2] text-[#2366a2] bg-white rounded-full px-4 font-semibold normal-case"
                      variant="outlined"
                      size="small"
                      @click="triggerFile('cinDoc')"
                    >
                      Upload
                    </v-btn>
                  </template>

                  <template v-else>
                    <div class="relative flex flex-col items-center justify-center gap-1 p-1.5 min-h-[48px] w-[110px]">
                      <v-btn
                        class="absolute -top-1.5 -right-1.5"
                        icon
                        size="x-small"
                        variant="text"
                        @click="clearFile('cinDoc')"
                        aria-label="Remove selected file"
                      >
                        <v-icon size="18">mdi-close-circle</v-icon>
                      </v-btn>
                      <div class="file-badge">
                        <img src="/pdf.png" alt="PDF" class="w-9 h-9 object-contain" />
                      </div>
                      <div class="text-[12px] text-[#666] text-center underline underline-offset-2 max-w-[96px] truncate">
                        {{ form.cinDoc?.name }}
                      </div>
                    </div>
                  </template>
                </div>
              </div>

              <div class="grid md:grid-cols-[190px_1fr] gap-4 items-center mb-5">
                <div class="text-[13px] text-right text-[#222]">GST No.</div>
                <div class="flex items-center gap-3 w-full">
                  <v-text-field
                    v-model="form.gst"
                    placeholder="Enter the Company GST no."
                    density="compact"
                    variant="outlined"
                    hide-details
                  />

                  <template v-if="!form.gstDoc">
                    <v-btn
                      class="border-[#2366a2] text-[#2366a2] bg-white rounded-full px-4 font-semibold normal-case"
                      variant="outlined"
                      size="small"
                      @click="triggerFile('gstDoc')"
                    >
                      Upload
                    </v-btn>
                  </template>

                  <template v-else>
                    <div class="relative flex flex-col items-center justify-center gap-1 p-1.5 min-h-[48px] w-[110px]">
                      <v-btn
                        class="absolute -top-1.5 -right-1.5"
                        icon
                        size="x-small"
                        variant="text"
                        @click="clearFile('gstDoc')"
                        aria-label="Remove selected file"
                      >
                        <v-icon size="18">mdi-close-circle</v-icon>
                      </v-btn>
                      <div class="file-badge">
                        <img src="/pdf.png" alt="PDF" class="w-9 h-9 object-contain" />
                      </div>
                      <div class="text-[12px] text-[#666] text-center underline underline-offset-2 max-w-[96px] truncate">
                        {{ form.gstDoc?.name }}
                      </div>
                    </div>
                  </template>
                </div>
              </div>

              <div class="grid md:grid-cols-[1fr_auto] gap-4 items-center my-6">
                <div class="flex flex-col gap-1">
                  <div class="text-[13px] text-[#222]">Cancelled Cheque</div>
                  <div class="text-[11px] text-[#666]">
                    ( Only PDF file format is allowed )
                  </div>
                </div>
                <div class="flex items-center justify-center">
                  <template v-if="form.cancelledCheque">
                    <div class="relative flex flex-col items-center justify-center gap-1 p-1.5">
                      <v-btn
                        class="absolute -top-1.5 -right-1.5"
                        icon
                        size="x-small"
                        variant="text"
                        @click="clearFile('cancelledCheque')"
                        aria-label="Remove selected file"
                      >
                        <v-icon size="18">mdi-close-circle</v-icon>
                      </v-btn>
                      <div class="file-badge">
                        <img src="/pdf.png" alt="PDF" class="w-12 h-12 object-contain" />
                      </div>
                      <div class="text-[12px] text-[#666] text-center underline underline-offset-2 max-w-[360px] truncate">
                        {{ form.cancelledCheque?.name }}
                      </div>
                    </div>
                  </template>
                  <template v-else>
                    <v-btn
                      class="border-[#2366a2] text-[#2366a2] bg-white rounded-full px-4 font-semibold normal-case"
                      variant="outlined"
                      size="small"
                      @click="triggerFile('cancelledCheque')"
                    >
                      Upload
                    </v-btn>
                  </template>
                </div>
              </div>

              <div class="grid md:grid-cols-[1fr_auto] gap-4 items-center my-6">
                <div class="flex flex-col gap-1">
                  <div class="text-[13px] text-[#222]">
                    Company Registration Certificate<span class="text-red-600 ml-0.5">*</span>
                  </div>
                  <div class="text-[11px] text-[#666]">
                    ( Only PDF file format is allowed )
                  </div>
                </div>
                <div class="flex items-center justify-center">
                  <template v-if="form.registrationCertificate">
                    <div class="relative flex flex-col items-center justify-center gap-1 p-1.5">
                      <v-btn
                        class="absolute -top-1.5 -right-1.5"
                        icon
                        size="x-small"
                        variant="text"
                        @click="clearFile('registrationCertificate')"
                        aria-label="Remove selected file"
                      >
                        <v-icon size="18">mdi-close-circle</v-icon>
                      </v-btn>
                      <div class="file-badge">
                        <img src="/pdf.png" alt="PDF" class="w-12 h-12 object-contain" />
                      </div>
                      <div class="text-[12px] text-[#666] text-center underline underline-offset-2 max-w-[360px] truncate">
                        {{ form.registrationCertificate?.name }}
                      </div>
                    </div>
                  </template>
                  <template v-else>
                    <v-btn
                      class="border-[#2366a2] text-[#2366a2] bg-white rounded-full px-4 font-semibold normal-case"
                      variant="outlined"
                      size="small"
                      @click="triggerFile('registrationCertificate')"
                    >
                      Upload
                    </v-btn>
                  </template>
                </div>
              </div>

              <div class="grid md:grid-cols-[1fr_auto] gap-4 items-center my-6">
                <div class="flex flex-col gap-1">
                  <div class="text-[13px] text-[#222]">
                    Management Authorization<span class="text-red-600 ml-0.5">*</span>
                  </div>
                  <div class="text-[11px] text-[#666]">
                    ( Only PDF file format is allowed )
                  </div>
                  <a class="inline-flex items-center text-[12px] font-semibold text-[#111] underline" href="#" @click.prevent>
                    Download Sample
                    <v-icon size="16" class="ml-1">mdi-download</v-icon>
                  </a>
                </div>
                <div class="flex items-center justify-center">
                  <template v-if="form.managementAuthorization">
                    <div class="relative flex flex-col items-center justify-center gap-1 p-1.5">
                      <v-btn
                        class="absolute -top-1.5 -right-1.5"
                        icon
                        size="x-small"
                        variant="text"
                        @click="clearFile('managementAuthorization')"
                        aria-label="Remove selected file"
                      >
                        <v-icon size="18">mdi-close-circle</v-icon>
                      </v-btn>
                      <div class="file-badge">
                        <img src="/pdf.png" alt="PDF" class="w-12 h-12 object-contain" />
                      </div>
                      <div class="text-[12px] text-[#666] text-center underline underline-offset-2 max-w-[360px] truncate">
                        {{ form.managementAuthorization?.name }}
                      </div>
                    </div>
                  </template>
                  <template v-else>
                    <v-btn
                      class="border-[#2366a2] text-[#2366a2] bg-white rounded-full px-4 font-semibold normal-case"
                      variant="outlined"
                      size="small"
                      @click="triggerFile('managementAuthorization')"
                    >
                      Upload
                    </v-btn>
                  </template>
                </div>
              </div>

              <input
                ref="fileInput"
                type="file"
                accept="application/pdf"
                class="sr-only"
                @change="onFileChange"
              />
            </v-col>
          </v-row>

          <div class="flex justify-center gap-4 mt-4">
            <v-btn
              class="border-[#2366a2] text-[#2366a2] min-w-[86px]"
              variant="outlined"
              :disabled="true"
              >Back</v-btn
            >
            <v-btn
              class="text-white normal-case min-w-[92px]"
              color="primary"
              type="submit"
              variant="flat"
            >
              Next
              <v-icon size="18" class="ml-2">mdi-chevron-right</v-icon>
            </v-btn>
          </div>

          <div class="text-center text-[11px] text-[#222] mt-3">
            Check the entered information before proceeding in the next part of
            the form
          </div>

          <v-snackbar v-model="snackbar.show" :timeout="4000" location="top">
            {{ snackbar.message }}
            <template #actions>
              <v-btn variant="text" color="white" @click="snackbar.show = false"
                >Close</v-btn
              >
            </template>
          </v-snackbar>
        </v-form>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useCompanyStore } from "../composables/useCompanyStore";
import SetupStepper from "../components/SetupStepper.vue";

const router = useRouter();
const companyStore = useCompanyStore();
const formRef = ref(null);

const form = reactive({
  name: "",
  website: "",
  yourName: "",
  email: "",
  mobile: "",
  address: "",
  pan: "",
  tan: "",
  cin: "",
  gst: "",
  panDoc: null,
  tanDoc: null,
  cinDoc: null,
  gstDoc: null,
  cancelledCheque: null,
  registrationCertificate: null,
  managementAuthorization: null,
});

// hydrate form from store to keep data when navigating between steps
Object.assign(form, companyStore.companyDetails);

const nameRules = [
  (v) => !!v || "Name is required",
  (v) => (v && v.length >= 2) || "Name must be at least 2 characters",
];

const emailRules = [
  (v) => !!v || "Email is required",
  (v) => /\S+@\S+\.\S+/.test(v) || "Email must be valid",
];

const mobileRules = [
  (v) => !!v || "Mobile is required",
  (v) => /^[0-9]{10,15}$/.test(v) || "Enter a valid mobile number",
];

const websiteRules = [
  (v) => !!v || "Website is required",
  (v) => /^(https?:\/\/)?([\w\-])+\.[\w\-]+/.test(v) || "Website seems invalid",
];

const panRules = [
  (v) => !!v || "PAN is required",
  (v) => /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(v) || "PAN format seems invalid",
];

const cinRules = [
  (v) => !!v || "CIN is required",
  (v) => (v && v.length >= 5) || "CIN seems too short",
];

const snackbar = reactive({
  show: false,
  message: "",
  color: "warning",
});

let pendingFileField = null;

function triggerFile(field) {
  pendingFileField = field;
  if (fileInput.value) fileInput.value.click();
}
const fileInput = ref(null);

function onFileChange(event) {
  const file = event.target.files?.[0] || null;
  if (pendingFileField) {
    form[pendingFileField] = file;
  }
  event.target.value = "";
}

function clearFile(field) {
  form[field] = null;
}

function submitCompanyDetails() {
  // Validate form fields
  if (formRef.value && typeof formRef.value.validate === "function") {
    const valid = formRef.value.validate();
    if (!valid) return;
  }

  // validate required files
  const missingFiles = [];
  if (!form.panDoc) missingFiles.push("PAN Document");
  if (!form.registrationCertificate)
    missingFiles.push("Registration Certificate");
  if (!form.managementAuthorization)
    missingFiles.push("Management Authorization");
  if (missingFiles.length) {
    snackbar.message =
      "Please upload required files: " + missingFiles.join(", ");
    snackbar.color = "warning";
    snackbar.show = true;
    return;
  }

  companyStore.setCompanyDetails({ ...form });
  router.push("/add-users");
}
</script>

