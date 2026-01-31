<template>
  <MainLayout>
    <!-- Welcome Section -->
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-text-primary mb-2">
        Welcome back, {{ currentUser?.name?.split(' ')[0] }}! 👋
      </h1>
      <p class="text-text-muted">Here's your financial overview</p>
    </div>

    <!-- Stat Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
      <StatCard
        label="Total Income"
        :value="totalIncome"
        :icon="ArrowTrendingUpIcon"
        variant="success"
      />
      
      <StatCard
        label="Total Expenses"
        :value="totalExpense"
        :icon="ArrowTrendingDownIcon"
        variant="danger"
      />
      
      <StatCard
        label="Balance"
        :value="balance"
        :icon="WalletIcon"
        :variant="balance >= 0 ? 'primary' : 'danger'"
      />
      
      <StatCard
        label="This Month"
        :value="monthlyIncome - monthlyExpense"
        :icon="ChartBarIcon"
        :variant="monthlyIncome - monthlyExpense >= 0 ? 'success' : 'warning'"
      />
    </div>

    <!-- Monthly Overview -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
      <BaseCard>
        <h3 class="text-lg font-semibold text-text-primary mb-4">Monthly Income</h3>
        <div class="flex items-baseline gap-2">
          <p class="text-3xl font-bold text-success">{{ formatCurrency(monthlyIncome) }}</p>
          <p class="text-sm text-text-muted">this month</p>
        </div>
      </BaseCard>

      <BaseCard>
        <h3 class="text-lg font-semibold text-text-primary mb-4">Monthly Expenses</h3>
        <div class="flex items-baseline gap-2">
          <p class="text-3xl font-bold text-danger">{{ formatCurrency(monthlyExpense) }}</p>
          <p class="text-sm text-text-muted">this month</p>
        </div>
      </BaseCard>
    </div>

    <!-- Recent Transactions & Quick Actions -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
      <!-- Recent Transactions -->
      <div class="lg:col-span-2">
        <RecentTransactions :transactions="recentTransactions" />
      </div>

      <!-- Quick Actions -->
      <BaseCard>
        <h3 class="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
        <div class="space-y-3">
          <router-link
            to="/income"
            class="flex items-center gap-3 p-3 bg-success/10 hover:bg-success/20 rounded-lg transition-colors group"
          >
            <ArrowTrendingUpIcon class="w-5 h-5 text-success" />
            <span class="text-text-primary font-medium group-hover:text-success transition-colors">Add Income</span>
          </router-link>

          <router-link
            to="/expenses"
            class="flex items-center gap-3 p-3 bg-danger/10 hover:bg-danger/20 rounded-lg transition-colors group"
          >
            <ArrowTrendingDownIcon class="w-5 h-5 text-danger" />
            <span class="text-text-primary font-medium group-hover:text-danger transition-colors">Add Expense</span>
          </router-link>

          <router-link
            to="/budgets"
            class="flex items-center gap-3 p-3 bg-warning/10 hover:bg-warning/20 rounded-lg transition-colors group"
          >
            <BanknotesIcon class="w-5 h-5 text-warning" />
            <span class="text-text-primary font-medium group-hover:text-warning transition-colors">Set Budget</span>
          </router-link>

          <router-link
            to="/reports"
            class="flex items-center gap-3 p-3 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors group"
          >
            <ChartBarIcon class="w-5 h-5 text-primary" />
            <span class="text-text-primary font-medium group-hover:text-primary transition-colors">View Reports</span>
          </router-link>
        </div>
      </BaseCard>
    </div>
  </MainLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { useTransactions } from '@/composables/useTransactions'
import MainLayout from '@/layouts/MainLayout.vue'
import StatCard from '@/components/dashboard/StatCard.vue'
import RecentTransactions from '@/components/dashboard/RecentTransactions.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  WalletIcon,
  ChartBarIcon,
  BanknotesIcon
} from '@heroicons/vue/24/outline'

const { currentUser } = useAuth()
const {
  totalIncome,
  totalExpense,
  balance,
  monthlyIncome,
  monthlyExpense,
  getRecentTransactions
} = useTransactions()

const recentTransactions = computed(() => getRecentTransactions(5))

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}
</script>
