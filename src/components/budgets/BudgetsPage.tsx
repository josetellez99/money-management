import { useState } from 'react';
import { v4 as uuid } from 'uuid';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBudgets } from '@/hooks/useBudgets';
import { getCurrentMonth } from '@/lib/calculations';
import { MonthSelector } from './MonthSelector';
import { BudgetOverview } from './BudgetOverview';
import { CreateBudgetSheet } from './CreateBudgetSheet';
import { EmptyState } from '@/components/shared/EmptyState';
import type { Budget, BudgetType, BudgetCategory } from '@/types';

export function BudgetsPage() {
  const [month, setMonth] = useState(getCurrentMonth());
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | undefined>();
  const { incomeBudget, expenseBudget, incomeProgress, expenseProgress, addBudget, updateBudget, deleteBudget } = useBudgets(month);

  const existingTypes: BudgetType[] = [];
  if (incomeBudget) existingTypes.push('income');
  if (expenseBudget) existingTypes.push('expense');

  const hasBudgets = incomeBudget || expenseBudget;

  const openCreate = () => {
    setEditingBudget(undefined);
    setSheetOpen(true);
  };

  const openEdit = (budget: Budget) => {
    setEditingBudget(budget);
    setSheetOpen(true);
  };

  const handleSubmit = (data: { month: string; type: BudgetType; categories: Omit<BudgetCategory, 'id'>[] }) => {
    if (editingBudget) {
      updateBudget({
        ...editingBudget,
        categories: data.categories.map((c) => ({ ...c, id: uuid() })),
      });
    } else {
      addBudget(data);
    }
  };

  const handleDelete = (budgetId: string) => {
    deleteBudget(budgetId);
  };

  return (
    <div className="space-y-4">
      <MonthSelector month={month} onChange={setMonth} />

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Presupuestos</h2>
        {existingTypes.length < 2 && (
          <Button size="sm" onClick={openCreate}>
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
          {incomeBudget && incomeProgress.length > 0 && (
            <BudgetOverview
              title="Ingresos"
              budget={incomeBudget}
              progress={incomeProgress}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          )}
          {expenseBudget && expenseProgress.length > 0 && (
            <BudgetOverview
              title="Gastos"
              budget={expenseBudget}
              progress={expenseProgress}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      )}

      <CreateBudgetSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        month={month}
        existingTypes={editingBudget ? existingTypes.filter((t) => t !== editingBudget.type) : existingTypes}
        onSubmit={handleSubmit}
        editingBudget={editingBudget}
      />
    </div>
  );
}
