'use client';

import { Inquiry } from '@/types/inquiry';
import { PhaseConfig } from '@/constants/phases';
import { ColumnHeader } from './ColumnHeader';
import { InquiryCard } from './InquiryCard';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { cn } from '@/lib/utils/cn';

interface KanbanColumnProps {
  phase: PhaseConfig;
  inquiries: Inquiry[];
  onCardClick: (inquiry: Inquiry) => void;
}

export function KanbanColumn({ phase, inquiries, onCardClick }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: phase.id,
  });

  const columnInquiries = inquiries.filter(i => i.phase === phase.id);
  const inquiryIds = columnInquiries.map(i => i.id);

  return (
    <div
      className={cn(
        'flex flex-col h-full rounded-lg border-2 transition-all',
        isOver && 'border-blue-500 bg-blue-50/50 scale-[1.02]',
        !isOver && 'border-gray-200'
      )}
    >
      <ColumnHeader
        title={phase.label}
        inquiries={columnInquiries}
        color={phase.color}
        bgColor={phase.bgColor}
      />

      <div
        ref={setNodeRef}
        className={cn(
          'flex-1 p-4 space-y-4 overflow-y-auto min-h-[400px]',
          phase.bgColor,
          'transition-colors'
        )}
      >
        <SortableContext items={inquiryIds} strategy={verticalListSortingStrategy}>
          {columnInquiries.length === 0 ? (
            <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
              No inquiries in this phase
            </div>
          ) : (
            columnInquiries.map(inquiry => (
              <InquiryCard
                key={inquiry.id}
                inquiry={inquiry}
                onClick={() => onCardClick(inquiry)}
              />
            ))
          )}
        </SortableContext>
      </div>
    </div>
  );
}
