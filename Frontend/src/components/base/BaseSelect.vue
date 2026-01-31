<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" :for="selectId" class="text-sm font-medium text-text-secondary">
      {{ label }}
      <span v-if="required" class="text-danger">*</span>
    </label>
    
    <select
      :id="selectId"
      :value="modelValue"
      :required="required"
      :disabled="disabled"
      :class="selectClasses"
      @change="$emit('update:modelValue', $event.target.value)"
    >
      <option value="" disabled>{{ placeholder || 'Select an option' }}</option>
      <option 
        v-for="option in options" 
        :key="optionValue(option)" 
        :value="optionValue(option)"
      >
        {{ optionLabel(option) }}
      </option>
    </select>
    
    <p v-if="error" class="text-sm text-danger">{{ error }}</p>
    <p v-else-if="hint" class="text-sm text-text-muted">{{ hint }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: [String, Number],
  label: String,
  options: {
    type: Array,
    required: true
  },
  placeholder: String,
  required: Boolean,
  disabled: Boolean,
  error: String,
  hint: String,
  optionValue: {
    type: Function,
    default: (option) => typeof option === 'object' ? option.value : option
  },
  optionLabel: {
    type: Function,
    default: (option) => typeof option === 'object' ? option.label : option
  }
})

defineEmits(['update:modelValue'])

const selectId = computed(() => `select-${Math.random().toString(36).substr(2, 9)}`)

const selectClasses = computed(() => {
  const classes = [
    'w-full',
    'px-4',
    'py-2.5',
    'bg-background-elevated',
    'border',
    'rounded-lg',
    'text-text-primary',
    'transition-all',
    'duration-200',
    'input-glow',
    'focus:outline-none',
    'disabled:opacity-50',
    'disabled:cursor-not-allowed',
    'cursor-pointer'
  ]

  if (props.error) {
    classes.push('border-danger', 'focus:border-danger', 'focus:ring-danger/50')
  } else {
    classes.push('border-border', 'focus:border-primary')
  }

  return classes.join(' ')
})
</script>
