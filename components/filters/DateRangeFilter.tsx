'use client';

import { useState, useEffect, useRef } from 'react';
import { useFilterStore } from '@/lib/store/filterStore';
import { useInquiryStore } from '@/lib/store/inquiryStore';

export function DateRangeFilter() {
  const clientName = useFilterStore(state => state.filters.clientName);
  const minValue = useFilterStore(state => state.filters.minValue);
  const setDateRange = useFilterStore(state => state.setDateRange);
  const fetchInquiries = useInquiryStore(state => state.fetchInquiries);

  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const isFirstRender = useRef(true);

  useEffect(() => {
    setDateRange(dateFrom || undefined, dateTo || undefined);

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    fetchInquiries({ clientName, dateFrom: dateFrom || undefined, dateTo: dateTo || undefined, minValue });
  }, [dateFrom, dateTo]);

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        Event Date Range
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="dateFrom" className="block text-xs text-gray-600 mb-1">
            From
          </label>
          <input
            id="dateFrom"
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
        </div>

        <div>
          <label htmlFor="dateTo" className="block text-xs text-gray-600 mb-1">
            To
          </label>
          <input
            id="dateTo"
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
        </div>
      </div>
    </div>
  );
}
