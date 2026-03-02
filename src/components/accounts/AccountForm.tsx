import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CurrencySelector } from '@/components/shared/CurrencySelector';
import { ACCOUNT_ICONS, ACCOUNT_COLORS } from '@/data/defaults';
import type { CurrencyCode } from '@/types';

interface AccountFormProps {
  onSubmit: (data: { name: string; currency: CurrencyCode; balance: number; icon: string; color: string }) => void;
  onCancel: () => void;
}

export function AccountForm({ onSubmit, onCancel }: AccountFormProps) {
  const [name, setName] = useState('');
  const [currency, setCurrency] = useState<CurrencyCode>('COP');
  const [balance, setBalance] = useState('');
  const [icon, setIcon] = useState(ACCOUNT_ICONS[0]);
  const [color, setColor] = useState(ACCOUNT_COLORS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({
      name: name.trim(),
      currency,
      balance: Number(balance) || 0,
      icon,
      color,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nombre</Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej: Banco Colombia" />
      </div>

      <div className="space-y-2">
        <Label>Moneda</Label>
        <CurrencySelector value={currency} onChange={setCurrency} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="balance">Saldo inicial</Label>
        <Input
          id="balance"
          type="number"
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
          placeholder="0"
        />
      </div>

      <div className="space-y-2">
        <Label>Icono</Label>
        <div className="flex flex-wrap gap-2">
          {ACCOUNT_ICONS.map((i) => (
            <button
              key={i}
              type="button"
              className={`flex h-10 w-10 items-center justify-center rounded-lg border text-lg ${
                icon === i ? 'border-primary bg-primary/10' : 'border-border'
              }`}
              onClick={() => setIcon(i)}
            >
              {i}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Color</Label>
        <div className="flex flex-wrap gap-2">
          {ACCOUNT_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              className={`h-8 w-8 rounded-full border-2 ${
                color === c ? 'border-foreground' : 'border-transparent'
              }`}
              style={{ backgroundColor: c }}
              onClick={() => setColor(c)}
            />
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="button" variant="outline" className="flex-1" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="flex-1" disabled={!name.trim()}>
          Crear cuenta
        </Button>
      </div>
    </form>
  );
}
