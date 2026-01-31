# BudgetWise - Personal Finance Management

A complete personal finance management web application built with Vue 3, Tailwind CSS, and Chart.js. Track your income, expenses, budgets, and visualize your financial data with beautiful analytics.

![BudgetWise](https://img.shields.io/badge/Vue.js-3.x-4FC08D?logo=vue.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?logo=tailwind-css&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4.x-F5788D?logo=chart.js&logoColor=white)

## ✨ Features

### Core Features

- **🔐 Authentication**: Frontend-only authentication with localStorage
  - User registration and login
  - Protected routes with navigation guards
  - Session management

- **📊 Dashboard**: Comprehensive financial overview
  - Total income, expenses, and balance
  - Monthly summaries
  - Recent transactions
  - Quick action buttons

- **💰 Income Management**:
  - Add, edit, and delete income entries
  - Categorize income sources
  - Track income by date
  - Add notes to transactions

- **💸 Expense Management**:
  - Add, edit, and delete expense entries
  - Categorize expenses
  - Multiple payment methods
  - Date tracking and notes

- **🏷️ Category Management**:
  - Create custom income/expense categories
  - Default categories included
  - Delete custom categories
  - Separate categories by type

### Intermediate Features

- **💳 Budget Planning**:
  - Set monthly budgets per category
  - Visual progress bars
  - Over-budget warnings
  - Spending calculations

- **📈 Reports & Analytics**:
  - **Pie Chart**: Expense breakdown by category
  - **Bar Chart**: Monthly income vs expenses (last 6 months)
  - **Line Chart**: Spending trend over time
  - Summary statistics (savings rate, avg. monthly expense)

## 🎨 Design

The application features a **Skeuominimalism** design style:

- Dark mode base with muted backgrounds
- Soft inner and outer shadows for depth
- Smooth rounded corners
- Vibrant accent colors (blue, green, red, yellow)
- Clean typography with Inter font
- Responsive layout with collapsible sidebar

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd BudgetWise
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized files will be in the `dist` directory.

## 📁 Project Structure

```
BudgetWise/
├── src/
│   ├── assets/
│   │   └── main.css                    # Tailwind and custom styles
│   ├── components/
│   │   ├── base/                       # Reusable base components
│   │   │   ├── BaseButton.vue
│   │   │   ├── BaseCard.vue
│   │   │   ├── BaseInput.vue
│   │   │   ├── BaseModal.vue
│   │   │   └── BaseSelect.vue
│   │   ├── budget/                     # Budget components
│   │   │   └── BudgetCard.vue
│   │   ├── charts/                     # Chart components
│   │   │   ├── ExpensesPieChart.vue
│   │   │   ├── IncomeVsExpenseChart.vue
│   │   │   └── SpendingTrendChart.vue
│   │   ├── dashboard/                  # Dashboard components
│   │   │   ├── RecentTransactions.vue
│   │   │   └── StatCard.vue
│   │   ├── layout/                     # Layout components
│   │   │   └── Navbar.vue
│   │   └── transactions/               # Transaction components
│   │       ├── TransactionForm.vue
│   │       └── TransactionList.vue
│   ├── composables/                    # Business logic
│   │   ├── useAuth.js                  # Authentication logic
│   │   ├── useBudget.js                # Budget management
│   │   ├── useCategories.js            # Category management
│   │   └── useTransactions.js          # Transaction management
│   ├── layouts/                        # Page layouts
│   │   ├── AuthLayout.vue
│   │   └── MainLayout.vue
│   ├── router/                         # Vue Router config
│   │   └── index.js
│   ├── views/                          # Page views
│   │   ├── BudgetsView.vue
│   │   ├── CategoriesView.vue
│   │   ├── DashboardView.vue
│   │   ├── ExpensesView.vue
│   │   ├── IncomeView.vue
│   │   ├── LoginView.vue
│   │   ├── RegisterView.vue
│   │   └── ReportsView.vue
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🛠️ Technologies

- **Vue 3**: Progressive JavaScript framework with Composition API
- **Vite**: Next-generation frontend build tool
- **Vue Router**: Official router for Vue.js
- **Tailwind CSS**: Utility-first CSS framework
- **Chart.js**: Simple yet flexible JavaScript charting
- **vue-chartjs**: Vue.js wrapper for Chart.js
- **Heroicons**: Beautiful hand-crafted SVG icons

## 💾 Data Storage

All data is stored in the browser's `localStorage`:

- **Users**: `budgetwise_users`
- **Current Session**: `budgetwise_current_user`
- **Transactions**: `budgetwise_transactions_{userId}`
- **Categories**: `budgetwise_categories_{userId}`
- **Budgets**: `budgetwise_budgets_{userId}`

Data is user-specific, so each user has their own isolated data.

## ⚠️ Important Notes

- This is a **frontend-only** application for demonstration purposes
- User passwords are **NOT encrypted** - do not use in production
- Data is stored in localStorage - clearing browser data will delete all information
- No backend or database - all data persists locally

## 📱 Responsive Design

The application is fully responsive:

- **Mobile**: Collapsible sidebar, stacked layouts
- **Tablet**: Optimized grid layouts
- **Desktop**: Full sidebar navigation, multi-column grids

## 🎯 Usage

1. **Register**: Create a new account with name, email, and password
2. **Login**: Sign in with your credentials
3. **Add Income**: Navigate to Income page and add income entries
4. **Add Expenses**: Navigate to Expenses page and add expense entries
5. **Set Budgets**: Go to Budgets page to set monthly spending limits
6. **View Reports**: Check Reports page for visual analytics
7. **Manage Categories**: Add custom categories in Categories page

## 🤝 Contributing

This is a complete, production-ready application for personal use. Feel free to fork and customize!

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🌟 Acknowledgments

- Design inspiration from modern finance apps
- Color palette optimized for dark mode readability
- Icons by Heroicons (Tailwind Labs)
