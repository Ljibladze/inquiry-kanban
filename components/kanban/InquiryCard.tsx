'use client';

import { Inquiry } from '@/types/inquiry';
import { formatCurrency, formatDate, formatRelativeDate } from '@/lib/utils/formatters';
import { HIGH_VALUE_THRESHOLD } from '@/constants/phases';
import { cn } from '@/lib/utils/cn';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface InquiryCardProps {
  inquiry: Inquiry;
  onClick?: () => void;
  isDragging?: boolean;
}

export function InquiryCard({ inquiry, onClick, isDragging = false }: InquiryCardProps) {
  const isHighValue = inquiry.potentialValue > HIGH_VALUE_THRESHOLD;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: inquiry.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const finalIsDragging = isDragging || isSortableDragging;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => {
        if (!finalIsDragging && onClick) {
          onClick();
        }
      }}
      className={cn(
        'group relative p-4 bg-white rounded-lg border-2 transition-all cursor-grab active:cursor-grabbing',
        'hover:shadow-md hover:scale-[1.02]',
        isHighValue && 'border-[var(--high-value)] bg-[var(--high-value-bg)]',
        !isHighValue && 'border-gray-200',
        finalIsDragging && 'opacity-50 scale-95 rotate-2 cursor-grabbing shadow-xl z-50'
      )}
    >
      {isHighValue && (
        <div className="absolute top-2 right-2 px-2 py-1 bg-[var(--high-value)] text-white text-xs font-semibold rounded">
          High Value
        </div>
      )}

      <h3 className="font-semibold text-gray-900 text-lg mb-1 pr-20">
        {inquiry.clientName}
      </h3>

      <p className="text-sm text-gray-600 mb-3">
        Contact: {inquiry.contactPerson}
      </p>

      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Event:</span>
          <span className="font-medium text-gray-900">{inquiry.eventType}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Date:</span>
          <span className="font-medium text-gray-900">
            {formatDate(inquiry.eventDate, 'MMM d, yyyy')}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Guests:</span>
          <span className="font-medium text-gray-900">{inquiry.guestCount}</span>
        </div>
      </div>

      <div className="pt-3 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Potential Value:</span>
          <span
            className={cn(
              'font-bold text-lg',
              isHighValue ? 'text-[var(--high-value)]' : 'text-green-600'
            )}
          >
            {formatCurrency(inquiry.potentialValue)}
          </span>
        </div>
      </div>

      {inquiry.hotels.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            {inquiry.hotels.length} hotel{inquiry.hotels.length !== 1 ? 's' : ''} involved
          </p>
        </div>
      )}

      <div className="mt-2 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
        {formatRelativeDate(inquiry.updatedAt)}
      </div>
    </div>
  );
}
