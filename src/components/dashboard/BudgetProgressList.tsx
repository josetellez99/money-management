import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BudgetCategoryRow } from '@/components/budgets/BudgetCategoryRow';
import type { BudgetCategory } from '@/types';

interface BudgetProgressListProps {
  progress: { category: BudgetCategory; actual: number; percentage: number }[];
}

export function BudgetProgressList({ progress }: BudgetProgressListProps) {
  if (progress.length === 0) return null;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Presupuesto del mes</CardTitle>
      </CardHeader>
      <CardContent className="divide-y">
        {progress.map(({ category, actual, percentage }) => (
          <BudgetCategoryRow
            key={category.id}
            category={category}
            actual={actual}
            percentage={percentage}
          />
        ))}
      </CardContent>
    </Card>
  );
}
