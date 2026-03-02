import { useMemo } from 'react';
import { useAppContext } from '@/context/AppContext';
import { v4 as uuid } from 'uuid';
import type { Budget, BudgetType, BudgetCategory } from '@/types';
import { getBudgetProgress } from '@/lib/calculations';

export function useBudgets(month: string) {
  const { state, dispatch } = useAppContext();

  const budgetsForMonth = useMemo(
    () => state.budgets.filter((b) => b.month === month),
    [state.budgets, month]
  );

  const incomeBudget = budgetsForMonth.find((b) => b.type === 'income');
  const expenseBudget = budgetsForMonth.find((b) => b.type === 'expense');

  const incomeProgress = useMemo(
    () => (incomeBudget ? getBudgetProgress(incomeBudget, state.transactions) : []),
    [incomeBudget, state.transactions]
  );

  const expenseProgress = useMemo(
    () => (expenseBudget ? getBudgetProgress(expenseBudget, state.transactions) : []),
    [expenseBudget, state.transactions]
  );

  const addBudget = (data: { month: string; type: BudgetType; categories: Omit<BudgetCategory, 'id'>[] }) => {
    const budget: Budget = {
      id: uuid(),
      month: data.month,
      type: data.type,
      categories: data.categories.map((c) => ({ ...c, id: uuid() })),
    };
    dispatch({ type: 'ADD_BUDGET', payload: budget });
    return budget;
  };

  const updateBudget = (budget: Budget) => {
    dispatch({ type: 'UPDATE_BUDGET', payload: budget });
  };

  const deleteBudget = (id: string) => {
    dispatch({ type: 'DELETE_BUDGET', payload: id });
  };

  return {
    incomeBudget,
    expenseBudget,
    incomeProgress,
    expenseProgress,
    addBudget,
    updateBudget,
    deleteBudget,
  };
}
