<template>
  <div :class="cardClasses">
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  padding: {
    type: String,
    default: 'md',
    validator: (value) => ['none', 'sm', 'md', 'lg'].includes(value)
  },
  hover: {
    type: Boolean,
    default: false
  }
})

const cardClasses = computed(() => {
  const classes = ['card-skeuo', 'transition-all', 'duration-200']

  // Padding styles
  const paddings = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6'
  }
  if (props.padding !== 'none') {
    classes.push(paddings[props.padding])
  }

  // Hover effect
  if (props.hover) {
    classes.push('hover:shadow-soft-lg hover:-translate-y-0.5 cursor-pointer')
  }

  return classes.join(' ')
})
</script>
