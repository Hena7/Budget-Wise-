<template>
  <header class="bg-background-card border-b border-border sticky top-0 z-20">
    <div class="flex items-center justify-between px-4 md:px-6 py-4">
      <!-- Mobile Menu Button -->
      <button
        @click="$emit('toggle-sidebar')"
        class="lg:hidden p-2 rounded-lg hover:bg-background-elevated transition-colors"
      >
        <svg class="w-6 h-6 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <!-- Page Title (hidden on mobile, shown on desktop) -->
      <div class="hidden lg:block">
        <h2 class="text-xl font-semibold text-text-primary">{{ pageTitle }}</h2>
      </div>

      <!-- Right Section -->
      <div class="flex items-center gap-4 ml-auto">
        <!-- Current Date -->
        <div class="hidden md:block text-sm text-text-muted">
          {{ currentDate }}
        </div>

        <!-- Logout Button -->
        <BaseButton 
          variant="secondary" 
          size="sm"
          @click="handleLogout"
        >
          <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </BaseButton>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import BaseButton from '@/components/base/BaseButton.vue'

defineEmits(['toggle-sidebar'])

const route = useRoute()
const router = useRouter()
const { logout } = useAuth()

const pageTitle = computed(() => {
  const titles = {
    '/dashboard': 'Dashboard',
    '/income': 'Income Management',
    '/expenses': 'Expense Management',
    '/categories': 'Categories',
    '/budgets': 'Budget Planning',
    '/reports': 'Reports & Analytics'
  }
  return titles[route.path] || 'BudgetWise'
})

const currentDate = computed(() => {
  return new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
})

const handleLogout = () => {
  logout()
  router.push('/login')
}
</script>
