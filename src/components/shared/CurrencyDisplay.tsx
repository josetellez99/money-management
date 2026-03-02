import type { CurrencyCode } from '@/types';
import { formatCurrency } from '@/lib/currency';

interface CurrencyDisplayProps {
  amount: number;
  currency: CurrencyCode;
  className?: string;
}

export function CurrencyDisplay({ amount, currency, className }: CurrencyDisplayProps) {
  return <span className={className}>{formatCurrency(amount, currency)}</span>;
}
