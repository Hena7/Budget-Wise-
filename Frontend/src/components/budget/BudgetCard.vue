<template>
  <BaseCard>
    <div class="flex items-center justify-between mb-3">
      <div class="flex items-center gap-3">
        <div :class="iconWrapperClass">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
          </svg>
        </div>
        <div>
          <h3 class="font-semibold text-text-primary">{{ category }}</h3>
          <p class="text-sm text-text-muted">{{ monthYear }}</p>
        </div>
      </div>
    </div>

    <div class="space-y-2">
      <div class="flex justify-between text-sm">
        <span class="text-text-muted">Budget</span>
        <span class="font-medium text-text-primary">{{ formatCurrency(budget) }}</span>
      </div>
      
      <div class="flex justify-between text-sm">
        <span class="text-text-muted">Spent</span>
        <span :class="spentClass" class="font-medium">{{ formatCurrency(spent) }}</span>
      </div>
      
      <div class="flex justify-between text-sm font-semibold">
        <span class="text-text-secondary">Remaining</span>
        <span :class="remainingClass">{{ formatCurrency(remaining) }}</span>
      </div>
    </div>

    <!-- Progress Bar -->
    <div class="mt-4">
      <div class="flex justify-between text-xs text-text-muted mb-1">
        <span>{{ percentage }}%</span>
        <span v-if="isOverBudget" class="text-danger font-medium">⚠️ Over Budget</span>
      </div>
      <div class="h-2 bg-background-elevated rounded-full overflow-hidden">
        <div
          :class="progressBarClass"
          :style="{ width: `${Math.min(percentage, 100)}%` }"
          class="h-full rounded-full transition-all duration-500"
        ></div>
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue'
import BaseCard from '@/components/base/BaseCard.vue'

const props = defineProps({
  category: {
    type: String,
    required: true
  },
  budget: {
    type: Number,
    required: true
  },
  spent: {
    type: Number,
    required: true
  },
  month: {
    type: Number,
    required: true
  },
  year: {
    type: Number,
    required: true
  }
})

const remaining = computed(() => props.budget - props.spent)
const percentage = computed(() => {
  if (props.budget === 0) return 0
  return Math.round((props.spent / props.budget) * 100)
})
const isOverBudget = computed(() => remaining.value < 0)

const monthYear = computed(() => {
  const date = new Date(props.year, props.month)
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
})

const iconWrapperClass = computed(() => {
  if (isOverBudget.value) return 'p-2 bg-danger/10 text-danger rounded-lg'
  if (percentage.value >= 80) return 'p-2 bg-warning/10 text-warning rounded-lg'
  return 'p-2 bg-success/10 text-success rounded-lg'
})

const spentClass = computed(() => {
  if (isOverBudget.value) return 'text-danger'
  if (percentage.value >= 80) return 'text-warning'
  return 'text-text-primary'
})

const remainingClass = computed(() => {
  if (isOverBudget.value) return 'text-danger'
  if (remaining.value < props.budget * 0.2) return 'text-warning'
  return 'text-success'
})

const progressBarClass = computed(() => {
  if (isOverBudget.value) return 'bg-danger shadow-glow-danger'
  if (percentage.value >= 80) return 'bg-warning'
  return 'bg-success shadow-glow-success'
})

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}
</script>
