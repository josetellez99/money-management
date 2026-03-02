import type { Account } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { CurrencyDisplay } from '@/components/shared/CurrencyDisplay';

interface AccountCardProps {
  account: Account;
}

export function AccountCard({ account }: AccountCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="h-1" style={{ backgroundColor: account.color }} />
      <CardContent className="flex items-center gap-3 p-4">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full text-lg"
          style={{ backgroundColor: `${account.color}20` }}
        >
          {account.icon}
        </div>
        <div className="flex-1">
          <p className="font-medium">{account.name}</p>
          <CurrencyDisplay
            amount={account.balance}
            currency={account.currency}
            className="text-sm text-muted-foreground"
          />
        </div>
      </CardContent>
    </Card>
  );
}
