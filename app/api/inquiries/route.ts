import { NextRequest, NextResponse } from 'next/server';
import { mockInquiries } from '@/lib/api/mockData';
import { Inquiry, InquiryFilters } from '@/types/inquiry';
import { NETWORK_DELAY_MS } from '@/constants/phases';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const filterInquiries = (inquiries: Inquiry[], filters: InquiryFilters): Inquiry[] => {
  return inquiries.filter(inquiry => {
    if (filters.clientName) {
      const searchTerm = filters.clientName.toLowerCase();
      const matchesClient = inquiry.clientName.toLowerCase().includes(searchTerm);
      const matchesContact = inquiry.contactPerson.toLowerCase().includes(searchTerm);
      if (!matchesClient && !matchesContact) return false;
    }

    if (filters.dateFrom) {
      if (new Date(inquiry.eventDate) < new Date(filters.dateFrom)) return false;
    }
    if (filters.dateTo) {
      if (new Date(inquiry.eventDate) > new Date(filters.dateTo)) return false;
    }

    if (filters.minValue !== undefined && filters.minValue > 0) {
      if (inquiry.potentialValue < filters.minValue) return false;
    }

    return true;
  });
};

export async function GET(request: NextRequest) {
  await delay(NETWORK_DELAY_MS);

  try {
    const searchParams = request.nextUrl.searchParams;

    const filters: InquiryFilters = {};

    const clientName = searchParams.get('clientName');
    if (clientName) filters.clientName = clientName;

    const dateFrom = searchParams.get('dateFrom');
    if (dateFrom) filters.dateFrom = dateFrom;

    const dateTo = searchParams.get('dateTo');
    if (dateTo) filters.dateTo = dateTo;

    const minValue = searchParams.get('minValue');
    if (minValue) filters.minValue = parseInt(minValue, 10);

    const filteredInquiries = filterInquiries(mockInquiries, filters);

    const sortedInquiries = filteredInquiries.sort((a, b) => {
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

    return NextResponse.json({
      data: sortedInquiries,
      count: sortedInquiries.length,
      filters,
    });
  } catch (error) {
    console.error('Error in GET /api/inquiries:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
