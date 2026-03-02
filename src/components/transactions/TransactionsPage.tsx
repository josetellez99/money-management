import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTransactions } from '@/hooks/useTransactions';
import { TransactionList } from './TransactionList';
import { CreateTransactionSheet } from './CreateTransactionSheet';
import { EmptyState } from '@/components/shared/EmptyState';
import type { TransactionType } from '@/types';

export function TransactionsPage() {
  const [filter, setFilter] = useState<TransactionType | 'all'>('all');
  const [sheetOpen, setSheetOpen] = useState(false);
  const { transactions, addTransaction } = useTransactions(
    filter === 'all' ? undefined : filter
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Transacciones</h2>
        <Button size="sm" onClick={() => setSheetOpen(true)}>
          <Plus className="mr-1 h-4 w-4" />
          Nueva
        </Button>
      </div>

      <Tabs value={filter} onValueChange={(v) => setFilter(v as TransactionType | 'all')}>
        <TabsList className="w-full">
          <TabsTrigger value="all" className="flex-1">Todas</TabsTrigger>
          <TabsTrigger value="income" className="flex-1">Ingresos</TabsTrigger>
          <TabsTrigger value="expense" className="flex-1">Gastos</TabsTrigger>
          <TabsTrigger value="movement" className="flex-1">Movim.</TabsTrigger>
        </TabsList>
      </Tabs>

      {transactions.length === 0 ? (
        <EmptyState icon="📝" title="Sin transacciones" description="No hay transacciones con este filtro" />
      ) : (
        <TransactionList transactions={transactions} />
      )}

      <CreateTransactionSheet open={sheetOpen} onOpenChange={setSheetOpen} onSubmit={addTransaction} />

      {/* FAB */}
      <button
        onClick={() => setSheetOpen(true)}
        className="fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 active:scale-95"
        style={{ maxWidth: '430px' }}
      >
        <Plus className="h-6 w-6" />
      </button>
    </div>
  );
}
