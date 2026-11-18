import * as React from 'react';
import { cn } from '@/lib/utils';

export function Section({ id, className, ...props }: React.ComponentProps<'section'>) {
  return <section id={id} className={cn('scroll-mt-4 border-b py-10', className)} {...props} />;
}

export function SectionHead({ num, title, children }: { num: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mb-[18px] grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1">
      <span className="font-mono text-[13px] text-muted-foreground">{num}</span>
      <h2 className="m-0 text-[clamp(22px,2.6vw,30px)] font-bold">{title}</h2>
      <p className="col-start-2 m-0 max-w-[72ch] text-ink-2">{children}</p>
    </div>
  );
}

export function SubHead({ num, children }: { num: string; children: React.ReactNode }) {
  return (
    <h3 className="mb-3 mt-[30px] flex items-baseline gap-2.5 text-[19px] font-bold">
      <span className="font-mono text-xs font-normal text-muted-foreground">{num}</span>
      <span>{children}</span>
    </h3>
  );
}

export function Lede({ className, ...props }: React.ComponentProps<'p'>) {
  return <p className={cn('m-0 max-w-[68ch] text-ink-2', className)} {...props} />;
}

export function Kicker({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('font-mono text-xs uppercase tracking-[.08em] text-muted-foreground', className)} {...props} />;
}

export function Stat({ big, children }: { big: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border bg-card px-3.5 py-3">
      <b className="block font-display text-[28px] font-extrabold tabular-nums">{big}</b>
      <span className="text-[13px] text-ink-2">{children}</span>
    </div>
  );
}

export function FactList({ children }: { children: React.ReactNode }) {
  return <ul className="m-0 grid list-none gap-3 p-0">{children}</ul>;
}

export function Fact({ big, kind, children }: { big: string; kind: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[128px_minmax(0,1fr)] gap-3 text-sm text-ink-2">
      <div className="font-display text-xl font-extrabold leading-[1.1] text-foreground tabular-nums">{big}</div>
      <div>
        <span className="mb-0.5 block font-mono text-[11px] uppercase tracking-[.06em] text-muted-foreground">{kind}</span>
        {children}
      </div>
    </li>
  );
}

/** Title, subtitle and body for a chart. The id is what the render check looks for. */
export function ChartFrame({ id, title, sub, children, className }: {
  id: string; title: React.ReactNode; sub: React.ReactNode; children: React.ReactNode; className?: string;
}) {
  return (
    <div id={id} className={cn('chart relative', className)}>
      <h4 className="mb-[3px] mt-0 text-[14.5px] font-semibold leading-[1.35] text-foreground text-balance">{title}</h4>
      <p className="mb-1 mt-0 text-xs text-muted-foreground">{sub}</p>
      {children}
    </div>
  );
}
