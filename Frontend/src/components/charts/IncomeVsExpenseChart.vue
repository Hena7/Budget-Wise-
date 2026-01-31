<template>
  <BaseCard>
    <h3 class="text-lg font-semibold text-text-primary mb-4">Income vs Expenses</h3>
    <div>
      <Bar v-if="chartData" :data="chartData" :options="chartOptions" />
      <div v-else class="text-center py-8 text-text-muted">
        No transaction data available
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const props = defineProps({
  transactions: {
    type: Array,
    required: true
  }
})

const chartData = computed(() => {
  if (props.transactions.length === 0) return null

  // Get last 6 months
  const months = []
  const currentDate = new Date()
  
  for (let i = 5; i >= 0; i--) {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1)
    months.push({
      month: date.getMonth(),
      year: date.getFullYear(),
      label: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    })
  }

  const incomeData = []
  const expenseData = []

  months.forEach(({ month, year }) => {
    const monthTransactions = props.transactions.filter(t => {
      const tDate = new Date(t.date)
      return tDate.getMonth() === month && tDate.getFullYear() === year
    })

    const income = monthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0)
    
    const expense = monthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0)

    incomeData.push(income)
    expenseData.push(expense)
  })

  return {
    labels: months.map(m => m.label),
    datasets: [
      {
        label: 'Income',
        data: incomeData,
        backgroundColor: '#10b981',
        borderColor: '#10b981',
        borderWidth: 0,
        borderRadius: 6
      },
      {
        label: 'Expenses',
        data: expenseData,
        backgroundColor: '#ef4444',
        borderColor: '#ef4444',
        borderWidth: 0,
        borderRadius: 6
      }
    ]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      position: 'top',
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
          return `${context.dataset.label}: $${context.parsed.y.toLocaleString()}`
        }
      }
    }
  },
  scales: {
    x: {
      grid: {
        color: '#374151',
        drawBorder: false
      },
      ticks: {
        color: '#9ca3af'
      }
    },
    y: {
      grid: {
        color: '#374151',
        drawBorder: false
      },
      ticks: {
        color: '#9ca3af',
        callback: function(value) {
          return '$' + value.toLocaleString()
        }
      }
    }
  }
}
</script>
