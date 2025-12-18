<template>
  <v-container class="px-4 md:px-10 py-2" fluid>
    <SetupStepper :currentStep="2" />

    <v-card class="w-full max-w-full mt-3 border border-[#dedede]" rounded="lg" variant="elevated">
      <div class="flex items-center gap-3 px-4 py-3">
        <div class="w-10 h-10 rounded-md bg-[#2366a2] flex items-center justify-center">
          <v-icon size="24" color="white">mdi-account-plus</v-icon>
        </div>
        <div>
          <div class="font-semibold text-[#2366a2]">Add Users</div>
          <div class="text-xs text-[#333]">
            Define Users as Buyers, Sellers, Billers &amp; Viewers to manage
            your company account on this website
          </div>
        </div>
      </div>
      <v-divider />

      <v-card-text class="px-5 py-6">
        <div
          v-if="users.length === 0"
          class="h-[360px] flex flex-col items-center justify-center"
        >
          <div class="relative w-[120px] h-[54px] mb-2.5" aria-hidden="true">
            <div class="absolute top-2 w-[38px] h-[38px] rounded-full border-2 border-white bg-[#dfe6ee] left-[6px]" />
            <div class="absolute top-0 w-[38px] h-[38px] rounded-full border-2 border-white bg-[#cbd8e6] left-[40px]" />
            <div class="absolute top-2 w-[38px] h-[38px] rounded-full border-2 border-white bg-[#dfe6ee] left-[74px]" />
          </div>
          <div class="font-semibold text-[#111] mt-2">No Users Added yet</div>
          <div class="text-xs text-[#666] mt-1">Start by Adding your first User</div>
          <v-btn
            class="mt-3 border-[#2366a2] text-[#2366a2] normal-case"
            variant="outlined"
            @click="showModal = true"
          >
            <v-icon size="16" class="mr-2">mdi-plus</v-icon>
            Add New User
          </v-btn>
        </div>

        <div v-else class="space-y-3">
          <div class="flex justify-center mb-2">
            <v-btn
              class="border-[#2366a2] text-[#2366a2] normal-case"
              variant="outlined"
              @click="showModal = true"
            >
              <v-icon size="16" class="mr-2">mdi-plus</v-icon>
              Add New User
            </v-btn>
          </div>

          <v-table density="compact" class="border border-[#e3e3e3]">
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
                <td>{{ u.profile.join(", ") }}</td>
              </tr>
            </tbody>
          </v-table>
        </div>

        <div class="flex justify-center gap-4 mt-4">
          <v-btn
            class="border-[#2366a2] text-[#2366a2] min-w-[86px]"
            variant="outlined"
            @click="router.push('/company-details')"
            >Back</v-btn
          >
          <v-btn
            class="text-white normal-case min-w-[92px]"
            color="primary"
            variant="flat"
            :disabled="users.length === 0"
            @click="router.push('/submit-approval')"
          >
            Next
            <v-icon size="18" class="ml-2">mdi-chevron-right</v-icon>
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <v-dialog v-model="showModal" width="900">
      <v-card class="rounded-lg">
        <div class="flex items-center justify-between px-5 py-3">
          <div class="font-semibold text-[#2366a2]">Add User</div>
          <div class="text-xs text-[#444]">
            ( Following user data will be reflected on the screen once filled )
          </div>
        </div>
        <v-divider />

        <v-card-text class="px-6 py-5">
          <v-form ref="userForm" @submit.prevent="addUser">
            <v-row class="mt-2" align="center">
              <v-col cols="12" md="6">
                <div class="grid grid-cols-[120px_1fr] gap-3 items-center">
                  <div class="text-[13px] text-right text-[#222]">
                    Name<span class="text-red-600 ml-0.5">*</span>
                  </div>
                  <v-text-field
                    v-model="form.name"
                    placeholder="Enter the User Name"
                    density="compact"
                    variant="outlined"
                    :rules="nameRules"
                    required
                  />
                </div>
              </v-col>
              <v-col cols="12" md="6">
                <div class="grid grid-cols-[120px_1fr] gap-3 items-center">
                  <div class="text-[13px] text-right text-[#222]">
                    Mobile no.<span class="text-red-600 ml-0.5">*</span>
                  </div>
                  <v-text-field
                    v-model="form.mobile"
                    placeholder="Enter User Mobile No."
                    density="compact"
                    variant="outlined"
                    :rules="mobileRules"
                    required
                  />
                </div>
              </v-col>

              <v-col cols="12" md="6">
                <div class="grid grid-cols-[120px_1fr] gap-3 items-center">
                  <div class="text-[13px] text-right text-[#222]">
                    Designation<span class="text-red-600 ml-0.5">*</span>
                  </div>
                  <v-text-field
                    v-model="form.designation"
                    placeholder="Enter the User Designation"
                    density="compact"
                    variant="outlined"
                    :rules="designationRules"
                    required
                  />
                </div>
              </v-col>
              <v-col cols="12" md="6">
                <div class="grid grid-cols-[120px_1fr] gap-3 items-center">
                  <div class="text-[13px] text-right text-[#222]">
                    Email ID<span class="text-red-600 ml-0.5">*</span>
                  </div>
                  <v-text-field
                    v-model="form.email"
                    placeholder="Enter User's company Email ID"
                    density="compact"
                    variant="outlined"
                    type="email"
                    :rules="emailRules"
                    required
                  />
                </div>
              </v-col>

              <v-col cols="12">
                <div class="grid grid-cols-[220px_1fr] gap-4 items-start mt-2">
                  <div>
                    <div class="text-[13px] text-right text-[#222]">
                      Profile<span class="text-red-600 ml-0.5">*</span>
                    </div>
                    <div class="text-[11px] text-[#666] mt-1">
                      (You may select one or more roles for the same user on the platform)
                    </div>
                  </div>
                  <div class="flex flex-wrap items-center gap-4">
                    <v-checkbox
                      v-model="form.profile"
                      density="compact"
                      hide-details
                      label="Seller"
                      value="Seller"
                    />
                    <v-checkbox
                      v-model="form.profile"
                      density="compact"
                      hide-details
                      label="Buyer"
                      value="Buyer"
                    />
                    <v-checkbox
                      v-model="form.profile"
                      density="compact"
                      hide-details
                      label="Billing"
                      value="Billing"
                    />
                    <v-checkbox
                      v-model="form.profile"
                      density="compact"
                      hide-details
                      label="Viewer"
                      value="Viewer"
                    />
                    <div v-if="profileError" class="w-full text-red-600 text-xs mt-1">{{ profileError }}</div>
                  </div>
                </div>
              </v-col>
            </v-row>

            <div class="flex justify-center mt-4">
              <v-btn
                class="border-[#2366a2] text-[#2366a2] normal-case min-w-[120px]"
                type="submit"
                variant="outlined"
                >Save User</v-btn
              >
            </div>

            <div class="text-center text-[11px] text-[#444] mt-3">
              You can view the above user's details after saving the changes
            </div>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
  
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { useCompanyStore } from "../composables/useCompanyStore";
import SetupStepper from "../components/SetupStepper.vue";

