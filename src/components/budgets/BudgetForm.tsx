import { useState } from 'react';
import { v4 as uuid } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DEFAULT_EXPENSE_CATEGORIES, DEFAULT_INCOME_CATEGORIES } from '@/data/defaults';
import type { Budget, BudgetType, BudgetCategory } from '@/types';

interface BudgetFormProps {
  month: string;
  onSubmit: (data: { month: string; type: BudgetType; categories: Omit<BudgetCategory, 'id'>[] }) => void;
  onCancel: () => void;
  existingTypes: BudgetType[];
  /** When provided, the form is in edit mode */
  editingBudget?: Budget;
}

function budgetToRows(budget: Budget) {
  return budget.categories.map((c) => ({
    id: c.id,
    name: c.name,
    amount: c.projectedAmount > 0 ? String(c.projectedAmount) : '',
  }));
}

export function BudgetForm({ month, onSubmit, onCancel, existingTypes, editingBudget }: BudgetFormProps) {
  const isEditing = !!editingBudget;

  const initialType = editingBudget
    ? editingBudget.type
    : !existingTypes.includes('expense')
      ? 'expense'
      : !existingTypes.includes('income')
        ? 'income'
        : 'expense';

  const [type, setType] = useState<BudgetType>(initialType);

  const defaults = type === 'income' ? DEFAULT_INCOME_CATEGORIES : DEFAULT_EXPENSE_CATEGORIES;
  const [rows, setRows] = useState<{ id: string; name: string; amount: string }[]>(
    editingBudget ? budgetToRows(editingBudget) : defaults.map((c) => ({ id: uuid(), name: c.name, amount: '' }))
  );

  const handleTypeChange = (newType: BudgetType) => {
    if (isEditing) return; // don't switch type while editing
    setType(newType);
    const newDefaults = newType === 'income' ? DEFAULT_INCOME_CATEGORIES : DEFAULT_EXPENSE_CATEGORIES;
    setRows(newDefaults.map((c) => ({ id: uuid(), name: c.name, amount: '' })));
  };

  const addRow = () => {
    setRows([...rows, { id: uuid(), name: '', amount: '' }]);
  };

  const removeRow = (id: string) => {
    setRows(rows.filter((r) => r.id !== id));
  };

  const updateRow = (id: string, field: 'name' | 'amount', value: string) => {
    setRows(rows.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const categories = rows
      .filter((r) => r.name.trim())
      .map((r) => ({
        name: r.name.trim(),
        projectedAmount: Number(r.amount) || 0,
        type,
      }));
    if (categories.length === 0) return;
    onSubmit({ month, type, categories });
  };

  const typeDisabled = (t: BudgetType) => isEditing ? t !== editingBudget.type : existingTypes.includes(t);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Tabs value={type} onValueChange={(v) => handleTypeChange(v as BudgetType)}>
        <TabsList className="w-full">
          <TabsTrigger value="expense" className="flex-1" disabled={typeDisabled('expense')}>
            Gastos
          </TabsTrigger>
          <TabsTrigger value="income" className="flex-1" disabled={typeDisabled('income')}>
            Ingresos
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.id} className="flex items-end gap-2">
            <div className="flex-1 space-y-1">
              <Label className="text-xs">Categoría</Label>
              <Input
                value={row.name}
                onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                placeholder="Nombre"
              />
            </div>
            <div className="w-28 space-y-1">
              <Label className="text-xs">Proyectado</Label>
              <Input
                type="number"
                value={row.amount}
                onChange={(e) => updateRow(row.id, 'amount', e.target.value)}
                placeholder="0"
              />
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="shrink-0"
              onClick={() => removeRow(row.id)}
            >
              <Trash2 className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        ))}
      </div>

      <Button type="button" variant="outline" size="sm" onClick={addRow} className="w-full">
        <Plus className="mr-1 h-4 w-4" />
        Agregar categoría
      </Button>

      <div className="flex gap-2 pt-2">
        <Button type="button" variant="outline" className="flex-1" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="flex-1">
          {isEditing ? 'Guardar cambios' : 'Crear presupuesto'}
        </Button>
      </div>
    </form>
  );
}
