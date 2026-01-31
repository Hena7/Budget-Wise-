<template>
  <BaseCard :class="cardClasses" hover>
    <div class="flex items-center justify-between">
      <div class="flex-1">
        <p class="text-sm font-medium text-text-muted mb-1">{{ label }}</p>
        <p :class="valueClasses">{{ formattedValue }}</p>
        <p v-if="trend" :class="trendClasses" class="text-sm mt-1 flex items-center gap-1">
          <component :is="trendIcon" class="w-4 h-4" />
          {{ trend }}
        </p>
      </div>
      
      <div :class="iconWrapperClasses">
        <component :is="icon" class="w-6 h-6" />
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue'
import BaseCard from '@/components/base/BaseCard.vue'
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  value: {
    type: Number,
    required: true
  },
  icon: {
    type: Object,
    required: true
  },
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'success', 'danger', 'warning'].includes(value)
  },
  trend: String,
  trendUp: Boolean
})

const formattedValue = computed(() => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(props.value)
})

const cardClasses = computed(() => {
  const variants = {
    primary: 'border-l-4 border-primary',
    success: 'border-l-4 border-success',
    danger: 'border-l-4 border-danger',
    warning: 'border-l-4 border-warning'
  }
  return variants[props.variant]
})

const valueClasses = computed(() => {
  const base = 'text-2xl font-bold'
  const variants = {
    primary: 'text-primary',
    success: 'text-success',
    danger: 'text-danger',
    warning: 'text-warning'
  }
  return `${base} ${variants[props.variant]}`
})

const iconWrapperClasses = computed(() => {
  const base = 'p-3 rounded-lg'
  const variants = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-success/10 text-success',
    danger: 'bg-danger/10 text-danger',
    warning: 'bg-warning/10 text-warning'
  }
  return `${base} ${variants[props.variant]}`
})

const trendClasses = computed(() => {
  return props.trendUp ? 'text-success' : 'text-danger'
})

const trendIcon = computed(() => {
  return props.trendUp ? ArrowTrendingUpIcon : ArrowTrendingDownIcon
})
</script>
