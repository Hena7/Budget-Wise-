<template>
  <BaseCard>
    <h3 class="text-lg font-semibold text-text-primary mb-4">Recent Transactions</h3>
    
    <div v-if="transactions.length === 0" class="text-center py-8">
      <p class="text-text-muted">No transactions yet</p>
    </div>

    <div v-else class="space-y-3">
      <div
        v-for="transaction in transactions"
        :key="transaction.id"
        class="flex items-center justify-between p-3 bg-background-elevated rounded-lg hover:bg-background hover:shadow-soft transition-all duration-200"
      >
        <div class="flex items-center gap-3 flex-1 min-w-0">
          <div :class="iconWrapperClasses(transaction.type)">
            <component :is="getIcon(transaction.type)" class="w-4 h-4" />
          </div>
          
          <div class="flex-1 min-w-0">
            <p class="font-medium text-text-primary truncate">{{ transaction.category }}</p>
            <p class="text-sm text-text-muted">{{ formatDate(transaction.date) }}</p>
          </div>
        </div>

        <div class="text-right">
          <p :class="amountClasses(transaction.type)" class="font-semibold">
            {{ transaction.type === 'income' ? '+' : '-' }}{{ formatAmount(transaction.amount) }}
          </p>
        </div>
      </div>
    </div>

    <router-link 
      v-if="transactions.length > 0"
      to="/expenses" 
      class="block text-center text-sm text-primary hover:text-primary-light font-medium mt-4 transition-colors"
    >
      View all transactions →
    </router-link>
  </BaseCard>
</template>

<script setup>
import BaseCard from '@/components/base/BaseCard.vue'
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/vue/24/solid'

defineProps({
  transactions: {
    type: Array,
    required: true
  }
})

const getIcon = (type) => {
  return type === 'income' ? ArrowTrendingUpIcon : ArrowTrendingDownIcon
}

const iconWrapperClasses = (type) => {
  const base = 'p-2 rounded-lg'
  return type === 'income' 
    ? `${base} bg-success/10 text-success`
    : `${base} bg-danger/10 text-danger`
}

const amountClasses = (type) => {
  return type === 'income' ? 'text-success' : 'text-danger'
}

const formatAmount = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  })
}
</script>
