import { InquiryPhase } from '@/types/inquiry';

export interface PhaseConfig {
  id: InquiryPhase;
  label: string;
  color: string;
  bgColor: string;
  description: string;
}

export const PHASES: PhaseConfig[] = [
  {
    id: 'new',
    label: 'New',
    color: 'text-slate-700',
    bgColor: 'bg-[var(--phase-new)]',
    description: 'Newly received inquiries',
  },
  {
    id: 'sent_to_hotels',
    label: 'Sent to Hotels',
    color: 'text-blue-700',
    bgColor: 'bg-[var(--phase-sent)]',
    description: 'Inquiries sent to partner hotels',
  },
  {
    id: 'offers_received',
    label: 'Offers Received',
    color: 'text-purple-700',
    bgColor: 'bg-[var(--phase-offers)]',
    description: 'Received offers from hotels',
  },
  {
    id: 'completed',
    label: 'Completed',
    color: 'text-green-700',
    bgColor: 'bg-[var(--phase-completed)]',
    description: 'Completed bookings',
  },
];

export const PHASE_MAP: Record<InquiryPhase, PhaseConfig> = {
  new: PHASES[0],
  sent_to_hotels: PHASES[1],
  offers_received: PHASES[2],
  completed: PHASES[3],
};

export const HIGH_VALUE_THRESHOLD = 50000;

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '/api';
export const NETWORK_DELAY_MS = parseInt(process.env.NEXT_PUBLIC_NETWORK_DELAY_MS || '500', 10);

export const SEARCH_DEBOUNCE_MS = 300;
