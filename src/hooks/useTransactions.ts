import { useMemo } from 'react';
import { useAppContext } from '@/context/AppContext';
import { v4 as uuid } from 'uuid';
import type { Transaction, TransactionType, CurrencyCode } from '@/types';

export function useTransactions(filter?: TransactionType) {
  const { state, dispatch } = useAppContext();

  const transactions = useMemo(() => {
    let txns = [...state.transactions].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    if (filter) {
      txns = txns.filter((t) => t.type === filter);
    }
    return txns;
  }, [state.transactions, filter]);

  const addTransaction = (data: {
    type: TransactionType;
    amount: number;
    currency: CurrencyCode;
    date: string;
    description: string;
    accountId: string;
    categoryId?: string;
    categoryName?: string;
    toAccountId?: string;
  }) => {
    const transaction: Transaction = {
      id: uuid(),
      ...data,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
    return transaction;
  };

  const deleteTransaction = (id: string) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  };

  return { transactions, addTransaction, deleteTransaction };
}
