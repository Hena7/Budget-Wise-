<template>
  <div class="min-h-screen flex flex-col lg:flex-row">
    <!-- Sidebar -->
    <aside 
      :class="[
        'lg:w-64 bg-background-card border-r border-border transition-all duration-300',
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      ]"
      class="fixed lg:sticky top-0 h-screen z-40"
    >
      <div class="flex flex-col h-full">
        <!-- Logo -->
        <div class="p-6 border-b border-border">
          <h1 class="text-2xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
            BudgetWise
          </h1>
          <p class="text-sm text-text-muted mt-1">Manage your finances</p>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 p-4 overflow-y-auto custom-scrollbar">
          <router-link
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:text-text-primary hover:bg-background-elevated transition-all duration-200 mb-2"
            active-class="!text-primary !bg-primary/10 shadow-glow"
          >
            <component :is="link.icon" class="w-5 h-5" />
            <span class="font-medium">{{ link.label }}</span>
          </router-link>
        </nav>

        <!-- User Info -->
        <div class="p-4 border-t border-border">
          <div class="flex items-center gap-3 px-4 py-3 bg-background-elevated rounded-lg">
            <div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
              {{ userInitials }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-text-primary truncate">{{ currentUser?.name }}</p>
              <p class="text-xs text-text-muted truncate">{{ currentUser?.email }}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>

    <!-- Mobile Sidebar Overlay -->
    <div 
      v-if="isSidebarOpen"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
      @click="toggleSidebar"
    ></div>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-h-screen lg:ml-0">
      <!-- Navbar -->
      <Navbar @toggle-sidebar="toggleSidebar" />

      <!-- Page Content -->
      <main class="flex-1 p-4 md:p-6 lg:p-8 bg-background overflow-y-auto custom-scrollbar">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuth } from '@/composables/useAuth'
import Navbar from '@/components/layout/Navbar.vue'
import {
  HomeIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  TagIcon,
  BanknotesIcon,
  ChartBarIcon
} from '@heroicons/vue/24/outline'

const { currentUser } = useAuth()
const isSidebarOpen = ref(false)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}

const userInitials = computed(() => {
  if (!currentUser.value?.name) return 'U'
  return currentUser.value.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
})

const navLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: HomeIcon },
  { to: '/income', label: 'Income', icon: ArrowTrendingUpIcon },
  { to: '/expenses', label: 'Expenses', icon: ArrowTrendingDownIcon },
  { to: '/categories', label: 'Categories', icon: TagIcon },
  { to: '/budgets', label: 'Budgets', icon: BanknotesIcon },
  { to: '/reports', label: 'Reports', icon: ChartBarIcon }
]
</script>
