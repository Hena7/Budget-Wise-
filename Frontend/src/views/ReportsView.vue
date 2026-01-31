<template>
  <MainLayout>
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-text-primary mb-2">Reports & Analytics</h1>
      <p class="text-text-muted">Visualize your financial data</p>
    </div>

    <!-- Summary Stats -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 mb-6">
      <BaseCard>
        <p class="text-sm text-text-muted mb-1">Total Transactions</p>
        <p class="text-2xl font-bold text-primary">{{ transactions.length }}</p>
      </BaseCard>
      
      <BaseCard>
        <p class="text-sm text-text-muted mb-1">Categories Used</p>
        <p class="text-2xl font-bold text-primary">{{ uniqueCategories }}</p>
      </BaseCard>
      
      <BaseCard>
        <p class="text-sm text-text-muted mb-1">Avg. Monthly Expense</p>
        <p class="text-2xl font-bold text-danger">{{ formatCurrency(avgMonthlyExpense) }}</p>
      </BaseCard>
      
      <BaseCard>
        <p class="text-sm text-text-muted mb-1">Savings Rate</p>
        <p class="text-2xl font-bold text-success">{{ savingsRate }}%</p>
      </BaseCard>
    </div>

    <!-- Charts Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <ExpensesPieChart :transactions="transactions" />
      <IncomeVsExpenseChart :transactions="transactions" />
    </div>

    <!-- Spending Trend (Full Width) -->
    <SpendingTrendChart :transactions="transactions" />
  </MainLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useTransactions } from '@/composables/useTransactions'
import MainLayout from '@/layouts/MainLayout.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import ExpensesPieChart from '@/components/charts/ExpensesPieChart.vue'
import IncomeVsExpenseChart from '@/components/charts/IncomeVsExpenseChart.vue'
import SpendingTrendChart from '@/components/charts/SpendingTrendChart.vue'

const {
  transactions,
  totalIncome,
  totalExpense
} = useTransactions()

const uniqueCategories = computed(() => {
  const categories = new Set(transactions.value.map(t => t.category))
  return categories.size
})

const avgMonthlyExpense = computed(() => {
  const expenses = transactions.value.filter(t => t.type === 'expense')
  if (expenses.length === 0) return 0

  // Group by month
  const monthlyTotals = {}
  expenses.forEach(expense => {
    const date = new Date(expense.date)
    const key = `${date.getFullYear()}-${date.getMonth()}`
    if (!monthlyTotals[key]) {
      monthlyTotals[key] = 0
    }
    monthlyTotals[key] += parseFloat(expense.amount)
  })

  const months = Object.keys(monthlyTotals).length
  if (months === 0) return 0

  const total = Object.values(monthlyTotals).reduce((sum, val) => sum + val, 0)
  return Math.round(total / months)
})

const savingsRate = computed(() => {
  if (totalIncome.value === 0) return 0
  const savings = totalIncome.value - totalExpense.value
  return Math.round((savings / totalIncome.value) * 100)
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
