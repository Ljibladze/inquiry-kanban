# Inquiry Kanban Board

A modern, responsive Kanban board application for managing hotel event inquiries built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Drag-and-Drop Functionality**: Seamlessly move inquiries between phases (New → Sent to Hotels → Offers Received → Completed)
- **Real-time Filtering**: Search by client name, filter by date range, and set minimum value thresholds
- **Detailed Inquiry View**: Click any card to view complete inquiry information, including associated hotels
- **High-Value Indicators**: Visual indicators for inquiries exceeding CHF 50,000
- **URL-Persisted Filters**: Share filtered views with shareable URLs
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Optimistic Updates**: Instant UI feedback with automatic error recovery

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (strict mode)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Drag-and-Drop**: [@dnd-kit](https://dndkit.com/)
- **Date Formatting**: [date-fns](https://date-fns.org/)
- **Utilities**: clsx, tailwind-merge

## Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd inquiry-kanban
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
inquiry-kanban/
├── app/
│   ├── api/inquiries/          # API routes for inquiry management
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Main Kanban board page
│   └── globals.css             # Global styles with Tailwind theme
├── components/
│   ├── kanban/                 # Kanban board components
│   │   ├── KanbanBoard.tsx     # Main board with drag-and-drop
│   │   ├── KanbanColumn.tsx    # Droppable column
│   │   ├── InquiryCard.tsx     # Draggable inquiry card
│   │   └── ColumnHeader.tsx    # Column statistics header
│   ├── filters/                # Filter components
│   │   ├── FilterPanel.tsx     # Filter container
│   │   ├── SearchFilter.tsx    # Client search with debounce
│   │   ├── DateRangeFilter.tsx # Date range picker
│   │   └── ValueFilter.tsx     # Minimum value filter
│   ├── detail/                 # Inquiry detail components
│   │   ├── InquiryDetailModal.tsx  # Modal wrapper
│   │   ├── InquiryDetails.tsx      # Inquiry information display
│   │   └── HotelList.tsx           # Associated hotels list
│   └── ui/                     # Reusable UI components
│       ├── Modal.tsx           # Accessible modal component
│       ├── Button.tsx          # Button with variants
│       └── Badge.tsx           # Badge with variants
├── lib/
│   ├── store/                  # Zustand stores
│   │   ├── inquiryStore.ts     # Inquiry state management
│   │   └── filterStore.ts      # Filter state management
│   ├── hooks/                  # Custom React hooks
│   │   ├── useInquiries.ts     # Inquiry data fetching hook
│   │   ├── useDebounce.ts      # Debounce hook
│   │   └── useFilterParams.ts  # URL param synchronization
│   ├── utils/                  # Utility functions
│   │   ├── formatters.ts       # Date/currency formatting
│   │   └── cn.ts               # Tailwind class merger
│   └── api/
│       └── mockData.ts         # Sample inquiry data (27 inquiries)
├── types/
│   └── inquiry.ts              # TypeScript type definitions
├── constants/
│   └── phases.ts               # Phase configuration
└── package.json
```

## Key Features Explained

### Drag-and-Drop

Built with @dnd-kit for modern, accessible drag-and-drop:
- Keyboard navigation support (WCAG compliant)
- Touch-enabled for mobile devices
- Visual feedback during drag operations
- 8px activation threshold to prevent accidental drags

### State Management

Uses Zustand for lightweight, performant state management:
- **Inquiry Store**: Manages inquiries with optimistic updates
- **Filter Store**: Handles filter state with URL synchronization
- Redux DevTools integration for debugging

### Filtering System

Advanced filtering with URL persistence:
- **Client Search**: Debounced search (300ms) for client/contact names
- **Date Range**: Filter by event date range
- **Minimum Value**: Filter by potential value (CHF)
- **URL Sync**: All filters persist in URL for shareable links

### Optimistic UI Updates

Immediate visual feedback for phase changes:
1. Card moves instantly to new column
2. API request sent in background
3. Automatic revert if request fails
4. Simulated 500ms network delay for realistic behavior

### Responsive Design

Mobile-first approach with Tailwind breakpoints:
- **Mobile (<768px)**: Single column layout
- **Tablet (768px-1024px)**: 2-column grid
- **Desktop (>1024px)**: 4-column grid with sidebar filters

## API Routes

### GET /api/inquiries

Fetch inquiries with optional filters.

**Query Parameters:**
- `clientName`: Filter by client or contact name (partial match)
- `dateFrom`: Filter by minimum event date (ISO 8601)
- `dateTo`: Filter by maximum event date (ISO 8601)
- `minValue`: Filter by minimum potential value (number)

**Response:**
```json
{
  "data": [/* array of inquiries */],
  "count": 27,
  "filters": {/* applied filters */}
}
```

### PATCH /api/inquiries/:id

Update inquiry phase.

**Request Body:**
```json
{
  "phase": "sent_to_hotels"
}
```

**Response:**
```json
{
  "data": {/* updated inquiry */},
  "message": "Inquiry INQ-2026-0034 updated to sent_to_hotels"
}
```

## Libraries & Justifications

### @dnd-kit (Drag-and-Drop)

**Why @dnd-kit over alternatives?**
- Modern React 18+ hooks-first API
- Excellent accessibility (WCAG compliant)
- Smaller bundle size (~20KB vs 35KB for react-beautiful-dnd)
- Active maintenance (react-beautiful-dnd is in maintenance mode)
- Built-in keyboard navigation and screen reader support

### Zustand (State Management)

**Why Zustand over Context API or Redux?**
- Minimal boilerplate compared to Context + useReducer
- Better performance with selector-based subscriptions
- Built-in Redux DevTools support
- Tiny bundle size (~1KB gzipped)
- Easy middleware integration (persist, immer)

### Tailwind CSS 4 (Styling)

**Why Tailwind CSS 4?**
- Latest version with improved DX
- CSS-first configuration with @theme inline
- Better performance with PostCSS plugin
- Dark mode support out of the box
- Smaller CSS output with automatic purging

### date-fns (Date Formatting)

**Why date-fns over moment.js?**
- Modular and tree-shakeable
- Immutable and pure functions
- TypeScript support
- Active development
- Smaller bundle size

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Mock Data

The application includes 27 sample inquiries across all phases:
- **New**: 6 inquiries
- **Sent to Hotels**: 7 inquiries
- **Offers Received**: 8 inquiries
- **Completed**: 6 inquiries

Sample data includes Swiss companies with realistic event details, dates, and hotel associations.

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

1. **Memoization**: `useMemo` for filtered data and column statistics
2. **Debouncing**: 300ms debounce on search input
3. **Zustand Selectors**: Fine-grained subscriptions to prevent unnecessary re-renders
4. **Lazy Loading**: Modal content loads only when opened
5. **Optimistic Updates**: Immediate UI feedback without waiting for API

## Future Improvements

See [DECISIONS.md](./DECISIONS.md) for detailed technical decisions and future improvement ideas.

## License

This project was created as a demonstration of modern React/Next.js development practices.
