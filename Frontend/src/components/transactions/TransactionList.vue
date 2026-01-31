<template>
  <BaseCard>
    <div v-if="transactions.length === 0" class="text-center py-12">
      <p class="text-text-muted mb-4">No {{ type }}s found</p>
      <p class="text-sm text-text-muted">Click the button above to add your first {{ type }}</p>
    </div>

    <div v-else class="overflow-x-auto">
      <table class="w-full">
        <thead>
          <tr class="border-b border-border">
            <th class="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Date</th>
            <th class="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Category</th>
            <th v-if="type === 'expense'" class="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Payment</th>
            <th class="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Note</th>
            <th class="text-right py-3 px-4 text-sm font-semibold text-text-secondary">Amount</th>
            <th class="text-right py-3 px-4 text-sm font-semibold text-text-secondary">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="transaction in sortedTransactions"
            :key="transaction.id"
            class="border-b border-border/50 hover:bg-background-elevated transition-colors"
          >
            <td class="py-3 px-4 text-sm text-text-primary">
              {{ formatDate(transaction.date) }}
            </td>
            <td class="py-3 px-4">
              <span class="inline-flex items-center px-2.5 py-1 rounded-lg text-sm font-medium bg-primary/10 text-primary">
                {{ transaction.category }}
              </span>
            </td>
            <td v-if="type === 'expense'" class="py-3 px-4 text-sm text-text-muted">
              {{ transaction.paymentMethod }}
            </td>
            <td class="py-3 px-4 text-sm text-text-muted truncate max-w-xs">
              {{ transaction.note || '-' }}
            </td>
            <td class="py-3 px-4 text-right">
              <span :class="amountClass" class="font-semibold">
                {{ formatAmount(transaction.amount) }}
              </span>
            </td>
            <td class="py-3 px-4 text-right">
              <div class="flex items-center justify-end gap-2">
                <button
                  @click="$emit('edit', transaction)"
                  class="p-1.5 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                  title="Edit"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  @click="$emit('delete', transaction.id)"
                  class="p-1.5 text-danger hover:bg-danger/10 rounded-lg transition-colors"
                  title="Delete"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue'
import BaseCard from '@/components/base/BaseCard.vue'

const props = defineProps({
  transactions: {
    type: Array,
    required: true
  },
  type: {
    type: String,
    required: true,
    validator: (value) => ['income', 'expense'].includes(value)
  }
})

defineEmits(['edit', 'delete'])

const sortedTransactions = computed(() => {
  return [...props.transactions].sort((a, b) => new Date(b.date) - new Date(a.date))
})

const amountClass = computed(() => {
  return props.type === 'income' ? 'text-success' : 'text-danger'
})

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

const formatAmount = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}
</script>
