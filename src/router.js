import { createRouter, createWebHistory } from "vue-router";
import CompanyDetails from "./pages/CompanyDetails.vue";
import AddUsers from "./pages/AddUsers.vue";
import SubmitForApproval from "./pages/SubmitForApproval.vue";
import Students from "./pages/Students.vue";


const routes = [
  { path: "/", redirect: "/company-details" },
  { path: "/company-details", component: CompanyDetails },
  { path: "/add-users", component: AddUsers },
  { path: "/submit-approval", component: SubmitForApproval },
  { path: "/students", component: Students },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
