# Quick Start Guide - BudgetWise

## First Time Setup

1. **Open the application**:

   ```bash
   cd e:\projects\BudgetWise
   npm run dev
   ```

   Then open http://localhost:5173 in your browser

2. **Register a new account**:
   - Click "Register here" on the login page
   - Enter your name, email, and password
   - Click "Create Account"
   - You'll be automatically logged in

3. **Start adding data**:
   - Add your first income (e.g., Salary $5000)
   - Add your first expense (e.g., Rent $1500)
   - Set a budget for a category
   - View your data in the dashboard

## Daily Usage

### Adding Income

1. Navigate to **Income** page (sidebar)
2. Click **Add Income** button
3. Fill in:
   - Amount: e.g., 5000
   - Category: Select from dropdown (Salary, Freelance, etc.)
   - Date: Today by default
   - Note: Optional description
4. Click **Add Income**

### Adding Expenses

1. Navigate to **Expenses** page
2. Click **Add Expense** button
3. Fill in:
   - Amount: e.g., 150
   - Category: Select (Food, Transport, etc.)
   - Payment Method: Select (Cash, Credit Card, etc.)
   - Date: Today by default
   - Note: Optional
4. Click **Add Expense**

### Setting Budgets

1. Go to **Budgets** page
2. Use the form at the top:
   - Select Category (expense category)
   - Enter Budget Amount (e.g., 500)
   - Select Month (current month by default)
3. Click **Set Budget**
4. Your budget card appears below with progress bar

### Viewing Reports

1. Navigate to **Reports** page
2. View:
   - **Summary Stats**: Total transactions, categories, avg monthly expense, savings rate
   - **Pie Chart**: Expense breakdown by category
   - **Bar Chart**: Last 6 months income vs expenses
   - **Line Chart**: Spending trend over time

### Managing Categories

1. Go to **Categories** page
2. See default categories (cannot delete)
3. Add custom categories:
   - Click **Add** button under Income or Expense section
   - Enter category name
   - Click **Add Category**

## Tips

- 💡 **Dashboard** shows your financial overview at a glance
- 💡 Recent transactions appear on the dashboard
- 💡 Budget progress bars turn **yellow** at 80% and **red** when over budget
- 💡 Click **Edit** (pencil icon) on any transaction to modify it
- 💡 Click **Delete** (trash icon) to remove a transaction (with confirmation)
- 💡 All data is saved automatically to your browser's localStorage
- 💡 Use the **Quick Actions** on dashboard for fast access

## Color Coding

- 🟢 **Green** = Income, Success, Positive
- 🔴 **Red** = Expenses, Danger, Negative
- 🔵 **Blue** = Neutral, Primary actions
- 🟡 **Yellow** = Warnings, Moderate alerts

## Keyboard Shortcuts

- Press **Tab** to navigate through form fields
- Press **Enter** to submit forms
- Press **Esc** to close modals (when implemented)

## Data Management

- Data is stored in your browser's localStorage
- Each user has separate data
- Clearing browser data will delete all financial records
- Export feature not yet implemented (planned)

## Need Help?

- All fields marked with \* are required
- Error messages appear in red below fields
- Currency is automatically formatted as USD
- Dates use your browser's locale format

## What's Next?

After adding some data:

1. Check the **Dashboard** for overview
2. Review **Reports** for insights
3. Set **Budgets** to track spending
4. Manage **Categories** to organize transactions

Enjoy managing your finances with BudgetWise! 💰
