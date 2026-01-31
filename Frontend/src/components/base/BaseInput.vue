<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" :for="inputId" class="text-sm font-medium text-text-secondary">
      {{ label }}
      <span v-if="required" class="text-danger">*</span>
    </label>
    
    <div class="relative">
      <input
        :id="inputId"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :min="min"
        :max="max"
        :step="step"
        :class="inputClasses"
        @input="$emit('update:modelValue', $event.target.value)"
        @blur="$emit('blur')"
        @focus="$emit('focus')"
      />
      
      <!-- Error Icon -->
      <div v-if="error" class="absolute right-3 top-1/2 -translate-y-1/2">
        <svg class="w-5 h-5 text-danger" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
        </svg>
      </div>
    </div>
    
    <p v-if="error" class="text-sm text-danger">{{ error }}</p>
    <p v-else-if="hint" class="text-sm text-text-muted">{{ hint }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: [String, Number],
  label: String,
  type: {
    type: String,
    default: 'text'
  },
  placeholder: String,
  required: Boolean,
  disabled: Boolean,
  error: String,
  hint: String,
  min: [String, Number],
  max: [String, Number],
  step: [String, Number]
})

defineEmits(['update:modelValue', 'blur', 'focus'])

const inputId = computed(() => `input-${Math.random().toString(36).substr(2, 9)}`)

const inputClasses = computed(() => {
  const classes = [
    'w-full',
    'px-4',
    'py-2.5',
    'bg-background-elevated',
    'border',
    'rounded-lg',
    'text-text-primary',
    'placeholder-text-muted',
    'transition-all',
    'duration-200',
    'input-glow',
    'focus:outline-none',
    'disabled:opacity-50',
    'disabled:cursor-not-allowed'
  ]

  if (props.error) {
    classes.push('border-danger', 'focus:border-danger', 'focus:ring-danger/50')
  } else {
    classes.push('border-border', 'focus:border-primary')
  }

  return classes.join(' ')
})
</script>
