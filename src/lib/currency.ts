import type { CurrencyCode } from '@/types';
import { CURRENCIES } from '@/data/defaults';

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const { locale } = CURRENCIES[currency];
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: currency === 'COP' ? 0 : 2,
    maximumFractionDigits: currency === 'COP' ? 0 : 2,
  }).format(amount);
}
