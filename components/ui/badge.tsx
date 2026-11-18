import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// Data-type tags (measured / estimate / projection) and source-type labels.
const badgeVariants = cva(
  'inline-flex items-center rounded-[4px] border px-[7px] py-px align-[1px] font-mono text-[11px] leading-[1.45] whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'border-border text-ink-2',
        measured: 'border-[#3d6fa8] text-[#a9c8ee]',
        estimate: 'border-[#8a6a20] text-[#e2c27a]',
        projection: 'border-[#7a5aa8] text-[#c7b9ef]',
        official: 'border-[#3d6fa8] text-[#a9c8ee]',
        research: 'border-[#2f7d62] text-[#9fd6c0]',
        industry: 'border-[#8a6a20] text-[#e2c27a]',
        legal: 'border-[#7a5aa8] text-[#c7b9ef]',
        relay: 'border-[#5a4a1e] text-[#e0b84f] font-sans text-[11.5px]',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

function Badge({ className, variant, ...props }: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
