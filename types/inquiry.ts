export type InquiryPhase = 'new' | 'sent_to_hotels' | 'offers_received' | 'completed';

export interface Hotel {
  id: string;
  name: string;
  city: string;
  status: 'pending' | 'responded' | 'declined';
}

export interface Inquiry {
  id: string;
  clientName: string;
  contactPerson: string;
  eventDate: string;
  eventType: string;
  guestCount: number;
  potentialValue: number;
  phase: InquiryPhase;
  hotels: Hotel[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface InquiryFilters {
  clientName?: string;
  dateFrom?: string;
  dateTo?: string;
  minValue?: number;
}

export interface ColumnStats {
  count: number;
  totalValue: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}
