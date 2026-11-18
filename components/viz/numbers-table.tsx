'use client';

import * as React from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

/** "Show the numbers": the table behind a chart, collapsed by default. */
export function NumbersTable({ cols, rows }: { cols: string[]; rows: React.ReactNode[][] }) {
  return (
    <Collapsible className="mt-1 text-[13px]">
      <CollapsibleTrigger className="cursor-pointer text-[12.5px] text-link hover:underline data-[state=open]:mb-1.5">
        Show the numbers
      </CollapsibleTrigger>
      <CollapsibleContent>
        <Table>
          <TableHeader>
            <TableRow>{cols.map((c) => <TableHead key={c}>{c}</TableHead>)}</TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r, i) => (
              <TableRow key={i} className="border-[#1e2630]">
                {r.map((c, j) => (
                  <TableCell key={j} className={j === 0 ? 'font-mono text-foreground' : undefined}>{c}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CollapsibleContent>
    </Collapsible>
  );
}
