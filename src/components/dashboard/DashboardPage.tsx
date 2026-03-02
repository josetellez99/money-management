import { useTransactions } from '@/hooks/useTransactions';
import { useBudgets } from '@/hooks/useBudgets';
import { getLast7DaysSummary, getCurrentMonth } from '@/lib/calculations';
import { IncomeExpenseSummary } from './IncomeExpenseSummary';
import { BudgetProgressList } from './BudgetProgressList';
import { RecentTransactions } from './RecentTransactions';
import { useAppContext } from '@/context/AppContext';

export function DashboardPage() {
  const { state } = useAppContext();
  const { transactions } = useTransactions();
  const month = getCurrentMonth();
  const { expenseProgress } = useBudgets(month);

  const { income, expense } = getLast7DaysSummary(state.transactions);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Dashboard</h2>
      <IncomeExpenseSummary income={income} expense={expense} />
      <BudgetProgressList progress={expenseProgress} />
      <RecentTransactions transactions={transactions} />
    </div>
  );
}
