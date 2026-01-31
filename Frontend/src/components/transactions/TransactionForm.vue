<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <BaseInput
      v-model="formData.amount"
      label="Amount"
      type="number"
      step="0.01"
      min="0"
      placeholder="0.00"
      required
      :error="errors.amount"
    />

    <BaseSelect
      v-model="formData.category"
      label="Category"
      :options="categories"
      placeholder="Select a category"
      required
      :error="errors.category"
    />

    <BaseSelect
      v-if="type === 'expense'"
      v-model="formData.paymentMethod"
      label="Payment Method"
      :options="paymentMethods"
      placeholder="Select payment method"
      required
      :error="errors.paymentMethod"
    />

    <BaseInput
      v-model="formData.date"
      label="Date"
      type="date"
      required
      :error="errors.date"
    />

    <div class="flex flex-col gap-1.5">
      <label class="text-sm font-medium text-text-secondary">Note (Optional)</label>
      <textarea
        v-model="formData.note"
        rows="3"
        class="w-full px-4 py-2.5 bg-background-elevated border border-border rounded-lg text-text-primary placeholder-text-muted transition-all duration-200 input-glow focus:outline-none focus:border-primary resize-none"
        placeholder="Add a note..."
      ></textarea>
    </div>

    <div class="flex gap-3 pt-4">
      <BaseButton
        type="submit"
        variant="primary"
        full-width
        :disabled="loading"
      >
        {{ loading ? 'Saving...' : (isEdit ? 'Update' : 'Add') }} {{ type === 'income' ? 'Income' : 'Expense' }}
      </BaseButton>
      
      <BaseButton
        v-if="isEdit || showCancel"
        type="button"
        variant="secondary"
        @click="$emit('cancel')"
      >
        Cancel
      </BaseButton>
    </div>
  </form>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useCategories } from '@/composables/useCategories'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseButton from '@/components/base/BaseButton.vue'

const props = defineProps({
  type: {
    type: String,
    required: true,
    validator: (value) => ['income', 'expense'].includes(value)
  },
  transaction: {
    type: Object,
    default: null
  },
  showCancel: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['submit', 'cancel'])

const { getCategoriesByType } = useCategories()

const paymentMethods = ['Cash', 'Credit Card', 'Debit Card', 'Bank Transfer', 'Other']

const categories = computed(() => {
  return getCategoriesByType(props.type).map(cat => cat.name)
})

const isEdit = computed(() => props.transaction !== null)

const formData = ref({
  amount: '',
  category: '',
  paymentMethod: '',
  date: new Date().toISOString().split('T')[0],
  note: ''
})

const loading = ref(false)
const errors = ref({})

// Load transaction data if editing
watch(() => props.transaction, (newVal) => {
  if (newVal) {
    formData.value = {
      amount: newVal.amount,
      category: newVal.category,
      paymentMethod: newVal.paymentMethod || '',
      date: newVal.date,
      note: newVal.note || ''
    }
  } else {
    // Reset form
    formData.value = {
      amount: '',
      category: '',
      paymentMethod: '',
      date: new Date().toISOString().split('T')[0],
      note: ''
    }
  }
}, { immediate: true })

const handleSubmit = async () => {
  errors.value = {}

  if (!formData.value.amount || parseFloat(formData.value.amount) <= 0) {
    errors.value.amount = 'Please enter a valid amount'
    return
  }

  if (!formData.value.category) {
    errors.value.category = 'Please select a category'
    return
  }

  if (props.type === 'expense' && !formData.value.paymentMethod) {
    errors.value.paymentMethod = 'Please select a payment method'
    return
  }

  loading.value = true

  try {
    const transactionData = {
      ...formData.value,
      type: props.type,
      amount: parseFloat(formData.value.amount)
    }
    
    emit('submit', transactionData)
    
    // Reset form if not editing
    if (!isEdit.value) {
      formData.value = {
        amount: '',
        category: '',
        paymentMethod: '',
        date: new Date().toISOString().split('T')[0],
        note: ''
      }
    }
  } finally {
    loading.value = false
  }
}
</script>
