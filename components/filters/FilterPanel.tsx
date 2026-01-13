'use client';

import { SearchFilter } from './SearchFilter';
import { DateRangeFilter } from './DateRangeFilter';
import { ValueFilter } from './ValueFilter';
import { useFilterStore } from '@/lib/store/filterStore';
import { useInquiryStore } from '@/lib/store/inquiryStore';
import { useFilterParams } from '@/lib/hooks/useFilterParams';
import { useEffect, useRef } from 'react';

export function FilterPanel() {
  const clientName = useFilterStore(state => state.filters.clientName);
  const dateFrom = useFilterStore(state => state.filters.dateFrom);
  const dateTo = useFilterStore(state => state.filters.dateTo);
  const minValue = useFilterStore(state => state.filters.minValue);
  const activeFilterCount = useFilterStore(state => state.activeFilterCount);
  const clearFilters = useFilterStore(state => state.clearFilters);
  const fetchInquiries = useInquiryStore(state => state.fetchInquiries);
  const { updateParams } = useFilterParams();

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    updateParams({ clientName, dateFrom, dateTo, minValue });
  }, [clientName, dateFrom, dateTo, minValue]);

  const handleClearFilters = () => {
    clearFilters();
    fetchInquiries();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Filters</h2>
        {activeFilterCount > 0 && (
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              {activeFilterCount} active
            </span>
            <button
              onClick={handleClearFilters}
              className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <SearchFilter />
        <div className="border-t border-gray-200 pt-6">
          <DateRangeFilter />
        </div>
        <div className="border-t border-gray-200 pt-6">
          <ValueFilter />
        </div>
      </div>
    </div>
  );
}
