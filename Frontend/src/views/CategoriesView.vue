<template>
  <MainLayout>
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-text-primary mb-2">Category Management</h1>
      <p class="text-text-muted">Organize your income and expense categories</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Income Categories -->
      <BaseCard>
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-semibold text-text-primary flex items-center gap-2">
            <svg class="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            Income Categories
          </h2>
          <BaseButton size="sm" variant="success" @click="showAddIncome = true">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Add
          </BaseButton>
        </div>

        <div class="space-y-2">
          <div
            v-for="category in incomeCategories"
            :key="category.id"
            class="flex items-center justify-between p-3 bg-background-elevated rounded-lg hover:bg-background hover:shadow-soft transition-all duration-200"
          >
            <div class="flex items-center gap-3">
              <div class="p-2 bg-success/10 rounded-lg">
                <svg class="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd" />
                </svg>
              </div>
              <span class="font-medium text-text-primary">{{ category.name }}</span>
              <span v-if="category.isDefault" class="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded">
                Default
              </span>
            </div>
            
            <button
              v-if="!category.isDefault"
              @click="handleDelete(category.id)"
              class="p-1.5 text-danger hover:bg-danger/10 rounded-lg transition-colors"
              title="Delete category"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>

          <div v-if="incomeCategories.length === 0" class="text-center py-8">
            <p class="text-text-muted">No income categories yet</p>
          </div>
        </div>
      </BaseCard>

      <!-- Expense Categories -->
      <BaseCard>
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-semibold text-text-primary flex items-center gap-2">
            <svg class="w-6 h-6 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
            </svg>
            Expense Categories
          </h2>
          <BaseButton size="sm" variant="danger" @click="showAddExpense = true">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Add
          </BaseButton>
        </div>

        <div class="space-y-2">
          <div
            v-for="category in expenseCategories"
            :key="category.id"
            class="flex items-center justify-between p-3 bg-background-elevated rounded-lg hover:bg-background hover:shadow-soft transition-all duration-200"
          >
            <div class="flex items-center gap-3">
              <div class="p-2 bg-danger/10 rounded-lg">
                <svg class="w-4 h-4 text-danger" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clip-rule="evenodd" />
                </svg>
              </div>
              <span class="font-medium text-text-primary">{{ category.name }}</span>
              <span v-if="category.isDefault" class="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded">
                Default
              </span>
            </div>
            
            <button
              v-if="!category.isDefault"
              @click="handleDelete(category.id)"
              class="p-1.5 text-danger hover:bg-danger/10 rounded-lg transition-colors"
              title="Delete category"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>

          <div v-if="expenseCategories.length === 0" class="text-center py-8">
            <p class="text-text-muted">No expense categories yet</p>
          </div>
        </div>
      </BaseCard>
    </div>

    <!-- Add Income Category Modal -->
    <BaseModal v-model="showAddIncome">
      <template #title>Add Income Category</template>
      <form @submit.prevent="handleAddIncome" class="space-y-4">
        <BaseInput
          v-model="newCategoryName"
          label="Category Name"
          placeholder="Enter category name"
          required
        />
        <BaseButton type="submit" variant="success" full-width>
          Add Category
        </BaseButton>
      </form>
    </BaseModal>

    <!-- Add Expense Category Modal -->
    <BaseModal v-model="showAddExpense">
      <template #title>Add Expense Category</template>
      <form @submit.prevent="handleAddExpense" class="space-y-4">
        <BaseInput
          v-model="newCategoryName"
          label="Category Name"
          placeholder="Enter category name"
          required
        />
        <BaseButton type="submit" variant="danger" full-width>
          Add Category
        </BaseButton>
      </form>
    </BaseModal>
  </MainLayout>
</template>

<script setup>
import { ref } from 'vue'
import { useCategories } from '@/composables/useCategories'
import MainLayout from '@/layouts/MainLayout.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseModal from '@/components/base/BaseModal.vue'
import BaseInput from '@/components/base/BaseInput.vue'

const {
  incomeCategories,
  expenseCategories,
  addCategory,
  deleteCategory
} = useCategories()

const showAddIncome = ref(false)
const showAddExpense = ref(false)
const newCategoryName = ref('')

const handleAddIncome = () => {
  if (newCategoryName.value.trim()) {
    addCategory(newCategoryName.value.trim(), 'income')
    newCategoryName.value = ''
    showAddIncome.value = false
  }
}

const handleAddExpense = () => {
  if (newCategoryName.value.trim()) {
    addCategory(newCategoryName.value.trim(), 'expense')
    newCategoryName.value = ''
    showAddExpense.value = false
  }
}

const handleDelete = (id) => {
  if (confirm('Are you sure you want to delete this category?')) {
    const success = deleteCategory(id)
    if (!success) {
      alert('Cannot delete default categories')
    }
  }
}
</script>
