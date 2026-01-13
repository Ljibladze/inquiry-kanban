'use client';

import { useState, useEffect } from 'react';
import { useDebounce } from '@/lib/hooks/useDebounce';
import { useFilterStore } from '@/lib/store/filterStore';
import { useInquiryStore } from '@/lib/store/inquiryStore';
import { SEARCH_DEBOUNCE_MS } from '@/constants/phases';

export function SearchFilter() {
  const clientName = useFilterStore(state => state.filters.clientName);
  const dateFrom = useFilterStore(state => state.filters.dateFrom);
  const dateTo = useFilterStore(state => state.filters.dateTo);
  const minValue = useFilterStore(state => state.filters.minValue);
  const setClientName = useFilterStore(state => state.setClientName);
  const fetchInquiries = useInquiryStore(state => state.fetchInquiries);

  const [searchTerm, setSearchTerm] = useState(clientName || '');

  const debouncedSearchTerm = useDebounce(searchTerm, SEARCH_DEBOUNCE_MS);

  useEffect(() => {
    setClientName(debouncedSearchTerm);

    if (debouncedSearchTerm !== clientName) {
      fetchInquiries({ clientName: debouncedSearchTerm, dateFrom, dateTo, minValue });
    }
  }, [debouncedSearchTerm]);

  return (
    <div className="space-y-2">
      <label htmlFor="search" className="block text-sm font-medium text-gray-700">
        Search Client
      </label>
      <input
        id="search"
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search by client or contact name..."
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
      />
      {searchTerm && searchTerm !== debouncedSearchTerm && (
        <p className="text-xs text-gray-500">Searching...</p>
      )}
    </div>
  );
}
