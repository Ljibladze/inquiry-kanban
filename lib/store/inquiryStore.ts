import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Inquiry, InquiryPhase, InquiryFilters } from '@/types/inquiry';
import { API_BASE_URL } from '@/constants/phases';

interface InquiryStore {
  inquiries: Inquiry[];
  selectedInquiryId: string | null;
  isLoading: boolean;
  error: string | null;

  fetchInquiries: (filters?: InquiryFilters) => Promise<void>;
  updatePhase: (id: string, phase: InquiryPhase) => Promise<void>;
  selectInquiry: (id: string | null) => void;
  setInquiries: (inquiries: Inquiry[]) => void;
  clearError: () => void;

  getInquiryById: (id: string) => Inquiry | undefined;
  getInquiriesByPhase: (phase: InquiryPhase) => Inquiry[];
}

export const useInquiryStore = create<InquiryStore>()(
  devtools(
    (set, get) => ({
      inquiries: [],
      selectedInquiryId: null,
      isLoading: false,
      error: null,

      fetchInquiries: async (filters?: InquiryFilters) => {
        set({ isLoading: true, error: null });

        try {
          const params = new URLSearchParams();
          if (filters?.clientName) params.set('clientName', filters.clientName);
          if (filters?.dateFrom) params.set('dateFrom', filters.dateFrom);
          if (filters?.dateTo) params.set('dateTo', filters.dateTo);
          if (filters?.minValue !== undefined) params.set('minValue', filters.minValue.toString());

          const paramString = params.toString();
          const url = API_BASE_URL + '/inquiries' + (paramString ? '?' + paramString : '');
          const response = await fetch(url);

          if (!response.ok) {
            throw new Error('HTTP error! status: ' + response.status);
          }

          const data = await response.json();
          set({ inquiries: data.data || data, isLoading: false, error: null });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to fetch inquiries';
          set({ error: errorMessage, isLoading: false });
          console.error('Error fetching inquiries:', error);
        }
      },

      updatePhase: async (id: string, newPhase: InquiryPhase) => {
        const originalInquiry = get().inquiries.find(i => i.id === id);
        if (!originalInquiry) {
          console.error('Inquiry not found:', id);
          return;
        }

        const originalPhase = originalInquiry.phase;

        set(state => ({
          inquiries: state.inquiries.map(i =>
            i.id === id
              ? { ...i, phase: newPhase, updatedAt: new Date().toISOString() }
              : i
          ),
        }));

        try {
          const response = await fetch(API_BASE_URL + '/inquiries/' + id, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phase: newPhase }),
          });

          if (!response.ok) {
            throw new Error('HTTP error! status: ' + response.status);
          }

          const updatedInquiry = await response.json();

          set(state => ({
            inquiries: state.inquiries.map(i =>
              i.id === id ? updatedInquiry.data || updatedInquiry : i
            ),
          }));
        } catch (error) {
          set(state => ({
            inquiries: state.inquiries.map(i =>
              i.id === id ? { ...i, phase: originalPhase } : i
            ),
            error: error instanceof Error ? error.message : 'Failed to update phase',
          }));
          console.error('Error updating phase:', error);
          throw error;
        }
      },

      selectInquiry: (id: string | null) => {
        set({ selectedInquiryId: id });
      },

      setInquiries: (inquiries: Inquiry[]) => {
        set({ inquiries });
      },

      clearError: () => {
        set({ error: null });
      },

      getInquiryById: (id: string) => {
        return get().inquiries.find(i => i.id === id);
      },

      getInquiriesByPhase: (phase: InquiryPhase) => {
        return get().inquiries.filter(i => i.phase === phase);
      },
    }),
    { name: 'InquiryStore' }
  )
);
