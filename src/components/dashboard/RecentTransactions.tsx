import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TransactionItem } from '@/components/transactions/TransactionItem';
import type { Transaction } from '@/types';

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const navigate = useNavigate();
  const recent = transactions.slice(0, 5);

  if (recent.length === 0) return null;

  return (
    <Card>
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base">Transacciones recientes</CardTitle>
        <Button variant="link" size="sm" className="h-auto p-0" onClick={() => navigate('/transactions')}>
          Ver todas
        </Button>
      </CardHeader>
      <CardContent className="divide-y">
        {recent.map((t) => (
          <TransactionItem key={t.id} transaction={t} />
        ))}
      </CardContent>
    </Card>
  );
}
