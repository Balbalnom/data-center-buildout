import * as React from 'react';
import { cn } from '@/lib/utils';

function Card({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card"
      className={cn('rounded-lg border bg-card px-4 py-3.5 text-card-foreground', className)}
      {...props}
    />
  );
}

function CardLabel({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-label"
      className={cn('mb-1 font-mono text-[11px] uppercase tracking-[.06em] text-muted-foreground', className)}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<'h3'>) {
  return <h3 data-slot="card-title" className={cn('mb-1.5 font-display text-[17px] font-bold', className)} {...props} />;
}

export { Card, CardLabel, CardTitle };
