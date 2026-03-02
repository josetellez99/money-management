import { Card, CardContent } from '@/components/ui/card';
import { ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { formatCurrency } from '@/lib/currency';

interface IncomeExpenseSummaryProps {
  income: number;
  expense: number;
}

export function IncomeExpenseSummary({ income, expense }: IncomeExpenseSummaryProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-sm text-muted-foreground mb-3">Últimos 7 días</p>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <ArrowUpCircle className="h-8 w-8 text-green-600" />
            <div>
              <p className="text-xs text-muted-foreground">Ingresos</p>
              <p className="font-bold text-green-600">{formatCurrency(income, 'COP')}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ArrowDownCircle className="h-8 w-8 text-red-500" />
            <div>
              <p className="text-xs text-muted-foreground">Gastos</p>
              <p className="font-bold text-red-500">{formatCurrency(expense, 'COP')}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
