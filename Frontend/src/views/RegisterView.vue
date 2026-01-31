<template>
  <AuthLayout>
    <BaseCard class="w-full max-w-md" padding="lg">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
          Create Account
        </h1>
        <p class="text-text-muted mt-2">Start managing your finances today</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <BaseInput
          v-model="name"
          label="Full Name"
          type="text"
          placeholder="Enter your full name"
          required
          :error="errors.name"
        />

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
          placeholder="Create a password"
          required
          :error="errors.password"
          hint="Minimum 6 characters"
        />

        <BaseInput
          v-model="confirmPassword"
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          required
          :error="errors.confirmPassword"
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
          {{ loading ? 'Creating account...' : 'Create Account' }}
        </BaseButton>
      </form>

      <div class="mt-6 text-center">
        <p class="text-text-muted">
          Already have an account?
          <router-link to="/login" class="text-primary hover:text-primary-light font-medium transition-colors">
            Sign in here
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
const { register } = useAuth()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const errors = ref({})

const handleRegister = async () => {
  errors.value = {}

  // Validation
  if (password.value.length < 6) {
    errors.value.password = 'Password must be at least 6 characters'
    return
  }

  if (password.value !== confirmPassword.value) {
    errors.value.confirmPassword = 'Passwords do not match'
    return
  }

  loading.value = true

  try {
    await register(name.value, email.value, password.value)
    router.push('/dashboard')
  } catch (error) {
    errors.value.general = error.message
  } finally {
    loading.value = false
  }
}
</script>
