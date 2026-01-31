import { ref, computed } from "vue";
import { useAuth } from "./useAuth";

const getStorageKey = (userId) => `budgetwise_transactions_${userId}`;

export function useTransactions() {
  const { currentUser } = useAuth();
  const transactions = ref([]);

  // Load transactions from localStorage
  const loadTransactions = () => {
    if (!currentUser.value) return;

    const key = getStorageKey(currentUser.value.id);
    const data = localStorage.getItem(key);
    transactions.value = data ? JSON.parse(data) : [];
  };

  // Save transactions to localStorage
  const saveTransactions = () => {
    if (!currentUser.value) return;

    const key = getStorageKey(currentUser.value.id);
    localStorage.setItem(key, JSON.stringify(transactions.value));
  };

  // Initialize
  loadTransactions();

  // Add new transaction
  const addTransaction = (transaction) => {
    const newTransaction = {
      id: Date.now().toString(),
      ...transaction,
      createdAt: new Date().toISOString(),
    };
    transactions.value.push(newTransaction);
    saveTransactions();
    return newTransaction;
  };

  // Update transaction
  const updateTransaction = (id, updates) => {
    const index = transactions.value.findIndex((t) => t.id === id);
    if (index !== -1) {
      transactions.value[index] = {
        ...transactions.value[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      saveTransactions();
    }
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    transactions.value = transactions.value.filter((t) => t.id !== id);
    saveTransactions();
  };

  // Get transactions by type
  const getTransactionsByType = (type) => {
    return transactions.value.filter((t) => t.type === type);
  };

  // Get recent transactions
  const getRecentTransactions = (limit = 5) => {
    return [...transactions.value]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, limit);
  };

  // Computed properties
  const totalIncome = computed(() => {
    return transactions.value
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
  });

  const totalExpense = computed(() => {
    return transactions.value
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
  });

  const balance = computed(() => {
    return totalIncome.value - totalExpense.value;
  });

  // Monthly calculations
  const getCurrentMonth = () => {
    const now = new Date();
    return {
      month: now.getMonth(),
      year: now.getFullYear(),
    };
  };

  const monthlyIncome = computed(() => {
    const { month, year } = getCurrentMonth();
    return transactions.value
      .filter((t) => {
        const date = new Date(t.date);
        return (
          t.type === "income" &&
          date.getMonth() === month &&
          date.getFullYear() === year
        );
      })
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
  });

  const monthlyExpense = computed(() => {
    const { month, year } = getCurrentMonth();
    return transactions.value
      .filter((t) => {
        const date = new Date(t.date);
        return (
          t.type === "expense" &&
          date.getMonth() === month &&
          date.getFullYear() === year
        );
      })
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
  });

  // Get transactions by month and year
  const getTransactionsByMonth = (month, year, type = null) => {
    return transactions.value.filter((t) => {
      const date = new Date(t.date);
      const matchesDate =
        date.getMonth() === month && date.getFullYear() === year;
      return type ? matchesDate && t.type === type : matchesDate;
    });
  };

  return {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getTransactionsByType,
    getRecentTransactions,
    getTransactionsByMonth,
    totalIncome,
    totalExpense,
    balance,
    monthlyIncome,
    monthlyExpense,
    loadTransactions,
  };
}
