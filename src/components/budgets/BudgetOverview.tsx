import type { BudgetCategory } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BudgetCategoryRow } from './BudgetCategoryRow';

interface BudgetOverviewProps {
  title: string;
  progress: { category: BudgetCategory; actual: number; percentage: number }[];
}

export function BudgetOverview({ title, progress }: BudgetOverviewProps) {
  if (progress.length === 0) return null;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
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
