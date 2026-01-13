'use client';

import { useState, useEffect, useRef } from 'react';
import { useFilterStore } from '@/lib/store/filterStore';
import { useInquiryStore } from '@/lib/store/inquiryStore';
import { formatNumber } from '@/lib/utils/formatters';

const COMMON_VALUES = [0, 20000, 30000, 40000, 50000, 75000, 100000];

export function ValueFilter() {
  const clientName = useFilterStore(state => state.filters.clientName);
  const dateFrom = useFilterStore(state => state.filters.dateFrom);
  const dateTo = useFilterStore(state => state.filters.dateTo);
  const setMinValue = useFilterStore(state => state.setMinValue);
  const fetchInquiries = useInquiryStore(state => state.fetchInquiries);

  const [value, setValue] = useState('');
  const isFirstRender = useRef(true);

  useEffect(() => {
    const numValue = value ? parseInt(value, 10) : undefined;

    if (numValue !== undefined && !isNaN(numValue)) {
      setMinValue(numValue);
      if (!isFirstRender.current) {
        fetchInquiries({ clientName, dateFrom, dateTo, minValue: numValue });
      }
    } else if (!value) {
      setMinValue(undefined);
      if (!isFirstRender.current) {
        fetchInquiries({ clientName, dateFrom, dateTo, minValue: undefined });
      }
    }

    if (isFirstRender.current) {
      isFirstRender.current = false;
    }
  }, [value]);

  const handleQuickSelect = (amount: number) => {
    setValue(amount > 0 ? amount.toString() : '');
  };

  return (
    <div className="space-y-3">
      <label htmlFor="minValue" className="block text-sm font-medium text-gray-700">
        Minimum Value (CHF)
      </label>

      <input
        id="minValue"
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter minimum value..."
        min="0"
        step="1000"
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />

      <div className="flex flex-wrap gap-2">
        {COMMON_VALUES.map(amount => (
          <button
            key={amount}
            onClick={() => handleQuickSelect(amount)}
            className={'px-3 py-1 text-xs rounded-full transition-all ' + (
              value === amount.toString()
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            )}
          >
            {amount === 0 ? 'Any' : formatNumber(amount)}
          </button>
        ))}
      </div>
    </div>
  );
}
