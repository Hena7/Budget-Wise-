<template>
  <AuthLayout>
    <BaseCard class="w-full max-w-md" padding="lg">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
          Welcome Back
        </h1>
        <p class="text-text-muted mt-2">Sign in to manage your finances</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <BaseInput
          v-model="email"
          label="Email"
          type="email"
          placeholder="Enter your email"
          required
          :error="errors.email"
        />

        <BaseInput
          v-model="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          required
          :error="errors.password"
        />

        <div v-if="errors.general" class="p-3 bg-danger/10 border border-danger rounded-lg">
          <p class="text-sm text-danger">{{ errors.general }}</p>
        </div>

        <BaseButton
          type="submit"
          variant="primary"
          size="lg"
          full-width
          :disabled="loading"
        >
          {{ loading ? 'Signing in...' : 'Sign In' }}
        </BaseButton>
      </form>

      <div class="mt-6 text-center">
        <p class="text-text-muted">
          Don't have an account?
          <router-link to="/register" class="text-primary hover:text-primary-light font-medium transition-colors">
            Register here
          </router-link>
        </p>
      </div>
    </BaseCard>
  </AuthLayout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import AuthLayout from '@/layouts/AuthLayout.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseButton from '@/components/base/BaseButton.vue'

const router = useRouter()
const { login } = useAuth()

const email = ref('')
const password = ref('')
const loading = ref(false)
const errors = ref({})

const handleLogin = async () => {
  errors.value = {}
  loading.value = true

  try {
    await login(email.value, password.value)
    router.push('/dashboard')
  } catch (error) {
    errors.value.general = error.message
  } finally {
    loading.value = false
  }
}
</script>
