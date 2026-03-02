import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { BudgetForm } from './BudgetForm';
import type { Budget, BudgetType, BudgetCategory } from '@/types';

interface CreateBudgetSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  month: string;
  existingTypes: BudgetType[];
  onSubmit: (data: { month: string; type: BudgetType; categories: Omit<BudgetCategory, 'id'>[] }) => void;
  editingBudget?: Budget;
}

export function CreateBudgetSheet({ open, onOpenChange, month, existingTypes, onSubmit, editingBudget }: CreateBudgetSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="mx-auto max-w-[430px] rounded-t-2xl max-h-[90vh] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{editingBudget ? 'Editar presupuesto' : 'Nuevo presupuesto'}</SheetTitle>
        </SheetHeader>
        <div className="mt-4 pb-4">
          <BudgetForm
            key={editingBudget?.id ?? 'new'}
            month={month}
            existingTypes={existingTypes}
            editingBudget={editingBudget}
            onSubmit={(data) => {
              onSubmit(data);
              onOpenChange(false);
            }}
            onCancel={() => onOpenChange(false)}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
