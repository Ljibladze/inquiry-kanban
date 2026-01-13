'use client';

import { Modal } from '@/components/ui/Modal';
import { InquiryDetails } from './InquiryDetails';
import { Inquiry } from '@/types/inquiry';

interface InquiryDetailModalProps {
  inquiry: Inquiry | null;
  isOpen: boolean;
  onClose: () => void;
}

export function InquiryDetailModal({ inquiry, isOpen, onClose }: InquiryDetailModalProps) {
  if (!inquiry) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Inquiry: ${inquiry.clientName}`}
      size="xl"
    >
      <InquiryDetails inquiry={inquiry} />
    </Modal>
  );
}
