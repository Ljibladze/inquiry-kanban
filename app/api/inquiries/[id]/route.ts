import { NextRequest, NextResponse } from 'next/server';
import { mockInquiries } from '@/lib/api/mockData';
import { InquiryPhase } from '@/types/inquiry';
import { NETWORK_DELAY_MS } from '@/constants/phases';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  await delay(NETWORK_DELAY_MS);

  try {
    const { id } = await context.params;
    const body = await request.json();
    const { phase } = body as { phase: InquiryPhase };

    console.log('[API PATCH] Received:', { id, phase, fullBody: body });

    if (!phase) {
      console.error('[API PATCH] Error: Phase is missing');
      return NextResponse.json(
        { error: 'Phase is required' },
        { status: 400 }
      );
    }

    const validPhases: InquiryPhase[] = ['new', 'sent_to_hotels', 'offers_received', 'completed'];
    if (!validPhases.includes(phase)) {
      console.error('[API PATCH] Error: Invalid phase:', phase, '- Valid:', validPhases);
      return NextResponse.json(
        { error: 'Invalid phase value' },
        { status: 400 }
      );
    }

    console.log('[API PATCH] Phase is valid:', phase);

    const inquiry = mockInquiries.find(i => i.id === id);

    if (!inquiry) {
      return NextResponse.json(
        { error: 'Inquiry not found' },
        { status: 404 }
      );
    }

    const updatedInquiry = {
      ...inquiry,
      phase,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      data: updatedInquiry,
      message: `Inquiry ${id} updated to ${phase}`,
    });
  } catch (error) {
    console.error('Error in PATCH /api/inquiries/[id]:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  await delay(NETWORK_DELAY_MS);

  try {
    const { id } = await context.params;
    const inquiry = mockInquiries.find(i => i.id === id);

    if (!inquiry) {
      return NextResponse.json(
        { error: 'Inquiry not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: inquiry });
  } catch (error) {
    console.error('Error in GET /api/inquiries/[id]:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
