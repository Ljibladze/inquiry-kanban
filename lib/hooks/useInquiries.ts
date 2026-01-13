'use client';

import { useInquiryStore } from '@/lib/store/inquiryStore';

export function useInquiries() {
  const inquiries = useInquiryStore(state => state.inquiries);
  const isLoading = useInquiryStore(state => state.isLoading);
  const error = useInquiryStore(state => state.error);
  const fetchInquiries = useInquiryStore(state => state.fetchInquiries);
  const updatePhase = useInquiryStore(state => state.updatePhase);
  const selectInquiry = useInquiryStore(state => state.selectInquiry);
  const clearError = useInquiryStore(state => state.clearError);

  return {
    inquiries,
    isLoading,
    error,
    fetchInquiries,
    updatePhase,
    selectInquiry,
    clearError,
  };
}
