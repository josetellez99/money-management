import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBudgets } from '@/hooks/useBudgets';
import { getCurrentMonth } from '@/lib/calculations';
import { MonthSelector } from './MonthSelector';
import { BudgetOverview } from './BudgetOverview';
import { CreateBudgetSheet } from './CreateBudgetSheet';
import { EmptyState } from '@/components/shared/EmptyState';
import type { BudgetType } from '@/types';

export function BudgetsPage() {
  const [month, setMonth] = useState(getCurrentMonth());
  const [sheetOpen, setSheetOpen] = useState(false);
  const { incomeBudget, expenseBudget, incomeProgress, expenseProgress, addBudget } = useBudgets(month);

  const existingTypes: BudgetType[] = [];
  if (incomeBudget) existingTypes.push('income');
  if (expenseBudget) existingTypes.push('expense');

  const hasBudgets = incomeBudget || expenseBudget;

  return (
    <div className="space-y-4">
      <MonthSelector month={month} onChange={setMonth} />

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Presupuestos</h2>
        {existingTypes.length < 2 && (
          <Button size="sm" onClick={() => setSheetOpen(true)}>
            <Plus className="mr-1 h-4 w-4" />
            Nuevo
          </Button>
        )}
      </div>

      {!hasBudgets ? (
        <EmptyState
          icon="📊"
          title="Sin presupuestos"
          description="Crea un presupuesto para este mes"
        />
      ) : (
        <div className="space-y-4">
          {incomeProgress.length > 0 && (
            <BudgetOverview title="Ingresos" progress={incomeProgress} />
          )}
          {expenseProgress.length > 0 && (
            <BudgetOverview title="Gastos" progress={expenseProgress} />
          )}
        </div>
      )}

      <CreateBudgetSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        month={month}
        existingTypes={existingTypes}
        onSubmit={addBudget}
      />
    </div>
  );
}
