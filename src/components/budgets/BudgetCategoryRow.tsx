import type { BudgetCategory } from '@/types';
import { formatCurrency } from '@/lib/currency';

interface BudgetCategoryRowProps {
  category: BudgetCategory;
  actual: number;
  percentage: number;
}

function getProgressColor(percentage: number): string {
  if (percentage > 100) return 'bg-red-500';
  if (percentage >= 75) return 'bg-yellow-500';
  return 'bg-green-500';
}

export function BudgetCategoryRow({ category, actual, percentage }: BudgetCategoryRowProps) {
  const colorClass = getProgressColor(percentage);

  return (
    <div className="space-y-1.5 py-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{category.name}</span>
        <span className="text-muted-foreground">
          {formatCurrency(actual, 'COP')} / {formatCurrency(category.projectedAmount, 'COP')}
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-secondary">
        <div
          className={`h-full rounded-full transition-all ${colorClass}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
      <p className="text-xs text-right text-muted-foreground">{Math.round(percentage)}%</p>
    </div>
  );
}
