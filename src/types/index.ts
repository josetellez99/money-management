export type CurrencyCode = 'COP' | 'USD' | 'EUR' | 'MXN';

export interface Currency {
  code: CurrencyCode;
  name: string;
  flag: string;
  locale: string;
}

export interface Account {
  id: string;
  name: string;
  currency: CurrencyCode;
  balance: number;
  icon: string;
  color: string;
  createdAt: string;
}

export type BudgetType = 'income' | 'expense';

export interface BudgetCategory {
  id: string;
  name: string;
  projectedAmount: number;
  type: BudgetType;
}

export interface Budget {
  id: string;
  month: string; // YYYY-MM
  type: BudgetType;
  categories: BudgetCategory[];
}

export type TransactionType = 'income' | 'expense' | 'movement';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  currency: CurrencyCode;
  date: string; // ISO date string
  description: string;
  accountId: string;
  categoryId?: string;
  categoryName?: string;
  toAccountId?: string;
  createdAt: string;
}

export interface AppState {
  accounts: Account[];
  budgets: Budget[];
  transactions: Transaction[];
  initialized: boolean;
}

export type AppAction =
  | { type: 'INIT_DATA'; payload: AppState }
  | { type: 'ADD_ACCOUNT'; payload: Account }
  | { type: 'UPDATE_ACCOUNT'; payload: Account }
  | { type: 'DELETE_ACCOUNT'; payload: string }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'ADD_BUDGET'; payload: Budget }
  | { type: 'UPDATE_BUDGET'; payload: Budget }
  | { type: 'DELETE_BUDGET'; payload: string };