const router = useRouter();
const companyStore = useCompanyStore();
const users = companyStore.users;
const showModal = ref(false);
const userForm = ref(null);
const profileError = ref("");
const form = reactive({
  name: "",
  designation: "",
  mobile: "",
  email: "",
  profile: [],
});

const nameRules = [
  (v) => !!v || "Name is required",
  (v) => (v && v.length >= 2) || "Name must be at least 2 characters",
];

const designationRules = [
  (v) => !!v || "Designation is required",
  (v) => (v && v.length >= 2) || "Designation must be at least 2 characters",
];

const emailRules = [
  (v) => !!v || "Email is required",
  (v) => /\S+@\S+\.\S+/.test(v) || "Email must be valid",
];

const mobileRules = [
  (v) => !!v || "Mobile is required",
  (v) => /^[0-9]{10,15}$/.test(v) || "Enter a valid mobile number",
];

async function addUser() {
  profileError.value = "";

  if (userForm.value && typeof userForm.value.validate === "function") {
    const result = await userForm.value.validate();
    const valid = typeof result === "object" ? result.valid : result;
    if (!valid) return;
  }

  if (!form.profile.length) {
    profileError.value = "Please select at least one role";
    return;
  }

  companyStore.addUser({ ...form, profile: [...form.profile] });
  Object.assign(form, {
    name: "",
    designation: "",
    mobile: "",
    email: "",
    profile: [],
  });
  showModal.value = false;
}
</script>
