import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { TransactionForm } from './TransactionForm';
import type { CurrencyCode, TransactionType } from '@/types';

interface CreateTransactionSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: {
    type: TransactionType;
    amount: number;
    currency: CurrencyCode;
    date: string;
    description: string;
    accountId: string;
    categoryName?: string;
    toAccountId?: string;
  }) => void;
}

export function CreateTransactionSheet({ open, onOpenChange, onSubmit }: CreateTransactionSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="mx-auto max-w-[430px] rounded-t-2xl max-h-[90vh] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Nueva transacción</SheetTitle>
        </SheetHeader>
        <div className="mt-4 pb-4">
          <TransactionForm
            onSubmit={(data) => {
              onSubmit(data);
              onOpenChange(false);
            }}
            onCancel={() => onOpenChange(false)}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
