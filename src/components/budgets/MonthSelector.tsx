import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format, addMonths, subMonths, parse } from 'date-fns';
import { es } from 'date-fns/locale';

interface MonthSelectorProps {
  month: string; // YYYY-MM
  onChange: (month: string) => void;
}

export function MonthSelector({ month, onChange }: MonthSelectorProps) {
  const date = parse(month, 'yyyy-MM', new Date());

  const prev = () => onChange(format(subMonths(date, 1), 'yyyy-MM'));
  const next = () => onChange(format(addMonths(date, 1), 'yyyy-MM'));

  return (
    <div className="flex items-center justify-between">
      <Button variant="ghost" size="icon" onClick={prev}>
        <ChevronLeft className="h-5 w-5" />
      </Button>
      <h2 className="text-lg font-semibold capitalize">
        {format(date, 'MMMM yyyy', { locale: es })}
      </h2>
      <Button variant="ghost" size="icon" onClick={next}>
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
}
