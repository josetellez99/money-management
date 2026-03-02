import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { AppState, AppAction } from '@/types';
import { loadState, saveState } from '@/lib/storage';
import { generateMockData } from '@/data/mock';

const initialState: AppState = {
  accounts: [],
  budgets: [],
  transactions: [],
  initialized: false,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'INIT_DATA':
      return { ...action.payload };

    case 'ADD_ACCOUNT':
      return { ...state, accounts: [...state.accounts, action.payload] };

    case 'UPDATE_ACCOUNT':
      return {
        ...state,
        accounts: state.accounts.map((a) => (a.id === action.payload.id ? action.payload : a)),
      };

    case 'DELETE_ACCOUNT':
      return {
        ...state,
        accounts: state.accounts.filter((a) => a.id !== action.payload),
      };

    case 'ADD_TRANSACTION': {
      const t = action.payload;
      let accounts = [...state.accounts];

      // Update account balances
      accounts = accounts.map((a) => {
        if (a.id === t.accountId) {
          if (t.type === 'income') return { ...a, balance: a.balance + t.amount };
          if (t.type === 'expense') return { ...a, balance: a.balance - t.amount };
          if (t.type === 'movement') return { ...a, balance: a.balance - t.amount };
        }
        if (t.toAccountId && a.id === t.toAccountId && t.type === 'movement') {
          return { ...a, balance: a.balance + t.amount };
        }
        return a;
      });

      return {
        ...state,
        transactions: [...state.transactions, t],
        accounts,
      };
    }

    case 'DELETE_TRANSACTION': {
      const t = state.transactions.find((tx) => tx.id === action.payload);
      if (!t) return state;

      let accounts = [...state.accounts];
      accounts = accounts.map((a) => {
        if (a.id === t.accountId) {
          if (t.type === 'income') return { ...a, balance: a.balance - t.amount };
          if (t.type === 'expense') return { ...a, balance: a.balance + t.amount };
          if (t.type === 'movement') return { ...a, balance: a.balance + t.amount };
        }
        if (t.toAccountId && a.id === t.toAccountId && t.type === 'movement') {
          return { ...a, balance: a.balance - t.amount };
        }
        return a;
      });

      return {
        ...state,
        transactions: state.transactions.filter((tx) => tx.id !== action.payload),
        accounts,
      };
    }

    case 'ADD_BUDGET':
      return { ...state, budgets: [...state.budgets, action.payload] };

    case 'UPDATE_BUDGET':
      return {
        ...state,
        budgets: state.budgets.map((b) => (b.id === action.payload.id ? action.payload : b)),
      };

    case 'DELETE_BUDGET':
      return {
        ...state,
        budgets: state.budgets.filter((b) => b.id !== action.payload),
      };

    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Initialize data
  useEffect(() => {
    const saved = loadState();
    if (saved && saved.initialized) {
      dispatch({ type: 'INIT_DATA', payload: saved });
    } else {
      const mock = generateMockData();
      dispatch({ type: 'INIT_DATA', payload: mock });
    }
  }, []);

  // Persist on every change
  useEffect(() => {
    if (state.initialized) {
      saveState(state);
    }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
