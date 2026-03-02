import { v4 as uuid } from 'uuid';
import type { Account, Budget, Transaction, AppState } from '@/types';

export function generateMockData(): AppState {
  const accounts: Account[] = [
    { id: uuid(), name: 'Efectivo', currency: 'COP', balance: 520000, icon: '💵', color: '#10B981', createdAt: '2025-12-01T00:00:00Z' },
    { id: uuid(), name: 'Banco Colombia', currency: 'COP', balance: 3200000, icon: '🏦', color: '#3B82F6', createdAt: '2025-12-01T00:00:00Z' },
    { id: uuid(), name: 'Ahorros', currency: 'COP', balance: 5000000, icon: '🐷', color: '#8B5CF6', createdAt: '2025-12-01T00:00:00Z' },
    { id: uuid(), name: 'Nequi', currency: 'COP', balance: 850000, icon: '📱', color: '#EC4899', createdAt: '2025-12-01T00:00:00Z' },
  ];

  const [efectivo, banco, ahorros, nequi] = accounts;

  const budgets: Budget[] = [];
  const months = ['2026-01', '2026-02', '2026-03'];

  for (const month of months) {
    budgets.push({
      id: uuid(),
      month,
      type: 'income',
      categories: [
        { id: uuid(), name: 'Salario', projectedAmount: 4500000, type: 'income' },
        { id: uuid(), name: 'Freelance', projectedAmount: 800000, type: 'income' },
        { id: uuid(), name: 'Otros', projectedAmount: 200000, type: 'income' },
      ],
    });
    budgets.push({
      id: uuid(),
      month,
      type: 'expense',
      categories: [
        { id: uuid(), name: 'Arriendo', projectedAmount: 1500000, type: 'expense' },
        { id: uuid(), name: 'Alimentacion', projectedAmount: 800000, type: 'expense' },
        { id: uuid(), name: 'Servicios', projectedAmount: 350000, type: 'expense' },
        { id: uuid(), name: 'Salud', projectedAmount: 200000, type: 'expense' },
        { id: uuid(), name: 'Educacion', projectedAmount: 150000, type: 'expense' },
        { id: uuid(), name: 'Otros', projectedAmount: 300000, type: 'expense' },
      ],
    });
  }

  const transactions: Transaction[] = [];

  function tx(overrides: Partial<Transaction> & Pick<Transaction, 'type' | 'amount' | 'date' | 'description' | 'accountId'>): Transaction {
    return {
      id: uuid(),
      currency: 'COP',
      categoryId: undefined,
      categoryName: undefined,
      toAccountId: undefined,
      createdAt: overrides.date,
      ...overrides,
    };
  }

  // January 2026
  transactions.push(
    tx({ type: 'income', amount: 4500000, date: '2026-01-02', description: 'Salario enero', accountId: banco.id, categoryName: 'Salario' }),
    tx({ type: 'income', amount: 650000, date: '2026-01-10', description: 'Proyecto web freelance', accountId: nequi.id, categoryName: 'Freelance', currency: 'COP' }),
    tx({ type: 'expense', amount: 1500000, date: '2026-01-03', description: 'Arriendo enero', accountId: banco.id, categoryName: 'Arriendo' }),
    tx({ type: 'expense', amount: 85000, date: '2026-01-05', description: 'Mercado semanal', accountId: efectivo.id, categoryName: 'Alimentacion' }),
    tx({ type: 'expense', amount: 120000, date: '2026-01-12', description: 'Mercado grande', accountId: banco.id, categoryName: 'Alimentacion' }),
    tx({ type: 'expense', amount: 45000, date: '2026-01-15', description: 'Restaurante', accountId: nequi.id, categoryName: 'Alimentacion' }),
    tx({ type: 'expense', amount: 180000, date: '2026-01-08', description: 'Servicios publicos', accountId: banco.id, categoryName: 'Servicios' }),
    tx({ type: 'expense', amount: 95000, date: '2026-01-09', description: 'Internet y celular', accountId: banco.id, categoryName: 'Servicios' }),
    tx({ type: 'expense', amount: 80000, date: '2026-01-20', description: 'Consulta medica', accountId: nequi.id, categoryName: 'Salud' }),
    tx({ type: 'expense', amount: 150000, date: '2026-01-18', description: 'Curso online', accountId: banco.id, categoryName: 'Educacion' }),
    tx({ type: 'movement', amount: 500000, date: '2026-01-04', description: 'Retiro cajero', accountId: banco.id, toAccountId: efectivo.id }),
    tx({ type: 'movement', amount: 1000000, date: '2026-01-06', description: 'Ahorro mensual', accountId: banco.id, toAccountId: ahorros.id }),
  );

  // February 2026
  transactions.push(
    tx({ type: 'income', amount: 4500000, date: '2026-02-02', description: 'Salario febrero', accountId: banco.id, categoryName: 'Salario' }),
    tx({ type: 'income', amount: 750000, date: '2026-02-15', description: 'Freelance diseño', accountId: nequi.id, categoryName: 'Freelance' }),
    tx({ type: 'income', amount: 100000, date: '2026-02-20', description: 'Venta artículos usados', accountId: efectivo.id, categoryName: 'Otros' }),
    tx({ type: 'expense', amount: 1500000, date: '2026-02-03', description: 'Arriendo febrero', accountId: banco.id, categoryName: 'Arriendo' }),
    tx({ type: 'expense', amount: 110000, date: '2026-02-07', description: 'Mercado semanal', accountId: banco.id, categoryName: 'Alimentacion' }),
    tx({ type: 'expense', amount: 95000, date: '2026-02-14', description: 'Mercado semanal 2', accountId: efectivo.id, categoryName: 'Alimentacion' }),
    tx({ type: 'expense', amount: 65000, date: '2026-02-18', description: 'Cena San Valentín', accountId: nequi.id, categoryName: 'Alimentacion' }),
    tx({ type: 'expense', amount: 30000, date: '2026-02-22', description: 'Almuerzo trabajo', accountId: nequi.id, categoryName: 'Alimentacion' }),
    tx({ type: 'expense', amount: 190000, date: '2026-02-08', description: 'Servicios publicos', accountId: banco.id, categoryName: 'Servicios' }),
    tx({ type: 'expense', amount: 95000, date: '2026-02-09', description: 'Internet y celular', accountId: banco.id, categoryName: 'Servicios' }),
    tx({ type: 'expense', amount: 120000, date: '2026-02-12', description: 'Medicamentos', accountId: nequi.id, categoryName: 'Salud' }),
    tx({ type: 'expense', amount: 250000, date: '2026-02-25', description: 'Ropa y varios', accountId: banco.id, categoryName: 'Otros' }),
    tx({ type: 'movement', amount: 300000, date: '2026-02-05', description: 'Retiro cajero', accountId: banco.id, toAccountId: efectivo.id }),
    tx({ type: 'movement', amount: 1000000, date: '2026-02-06', description: 'Ahorro mensual', accountId: banco.id, toAccountId: ahorros.id }),
  );

  // March 2026
  transactions.push(
    tx({ type: 'income', amount: 4500000, date: '2026-03-02', description: 'Salario marzo', accountId: banco.id, categoryName: 'Salario' }),
    tx({ type: 'expense', amount: 1500000, date: '2026-03-01', description: 'Arriendo marzo', accountId: banco.id, categoryName: 'Arriendo' }),
    tx({ type: 'expense', amount: 75000, date: '2026-03-01', description: 'Mercado inicio mes', accountId: efectivo.id, categoryName: 'Alimentacion' }),
    tx({ type: 'expense', amount: 42000, date: '2026-03-02', description: 'Almuerzo', accountId: nequi.id, categoryName: 'Alimentacion' }),
    tx({ type: 'movement', amount: 200000, date: '2026-03-01', description: 'Transferencia Nequi', accountId: banco.id, toAccountId: nequi.id }),
  );

  return { accounts, budgets, transactions, initialized: true };
}
