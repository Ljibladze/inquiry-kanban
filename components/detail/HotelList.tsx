'use client';

import { Hotel } from '@/types/inquiry';
import { cn } from '@/lib/utils/cn';

interface HotelListProps {
  hotels: Hotel[];
}

export function HotelList({ hotels }: HotelListProps) {
  if (hotels.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No hotels associated with this inquiry
      </div>
    );
  }

  const getStatusColor = (status: Hotel['status']) => {
    switch (status) {
      case 'responded':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'declined':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'pending':
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const getStatusLabel = (status: Hotel['status']) => {
    switch (status) {
      case 'responded':
        return 'Responded';
      case 'declined':
        return 'Declined';
      case 'pending':
      default:
        return 'Pending';
    }
  };

  return (
    <div className="space-y-3">
      {hotels.map(hotel => (
        <div
          key={hotel.id}
          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
        >
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900">{hotel.name}</h4>
            <p className="text-sm text-gray-600">{hotel.city}</p>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={cn(
                'px-3 py-1 rounded-full text-xs font-semibold border',
                getStatusColor(hotel.status)
              )}
            >
              {getStatusLabel(hotel.status)}
            </span>
          </div>
        </div>
      ))}

      <div className="pt-3 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Total Hotels:</span>
          <span className="font-semibold text-gray-900">{hotels.length}</span>
        </div>
        <div className="flex items-center justify-between text-sm mt-2">
          <span className="text-gray-600">Responses:</span>
          <span className="font-semibold text-green-600">
            {hotels.filter(h => h.status === 'responded').length}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm mt-2">
          <span className="text-gray-600">Pending:</span>
          <span className="font-semibold text-yellow-600">
            {hotels.filter(h => h.status === 'pending').length}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm mt-2">
          <span className="text-gray-600">Declined:</span>
          <span className="font-semibold text-red-600">
            {hotels.filter(h => h.status === 'declined').length}
          </span>
        </div>
      </div>
    </div>
  );
}
