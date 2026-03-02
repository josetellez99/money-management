import type { Transaction } from '@/types';
import { ArrowUpCircle, ArrowDownCircle, ArrowLeftRight } from 'lucide-react';
import { CurrencyDisplay } from '@/components/shared/CurrencyDisplay';
import { format } from 'date-fns';
import { useAccounts } from '@/hooks/useAccounts';

interface TransactionItemProps {
  transaction: Transaction;
}

const typeConfig = {
  income: { icon: ArrowUpCircle, color: 'text-green-600', sign: '+' },
  expense: { icon: ArrowDownCircle, color: 'text-red-500', sign: '-' },
  movement: { icon: ArrowLeftRight, color: 'text-blue-500', sign: '' },
};

export function TransactionItem({ transaction: t }: TransactionItemProps) {
  const { getAccount } = useAccounts();
  const config = typeConfig[t.type];
  const Icon = config.icon;
  const account = getAccount(t.accountId);
  const toAccount = t.toAccountId ? getAccount(t.toAccountId) : null;

  return (
    <div className="flex items-center gap-3 py-3">
      <div className={`${config.color}`}>
        <Icon className="h-8 w-8" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{t.description}</p>
        <p className="text-xs text-muted-foreground">
          {t.categoryName || (toAccount ? `${account?.name} → ${toAccount.name}` : account?.name)}
        </p>
      </div>
      <div className="text-right shrink-0">
        <p className={`font-semibold ${config.color}`}>
          {config.sign}
          <CurrencyDisplay amount={t.amount} currency={t.currency} />
        </p>
        <p className="text-xs text-muted-foreground">{format(new Date(t.date), 'dd MMM')}</p>
      </div>
    </div>
  );
}
