<template>
  <BaseCard>
    <h3 class="text-lg font-semibold text-text-primary mb-4">Expenses by Category</h3>
    <div class="flex justify-center">
      <div class="w-full max-w-sm">
        <Pie v-if="chartData" :data="chartData" :options="chartOptions" />
        <div v-else class="text-center py-8 text-text-muted">
          No expense data available
        </div>
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue'
import { Pie } from 'vue-chartjs'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const props = defineProps({
  transactions: {
    type: Array,
    required: true
  }
})

const chartData = computed(() => {
  const expenses = props.transactions.filter(t => t.type === 'expense')
  
  if (expenses.length === 0) return null

  // Group by category
  const categoryTotals = {}
  expenses.forEach(expense => {
    if (!categoryTotals[expense.category]) {
      categoryTotals[expense.category] = 0
    }
    categoryTotals[expense.category] += parseFloat(expense.amount)
  })

  const labels = Object.keys(categoryTotals)
  const data = Object.values(categoryTotals)

  // Generate colors
  const colors = generateColors(labels.length)

  return {
    labels,
    datasets: [{
      data,
      backgroundColor: colors,
      borderColor: '#1a1f2e',
      borderWidth: 2
    }]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#f9fafb',
        padding: 15,
        font: {
          size: 12
        }
      }
    },
    tooltip: {
      backgroundColor: '#1a1f2e',
      titleColor: '#f9fafb',
      bodyColor: '#d1d5db',
      padding: 12,
      cornerRadius: 8,
      callbacks: {
        label: function(context) {
          const label = context.label || ''
          const value = context.parsed || 0
          const total = context.dataset.data.reduce((a, b) => a + b, 0)
          const percentage = ((value / total) * 100).toFixed(1)
          return `${label}: $${value.toLocaleString()} (${percentage}%)`
        }
      }
    }
  }
}

const generateColors = (count) => {
  const baseColors = [
    '#3b82f6', // blue
    '#ef4444', // red
    '#10b981', // green
    '#f59e0b', // yellow
    '#8b5cf6', // purple
    '#ec4899', // pink
    '#14b8a6', // teal
    '#f97316'  // orange
  ]
  
  const colors = []
  for (let i = 0; i < count; i++) {
    colors.push(baseColors[i % baseColors.length])
  }
  return colors
}
</script>
