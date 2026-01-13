'use client';

import { Inquiry } from '@/types/inquiry';
import { formatCurrency } from '@/lib/utils/formatters';
import { useMemo } from 'react';
import { cn } from '@/lib/utils/cn';

interface ColumnHeaderProps {
  title: string;
  inquiries: Inquiry[];
  color?: string;
  bgColor?: string;
}

export function ColumnHeader({ title, inquiries, color, bgColor }: ColumnHeaderProps) {
  const stats = useMemo(() => {
    const count = inquiries.length;
    const totalValue = inquiries.reduce((sum, i) => sum + i.potentialValue, 0);
    return { count, totalValue };
  }, [inquiries]);

  return (
    <div className={cn('p-4 rounded-t-lg', bgColor || 'bg-gray-100')}>
      <div className="flex items-center justify-between mb-2">
        <h2 className={cn('text-lg font-bold', color || 'text-gray-800')}>
          {title}
        </h2>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'px-3 py-1 rounded-full text-sm font-semibold',
              'bg-white/80 backdrop-blur-sm',
              color || 'text-gray-800'
            )}
          >
            {stats.count}
          </span>
        </div>
      </div>

      <div className="text-sm">
        <span className={cn('font-medium', color || 'text-gray-700')}>
          Total: {formatCurrency(stats.totalValue)}
        </span>
      </div>
    </div>
  );
}
