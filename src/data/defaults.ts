import type { Currency, CurrencyCode, BudgetCategory } from '@/types';

export const CURRENCIES: Record<CurrencyCode, Currency> = {
  COP: { code: 'COP', name: 'Peso Colombiano', flag: '🇨🇴', locale: 'es-CO' },
  USD: { code: 'USD', name: 'US Dollar', flag: '🇺🇸', locale: 'en-US' },
  EUR: { code: 'EUR', name: 'Euro', flag: '🇪🇺', locale: 'de-DE' },
  MXN: { code: 'MXN', name: 'Peso Mexicano', flag: '🇲🇽', locale: 'es-MX' },
};

export const CURRENCY_LIST = Object.values(CURRENCIES);

export const DEFAULT_EXPENSE_CATEGORIES: Omit<BudgetCategory, 'id'>[] = [
  { name: 'Arriendo', projectedAmount: 0, type: 'expense' },
  { name: 'Alimentacion', projectedAmount: 0, type: 'expense' },
  { name: 'Servicios', projectedAmount: 0, type: 'expense' },
  { name: 'Salud', projectedAmount: 0, type: 'expense' },
  { name: 'Educacion', projectedAmount: 0, type: 'expense' },
  { name: 'Otros', projectedAmount: 0, type: 'expense' },
];

export const DEFAULT_INCOME_CATEGORIES: Omit<BudgetCategory, 'id'>[] = [
  { name: 'Salario', projectedAmount: 0, type: 'income' },
  { name: 'Freelance', projectedAmount: 0, type: 'income' },
  { name: 'Otros', projectedAmount: 0, type: 'income' },
];

export const ACCOUNT_ICONS = ['💰', '🏦', '💳', '📱', '🐷', '💵', '🏧', '👛'];
export const ACCOUNT_COLORS = [
  '#3B82F6', '#10B981', '#F59E0B', '#EF4444',
  '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16',
];
