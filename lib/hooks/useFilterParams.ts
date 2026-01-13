'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback } from 'react';
import { InquiryFilters } from '@/types/inquiry';

export function useFilterParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateParams = useCallback(
    (filters: InquiryFilters) => {
      const params = new URLSearchParams(searchParams.toString());

      if (filters.clientName && filters.clientName.trim()) {
        params.set('client', filters.clientName);
      } else {
        params.delete('client');
      }

      if (filters.dateFrom) {
        params.set('dateFrom', filters.dateFrom);
      } else {
        params.delete('dateFrom');
      }

      if (filters.dateTo) {
        params.set('dateTo', filters.dateTo);
      } else {
        params.delete('dateTo');
      }

      if (filters.minValue !== undefined && filters.minValue > 0) {
        params.set('minValue', filters.minValue.toString());
      } else {
        params.delete('minValue');
      }

      const paramString = params.toString();
      const newUrl = paramString ? pathname + '?' + paramString : pathname;
      router.push(newUrl, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const clearParams = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [router, pathname]);

  const getFiltersFromURL = useCallback((): InquiryFilters => {
    const filters: InquiryFilters = {};

    const clientName = searchParams.get('client');
    if (clientName) filters.clientName = clientName;

    const dateFrom = searchParams.get('dateFrom');
    if (dateFrom) filters.dateFrom = dateFrom;

    const dateTo = searchParams.get('dateTo');
    if (dateTo) filters.dateTo = dateTo;

    const minValue = searchParams.get('minValue');
    if (minValue) {
      const parsed = parseInt(minValue, 10);
      if (!isNaN(parsed)) filters.minValue = parsed;
    }

    return filters;
  }, [searchParams]);

  return {
    updateParams,
    clearParams,
    getFiltersFromURL,
  };
}
