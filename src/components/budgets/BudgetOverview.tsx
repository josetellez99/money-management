import { Pencil, Trash2 } from 'lucide-react';
import type { Budget, BudgetCategory } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BudgetCategoryRow } from './BudgetCategoryRow';

interface BudgetOverviewProps {
  title: string;
  budget: Budget;
  progress: { category: BudgetCategory; actual: number; percentage: number }[];
  onEdit: (budget: Budget) => void;
  onDelete: (budgetId: string) => void;
}

export function BudgetOverview({ title, budget, progress, onEdit, onDelete }: BudgetOverviewProps) {
  if (progress.length === 0) return null;

  return (
    <Card>
      <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base">{title}</CardTitle>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(budget)}>
            <Pencil className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onDelete(budget.id)}>
            <Trash2 className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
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
