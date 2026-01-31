<template>
  <MainLayout>
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-text-primary mb-2">Income Management</h1>
        <p class="text-text-muted">Track all your income sources</p>
      </div>
      <BaseButton
        variant="success"
        @click="showAddModal = true"
      >
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Add Income
      </BaseButton>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
      <BaseCard>
        <p class="text-sm text-text-muted mb-1">Total Income</p>
        <p class="text-2xl font-bold text-success">{{ formatCurrency(totalIncome) }}</p>
      </BaseCard>
      
      <BaseCard>
        <p class="text-sm text-text-muted mb-1">This Month</p>
        <p class="text-2xl font-bold text-success">{{ formatCurrency(monthlyIncome) }}</p>
      </BaseCard>
      
      <BaseCard>
        <p class="text-sm text-text-muted mb-1">Transactions</p>
        <p class="text-2xl font-bold text-primary">{{ incomeList.length }}</p>
      </BaseCard>
    </div>

    <!-- Transaction List -->
    <TransactionList
      :transactions="incomeList"
      type="income"
      @edit="handleEdit"
      @delete="handleDelete"
    />

    <!-- Add Income Modal -->
    <BaseModal v-model="showAddModal">
      <template #title>Add Income</template>
      <TransactionForm
        type="income"
        show-cancel
        @submit="handleAdd"
        @cancel="showAddModal = false"
      />
    </BaseModal>

    <!-- Edit Income Modal -->
    <BaseModal v-model="showEditModal">
      <template #title>Edit Income</template>
      <TransactionForm
        type="income"
        :transaction="editingTransaction"
        show-cancel
        @submit="handleUpdate"
        @cancel="showEditModal = false"
      />
    </BaseModal>
  </MainLayout>
</template>

  <script setup>
  import { ref, computed } from 'vue'
  import { useTransactions } from '@/composables/useTransactions'
  import MainLayout from '@/layouts/MainLayout.vue'
  import BaseCard from '@/components/base/BaseCard.vue'
  import BaseButton from '@/components/base/BaseButton.vue'
  import BaseModal from '@/components/base/BaseModal.vue'
  import TransactionForm from '@/components/transactions/TransactionForm.vue'
  import TransactionList from '@/components/transactions/TransactionList.vue'

  const {
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getTransactionsByType,
    totalIncome,
    monthlyIncome
  } = useTransactions()

  const showAddModal = ref(false)
  const showEditModal = ref(false)
  const editingTransaction = ref(null)

  const incomeList = computed(() => getTransactionsByType('income'))

  const handleAdd = (data) => {
    addTransaction(data)
    showAddModal.value = false
  }

  const handleEdit = (transaction) => {
    editingTransaction.value = transaction
    showEditModal.value = true
  }

  const handleUpdate = (data) => {
    updateTransaction(editingTransaction.value.id, data)
    showEditModal.value = false
    editingTransaction.value = null
  }

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this income?')) {
      deleteTransaction(id)
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }
  </script>
