import { ref, computed } from "vue";
import { useAuth } from "./useAuth";

const getStorageKey = (userId) => `budgetwise_categories_${userId}`;

const DEFAULT_CATEGORIES = {
  income: ["Salary", "Freelance", "Investment", "Gift"],
  expense: [
    "Food",
    "Transport",
    "Rent",
    "Utilities",
    "Entertainment",
    "Healthcare",
    "Shopping",
  ],
};

export function useCategories() {
  const { currentUser } = useAuth();
  const categories = ref([]);

  // Load categories from localStorage
  const loadCategories = () => {
    if (!currentUser.value) return;

    const key = getStorageKey(currentUser.value.id);
    const data = localStorage.getItem(key);

    if (data) {
      categories.value = JSON.parse(data);
    } else {
      // Initialize with default categories
      initializeDefaultCategories();
    }
  };

  // Save categories to localStorage
  const saveCategories = () => {
    if (!currentUser.value) return;

    const key = getStorageKey(currentUser.value.id);
    localStorage.setItem(key, JSON.stringify(categories.value));
  };

  // Initialize default categories
  const initializeDefaultCategories = () => {
    const defaultCats = [];

    DEFAULT_CATEGORIES.income.forEach((name) => {
      defaultCats.push({
        id: `income-${Date.now()}-${Math.random()}`,
        name,
        type: "income",
        isDefault: true,
      });
    });

    DEFAULT_CATEGORIES.expense.forEach((name) => {
      defaultCats.push({
        id: `expense-${Date.now()}-${Math.random()}`,
        name,
        type: "expense",
        isDefault: true,
      });
    });

    categories.value = defaultCats;
    saveCategories();
  };

  // Initialize
  loadCategories();

  // Add category
  const addCategory = (name, type) => {
    const newCategory = {
      id: `${type}-${Date.now()}`,
      name,
      type,
      isDefault: false,
      createdAt: new Date().toISOString(),
    };
    categories.value.push(newCategory);
    saveCategories();
    return newCategory;
  };

  // Delete category (only custom categories)
  const deleteCategory = (id) => {
    const category = categories.value.find((c) => c.id === id);
    if (category && !category.isDefault) {
      categories.value = categories.value.filter((c) => c.id !== id);
      saveCategories();
      return true;
    }
    return false;
  };

  // Get categories by type
  const getCategoriesByType = (type) => {
    return categories.value.filter((c) => c.type === type);
  };

  // Computed properties
  const incomeCategories = computed(() => getCategoriesByType("income"));
  const expenseCategories = computed(() => getCategoriesByType("expense"));

  return {
    categories,
    addCategory,
    deleteCategory,
    getCategoriesByType,
    incomeCategories,
    expenseCategories,
    loadCategories,
  };
}
