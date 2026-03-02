import type { Transaction } from '@/types';
import { TransactionItem } from './TransactionItem';

import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface TransactionListProps {
  transactions: Transaction[];
}

export function TransactionList({ transactions }: TransactionListProps) {
  // Group by date
  const grouped = transactions.reduce<Record<string, Transaction[]>>((acc, t) => {
    const key = t.date.slice(0, 10);
    if (!acc[key]) acc[key] = [];
    acc[key].push(t);
    return acc;
  }, {});

  const sortedDates = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  return (
    <div className="space-y-2">
      {sortedDates.map((date) => (
        <div key={date}>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide py-1">
            {format(new Date(date), "EEEE, d 'de' MMMM", { locale: es })}
          </p>
          <div className="divide-y">
            {grouped[date].map((t) => (
              <TransactionItem key={t.id} transaction={t} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
