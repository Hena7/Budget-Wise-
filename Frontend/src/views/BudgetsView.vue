<template>
  <MainLayout>
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-text-primary mb-2">Budget Planning</h1>
      <p class="text-text-muted">Set and track monthly budgets for each category</p>
    </div>

    <!-- Add Budget Form -->
    <BaseCard class="mb-6">
      <h2 class="text-xl font-semibold text-text-primary mb-4">Set Monthly Budget</h2>
      <form @submit.prevent="handleSetBudget" class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <BaseSelect
          v-model="budgetForm.category"
          label="Category"
          :options="expenseCategories.map(c => c.name)"
          placeholder="Select category"
          required
        />

        <BaseInput
          v-model="budgetForm.amount"
          label="Budget Amount"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          required
        />

        <BaseSelect
          v-model="budgetForm.month"
          label="Month"
          :options="months"
          :option-value="(m) => m.value"
          :option-label="(m) => m.label"
          required
        />

        <div class="flex items-end">
          <BaseButton type="submit" variant="primary" full-width>
            Set Budget
          </BaseButton>
        </div>
      </form>
    </BaseCard>

    <!-- Budget Cards -->
    <div v-if="currentMonthBudgets.length > 0">
      <h2 class="text-xl font-semibold text-text-primary mb-4">
        Current Month Budgets ({{ currentMonthName }})
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <BudgetCard
          v-for="budget in currentMonthBudgets"
          :key="budget.id"
          :category="budget.category"
          :budget="budget.amount"
          :spent="calculateSpent(budget.category, budget.month, budget.year)"
          :month="budget.month"
          :year="budget.year"
        />
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-12">
      <div class="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
        <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 class="text-lg font-semibold text-text-primary mb-2">No Budgets Set</h3>
      <p class="text-text-muted">Set your first budget using the form above</p>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useBudget } from '@/composables/useBudget'
import { useCategories } from '@/composables/useCategories'
import MainLayout from '@/layouts/MainLayout.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BudgetCard from '@/components/budget/BudgetCard.vue'

const { expenseCategories } = useCategories()
const {
  setBudget,
  getCurrentMonthBudgets,
  calculateSpent
} = useBudget()

const currentDate = new Date()
const currentMonthBudgets = computed(() => getCurrentMonthBudgets())

const currentMonthName = computed(() => {
  return currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
})

const budgetForm = ref({
  category: '',
  amount: '',
  month: currentDate.getMonth(),
  year: currentDate.getFullYear()
})

const months = [
  { value: 0, label: 'January' },
  { value: 1, label: 'February' },
  { value: 2, label: 'March' },
  { value: 3, label: 'April' },
  { value: 4, label: 'May' },
  { value: 5, label: 'June' },
  { value: 6, label: 'July' },
  { value: 7, label: 'August' },
  { value: 8, label: 'September' },
  { value: 9, label: 'October' },
  { value: 10, label: 'November' },
  { value: 11, label: 'December' }
]

const handleSetBudget = () => {
  setBudget(
    budgetForm.value.category,
    parseInt(budgetForm.value.month),
    budgetForm.value.year,
    parseFloat(budgetForm.value.amount)
  )
  
  // Reset form
  budgetForm.value.category = ''
  budgetForm.value.amount = ''
}
</script>
