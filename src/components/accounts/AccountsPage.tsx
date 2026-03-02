import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAccounts } from '@/hooks/useAccounts';
import { formatCurrency } from '@/lib/currency';
import { AccountCard } from './AccountCard';
import { CreateAccountSheet } from './CreateAccountSheet';
import { EmptyState } from '@/components/shared/EmptyState';

export function AccountsPage() {
  const { accounts, addAccount, totalBalance } = useAccounts();
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <div className="space-y-4">
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-4 text-center">
          <p className="text-sm opacity-80">Balance total</p>
          <p className="text-2xl font-bold">{formatCurrency(totalBalance, 'COP')}</p>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Mis cuentas</h2>
        <Button size="sm" onClick={() => setSheetOpen(true)}>
          <Plus className="mr-1 h-4 w-4" />
          Nueva
        </Button>
      </div>

      {accounts.length === 0 ? (
        <EmptyState icon="🏦" title="Sin cuentas" description="Crea tu primera cuenta para empezar" />
      ) : (
        <div className="space-y-3">
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </div>
      )}

      <CreateAccountSheet open={sheetOpen} onOpenChange={setSheetOpen} onSubmit={addAccount} />
    </div>
  );
}
