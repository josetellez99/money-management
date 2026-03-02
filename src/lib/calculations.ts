import type { Transaction, Budget, BudgetCategory } from '@/types';
import { format, isWithinInterval, startOfDay, endOfDay, subDays } from 'date-fns';

export function getTransactionsForMonth(transactions: Transaction[], month: string): Transaction[] {
  return transactions.filter((t) => t.date.startsWith(month));
}

export function getCategoryActual(
  transactions: Transaction[],
  month: string,
  categoryName: string,
  type: 'income' | 'expense'
): number {
  return getTransactionsForMonth(transactions, month)
    .filter((t) => t.type === type && t.categoryName === categoryName)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getBudgetProgress(
  budget: Budget,
  transactions: Transaction[]
): { category: BudgetCategory; actual: number; percentage: number }[] {
  return budget.categories.map((cat) => {
    const actual = getCategoryActual(transactions, budget.month, cat.name, budget.type);
    const percentage = cat.projectedAmount > 0 ? (actual / cat.projectedAmount) * 100 : 0;
    return { category: cat, actual, percentage };
  });
}

export function getLast7DaysSummary(transactions: Transaction[]) {
  const now = new Date();
  const start = startOfDay(subDays(now, 6));
  const end = endOfDay(now);

  const filtered = transactions.filter((t) => {
    const d = new Date(t.date);
    return isWithinInterval(d, { start, end }) && t.type !== 'movement';
  });

  const income = filtered
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const expense = filtered
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return { income, expense };
}

export function getCurrentMonth(): string {
  return format(new Date(), 'yyyy-MM');
}
