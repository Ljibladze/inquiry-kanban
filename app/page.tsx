'use client';

import { useState, useEffect } from 'react';
import { KanbanBoard } from '@/components/kanban/KanbanBoard';
import { FilterPanel } from '@/components/filters/FilterPanel';
import { InquiryDetailModal } from '@/components/detail/InquiryDetailModal';
import { useInquiries } from '@/lib/hooks/useInquiries';
import { useInquiryStore } from '@/lib/store/inquiryStore';
import { useFilterStore } from '@/lib/store/filterStore';
import { Inquiry } from '@/types/inquiry';

export default function Home() {
  const { inquiries, isLoading, error, fetchInquiries } = useInquiries();
  const selectInquiry = useInquiryStore(state => state.selectInquiry);
  const syncFromURL = useFilterStore(state => state.syncFromURL);

  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.toString()) {
      syncFromURL(params);
    }
    fetchInquiries();
  }, []);

  const handleCardClick = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    selectInquiry(inquiry.id);
  };

  const handleCloseModal = () => {
    setSelectedInquiry(null);
    selectInquiry(null);
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-[1920px] mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Inquiry Kanban Board</h1>
              <p className="text-gray-600 mt-1">
                Manage hotel event inquiries through different phases
              </p>
            </div>

            {!isLoading && !error && (
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{inquiries.length}</p>
                  <p className="text-sm text-gray-600">Total Inquiries</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-[1920px] mx-auto px-6 py-8">
        <div className="flex gap-8">
          <aside className="w-80 flex-shrink-0 hidden lg:block">
            <div className="sticky top-8">
              <FilterPanel />
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="lg:hidden mb-6">
              <FilterPanel />
            </div>

            {isLoading && (
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                  <p className="text-gray-600">Loading inquiries...</p>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                <p className="text-red-800 font-semibold mb-2">Error loading inquiries</p>
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            {!isLoading && !error && (
              <>
                {inquiries.length === 0 ? (
                  <div className="bg-white rounded-lg shadow-md p-12 text-center">
                    <p className="text-gray-500 text-lg">No inquiries found</p>
                    <p className="text-gray-400 text-sm mt-2">
                      Try adjusting your filters or check back later
                    </p>
                  </div>
                ) : (
                  <KanbanBoard inquiries={inquiries} onCardClick={handleCardClick} />
                )}
              </>
            )}
          </div>
        </div>
      </main>

      <InquiryDetailModal
        inquiry={selectedInquiry}
        isOpen={!!selectedInquiry}
        onClose={handleCloseModal}
      />
    </div>
  );
}
