<template>
  <BaseCard>
    <h3 class="text-lg font-semibold text-text-primary mb-4">Spending Trend</h3>
    <div>
      <Line v-if="chartData" :data="chartData" :options="chartOptions" />
      <div v-else class="text-center py-8 text-text-muted">
        No expense data available
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

const props = defineProps({
  transactions: {
    type: Array,
    required: true
  }
})

const chartData = computed(() => {
  const expenses = props.transactions.filter(t => t.type === 'expense')
  
  if (expenses.length === 0) return null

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

  const expenseData = months.map(({ month, year }) => {
    return expenses
      .filter(t => {
        const tDate = new Date(t.date)
        return tDate.getMonth() === month && tDate.getFullYear() === year
      })
      .reduce((sum, t) => sum + parseFloat(t.amount), 0)
  })

  return {
    labels: months.map(m => m.label),
    datasets: [{
      label: 'Total Expenses',
      data: expenseData,
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      borderWidth: 3,
      fill: true,
      tension: 0.4,
      pointRadius: 5,
      pointHoverRadius: 7,
      pointBackgroundColor: '#3b82f6',
      pointBorderColor: '#1a1f2e',
      pointBorderWidth: 2
    }]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      backgroundColor: '#1a1f2e',
      titleColor: '#f9fafb',
      bodyColor: '#d1d5db',
      padding: 12,
      cornerRadius: 8,
      callbacks: {
        label: function(context) {
          return `Expenses: $${context.parsed.y.toLocaleString()}`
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
