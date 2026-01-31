import { createRouter, createWebHistory } from "vue-router";
import { useAuth } from "@/composables/useAuth";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: "/dashboard",
    },
    {
      path: "/login",
      name: "Login",
      component: () => import("@/views/LoginView.vue"),
      meta: { requiresGuest: true },
    },
    {
      path: "/register",
      name: "Register",
      component: () => import("@/views/RegisterView.vue"),
      meta: { requiresGuest: true },
    },
    {
      path: "/dashboard",
      name: "Dashboard",
      component: () => import("@/views/DashboardView.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/income",
      name: "Income",
      component: () => import("@/views/IncomeView.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/expenses",
      name: "Expenses",
      component: () => import("@/views/ExpensesView.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/categories",
      name: "Categories",
      component: () => import("@/views/CategoriesView.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/budgets",
      name: "Budgets",
      component: () => import("@/views/BudgetsView.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/reports",
      name: "Reports",
      component: () => import("@/views/ReportsView.vue"),
      meta: { requiresAuth: true },
    },
  ],
});

// Navigation guards
router.beforeEach((to, from, next) => {
  const { isAuthenticated } = useAuth();

  if (to.meta.requiresAuth && !isAuthenticated.value) {
    next("/login");
  } else if (to.meta.requiresGuest && isAuthenticated.value) {
    next("/dashboard");
  } else {
    next();
  }
});

export default router;
