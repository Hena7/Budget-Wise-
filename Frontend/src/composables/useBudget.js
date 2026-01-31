import { ref, computed } from "vue";
import { useAuth } from "./useAuth";
import { useTransactions } from "./useTransactions";

const getStorageKey = (userId) => `budgetwise_budgets_${userId}`;

export function useBudget() {
  const { currentUser } = useAuth();
  const { getTransactionsByMonth } = useTransactions();
  const budgets = ref([]);

  // Load budgets from localStorage
  const loadBudgets = () => {
    if (!currentUser.value) return;

    const key = getStorageKey(currentUser.value.id);
    const data = localStorage.getItem(key);
    budgets.value = data ? JSON.parse(data) : [];
  };

  // Save budgets to localStorage
  const saveBudgets = () => {
    if (!currentUser.value) return;

    const key = getStorageKey(currentUser.value.id);
    localStorage.setItem(key, JSON.stringify(budgets.value));
  };

  // Initialize
  loadBudgets();

  // Set or update budget
  const setBudget = (category, month, year, amount) => {
    const existing = budgets.value.find(
      (b) => b.category === category && b.month === month && b.year === year,
    );

    if (existing) {
      existing.amount = parseFloat(amount);
      existing.updatedAt = new Date().toISOString();
    } else {
      budgets.value.push({
        id: Date.now().toString(),
        category,
        month,
        year,
        amount: parseFloat(amount),
        createdAt: new Date().toISOString(),
      });
    }

    saveBudgets();
  };

  // Get budget for specific category and month
  const getBudgetByCategory = (category, month, year) => {
    return budgets.value.find(
      (b) => b.category === category && b.month === month && b.year === year,
    );
  };

  // Calculate total spent for category in month
  const calculateSpent = (category, month, year) => {
    const transactions = getTransactionsByMonth(month, year, "expense");
    return transactions
      .filter((t) => t.category === category)
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
  };

  // Calculate remaining budget
  const calculateRemaining = (category, month, year) => {
    const budget = getBudgetByCategory(category, month, year);
    if (!budget) return 0;

    const spent = calculateSpent(category, month, year);
    return budget.amount - spent;
  };

  // Check if over budget
  const isOverBudget = (category, month, year) => {
    const remaining = calculateRemaining(category, month, year);
    return remaining < 0;
  };

  // Get spending percentage
  const getSpendingPercentage = (category, month, year) => {
    const budget = getBudgetByCategory(category, month, year);
    if (!budget || budget.amount === 0) return 0;

    const spent = calculateSpent(category, month, year);
    return Math.min((spent / budget.amount) * 100, 100);
  };

  // Delete budget
  const deleteBudget = (id) => {
    budgets.value = budgets.value.filter((b) => b.id !== id);
    saveBudgets();
  };

  // Get all budgets for current month
  const getCurrentMonthBudgets = () => {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();

    return budgets.value.filter((b) => b.month === month && b.year === year);
  };

  return {
    budgets,
    setBudget,
    getBudgetByCategory,
    calculateSpent,
    calculateRemaining,
    isOverBudget,
    getSpendingPercentage,
    deleteBudget,
    getCurrentMonthBudgets,
    loadBudgets,
  };
}
