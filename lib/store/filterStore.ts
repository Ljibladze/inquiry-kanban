import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { InquiryFilters } from '@/types/inquiry';

interface FilterStore {
  filters: InquiryFilters;
  activeFilterCount: number;

  setClientName: (name: string) => void;
  setDateRange: (from?: string, to?: string) => void;
  setMinValue: (value?: number) => void;
  clearFilters: () => void;
  setFilters: (filters: InquiryFilters) => void;

  syncFromURL: (searchParams: URLSearchParams) => void;
  getURLParams: () => URLSearchParams;
}

const calculateActiveFilterCount = (filters: InquiryFilters): number => {
  let count = 0;
  if (filters.clientName) count++;
  if (filters.dateFrom || filters.dateTo) count++;
  if (filters.minValue !== undefined && filters.minValue > 0) count++;
  return count;
};

export const useFilterStore = create<FilterStore>()(
  devtools(
    (set, get) => ({
      filters: {},
      activeFilterCount: 0,

      setClientName: (name: string) => {
        set(state => {
          const newFilters = { ...state.filters, clientName: name || undefined };
          return {
            filters: newFilters,
            activeFilterCount: calculateActiveFilterCount(newFilters),
          };
        });
      },

      setDateRange: (from?: string, to?: string) => {
        set(state => {
          const newFilters = {
            ...state.filters,
            dateFrom: from || undefined,
            dateTo: to || undefined,
          };
          return {
            filters: newFilters,
            activeFilterCount: calculateActiveFilterCount(newFilters),
          };
        });
      },

      setMinValue: (value?: number) => {
        set(state => {
          const newFilters = { ...state.filters, minValue: value };
          return {
            filters: newFilters,
            activeFilterCount: calculateActiveFilterCount(newFilters),
          };
        });
      },

      clearFilters: () => {
        set({ filters: {}, activeFilterCount: 0 });
      },

      setFilters: (filters: InquiryFilters) => {
        set({ filters, activeFilterCount: calculateActiveFilterCount(filters) });
      },

      syncFromURL: (searchParams: URLSearchParams) => {
        const filters: InquiryFilters = {};

        const clientName = searchParams.get('client');
        if (clientName) filters.clientName = clientName;

        const dateFrom = searchParams.get('dateFrom');
        if (dateFrom) filters.dateFrom = dateFrom;

        const dateTo = searchParams.get('dateTo');
        if (dateTo) filters.dateTo = dateTo;

        const minValue = searchParams.get('minValue');
        if (minValue) filters.minValue = parseInt(minValue, 10);

        set({ filters, activeFilterCount: calculateActiveFilterCount(filters) });
      },

      getURLParams: () => {
        const params = new URLSearchParams();
        const { filters } = get();

        if (filters.clientName) params.set('client', filters.clientName);
        if (filters.dateFrom) params.set('dateFrom', filters.dateFrom);
        if (filters.dateTo) params.set('dateTo', filters.dateTo);
        if (filters.minValue !== undefined && filters.minValue > 0) {
          params.set('minValue', filters.minValue.toString());
        }

        return params;
      },
    }),
    { name: 'FilterStore' }
  )
);
