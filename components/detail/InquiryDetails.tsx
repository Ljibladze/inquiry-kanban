'use client';

import { Inquiry, InquiryPhase } from '@/types/inquiry';
import { formatCurrency, formatDate, formatTimestamp } from '@/lib/utils/formatters';
import { PHASES, HIGH_VALUE_THRESHOLD, PHASE_MAP } from '@/constants/phases';
import { HotelList } from './HotelList';
import { useInquiryStore } from '@/lib/store/inquiryStore';
import { useState } from 'react';
import { cn } from '@/lib/utils/cn';

interface InquiryDetailsProps {
  inquiry: Inquiry;
}

export function InquiryDetails({ inquiry }: InquiryDetailsProps) {
  const updatePhase = useInquiryStore(state => state.updatePhase);
  const [isUpdating, setIsUpdating] = useState(false);
  const isHighValue = inquiry.potentialValue > HIGH_VALUE_THRESHOLD;

  const handlePhaseChange = async (newPhase: InquiryPhase) => {
    if (newPhase === inquiry.phase) return;

    setIsUpdating(true);
    try {
      await updatePhase(inquiry.id, newPhase);
    } catch (error) {
      console.error('Failed to update phase:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      {isHighValue && (
        <div className="p-4 bg-[var(--high-value-bg)] border-2 border-[var(--high-value)] rounded-lg">
          <p className="text-[var(--high-value)] font-semibold text-center">
            High-Value Inquiry ({formatCurrency(inquiry.potentialValue)})
          </p>
        </div>
      )}

      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Inquiry ID
            </label>
            <p className="text-gray-900 font-mono">{inquiry.id}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Client Name
            </label>
            <p className="text-gray-900 font-semibold">{inquiry.clientName}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Contact Person
            </label>
            <p className="text-gray-900">{inquiry.contactPerson}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Event Type
            </label>
            <p className="text-gray-900">{inquiry.eventType}</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Event Date
            </label>
            <p className="text-gray-900 font-semibold">
              {formatDate(inquiry.eventDate, 'PPP')}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Number of Guests
            </label>
            <p className="text-gray-900 font-semibold">{inquiry.guestCount}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Potential Value
            </label>
            <p
              className={cn(
                'font-bold text-lg',
                isHighValue ? 'text-[var(--high-value)]' : 'text-green-600'
              )}
            >
              {formatCurrency(inquiry.potentialValue)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Phase Management</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Current Phase
            </label>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'px-4 py-2 rounded-lg font-semibold',
                  PHASE_MAP[inquiry.phase].bgColor,
                  PHASE_MAP[inquiry.phase].color
                )}
              >
                {PHASE_MAP[inquiry.phase].label}
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="phase-select" className="block text-sm font-medium text-gray-500 mb-2">
              Change Phase (Alternative to Drag)
            </label>
            <select
              id="phase-select"
              value={inquiry.phase}
              onChange={(e) => handlePhaseChange(e.target.value as InquiryPhase)}
              disabled={isUpdating}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {PHASES.map(phase => (
                <option key={phase.id} value={phase.id}>
                  {phase.label}
                </option>
              ))}
            </select>
            {isUpdating && (
              <p className="mt-2 text-sm text-blue-600">Updating phase...</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Associated Hotels</h3>
        <HotelList hotels={inquiry.hotels} />
      </div>

      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Notes</h3>
        <p className="text-gray-700 whitespace-pre-wrap">
          {inquiry.notes || 'No notes available'}
        </p>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-500">Created:</span>
            <span className="text-gray-900">{formatDate(inquiry.createdAt, 'PPpp')}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500">Last Updated:</span>
            <span className="text-gray-900">{formatDate(inquiry.updatedAt, 'PPpp')}</span>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-gray-200">
            <span className="text-gray-600 italic">{formatTimestamp(inquiry.updatedAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
