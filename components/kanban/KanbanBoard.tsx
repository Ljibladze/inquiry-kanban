'use client';

import { useState } from 'react';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { Inquiry, InquiryPhase } from '@/types/inquiry';
import { PHASES } from '@/constants/phases';
import { KanbanColumn } from './KanbanColumn';
import { InquiryCard } from './InquiryCard';
import { useInquiryStore } from '@/lib/store/inquiryStore';

interface KanbanBoardProps {
  inquiries: Inquiry[];
  onCardClick: (inquiry: Inquiry) => void;
}

export function KanbanBoard({ inquiries, onCardClick }: KanbanBoardProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const updatePhase = useInquiryStore(state => state.updatePhase);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveId(null);
      return;
    }

    const inquiryId = active.id as string;

    const inquiry = inquiries.find(i => i.id === inquiryId);

    if (!inquiry) {
      setActiveId(null);
      return;
    }

    let newPhase: InquiryPhase;

    const validPhases: InquiryPhase[] = ['new', 'sent_to_hotels', 'offers_received', 'completed'];
    if (validPhases.includes(over.id as InquiryPhase)) {
      newPhase = over.id as InquiryPhase;
    } else {
      const targetInquiry = inquiries.find(i => i.id === over.id);
      if (!targetInquiry) {
        setActiveId(null);
        return;
      }
      newPhase = targetInquiry.phase;
    }

    console.log('[KanbanBoard] Drag end:', { inquiryId, overId: over.id, newPhase });

    if (inquiry.phase !== newPhase) {
      try {
        await updatePhase(inquiryId, newPhase);
      } catch (error) {
        console.error('Failed to update inquiry phase:', error);
      }
    }

    setActiveId(null);
  };

  const handleDragCancel = () => {
    setActiveId(null);
  };

  const activeInquiry = activeId ? inquiries.find(i => i.id === activeId) : null;

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PHASES.map(phase => (
          <KanbanColumn
            key={phase.id}
            phase={phase}
            inquiries={inquiries}
            onCardClick={onCardClick}
          />
        ))}
      </div>

      <DragOverlay>
        {activeInquiry ? (
          <div className="rotate-3 scale-105">
            <InquiryCard inquiry={activeInquiry} isDragging />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
