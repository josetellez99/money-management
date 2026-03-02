import { useAppContext } from '@/context/AppContext';
import { v4 as uuid } from 'uuid';
import type { Account, CurrencyCode } from '@/types';

export function useAccounts() {
  const { state, dispatch } = useAppContext();

  const addAccount = (data: { name: string; currency: CurrencyCode; balance: number; icon: string; color: string }) => {
    const account: Account = {
      id: uuid(),
      ...data,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_ACCOUNT', payload: account });
    return account;
  };

  const deleteAccount = (id: string) => {
    dispatch({ type: 'DELETE_ACCOUNT', payload: id });
  };

  const totalBalance = state.accounts.reduce((sum, a) => {
    // Only sum COP accounts for simplicity
    if (a.currency === 'COP') return sum + a.balance;
    return sum;
  }, 0);

  return {
    accounts: state.accounts,
    addAccount,
    deleteAccount,
    totalBalance,
    getAccount: (id: string) => state.accounts.find((a) => a.id === id),
  };
}
