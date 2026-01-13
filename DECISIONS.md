# Technical Decisions

This document outlines the key technical decisions made during the development of the Inquiry Kanban Board application.

## Table of Contents

- [Technology Choices](#technology-choices)
- [Architecture Decisions](#architecture-decisions)
- [UX/UI Decisions](#uxui-decisions)
- [Future Improvements](#future-improvements)

---

## Technology Choices

### 1. Drag-and-Drop: @dnd-kit

**Decision**: Use @dnd-kit/core + @dnd-kit/sortable for drag-and-drop functionality

**Reasoning**:
- **Modern React 18+ Support**: Built specifically for React 18 with hooks-first API and concurrent features support
- **Accessibility First**: WCAG 2.1 compliant with built-in keyboard navigation, screen reader support, and focus management
- **Performance**: Uses CSS transforms for smooth animations, avoiding layout thrashing
- **Bundle Size**: ~20KB gzipped vs ~35KB for react-beautiful-dnd
- **Active Maintenance**: Regular updates and bug fixes (react-beautiful-dnd is in maintenance mode)
- **TypeScript**: Excellent TypeScript support with comprehensive type definitions
- **Flexibility**: Modular design allows importing only needed features

**Alternatives Considered**:
1. **react-beautiful-dnd**: Rejected due to maintenance mode status and lack of React 18 optimizations
2. **react-dnd**: Rejected as too low-level, requiring significantly more boilerplate for basic use cases
3. **Native HTML5 Drag-and-Drop**: Rejected due to poor mobile support and accessibility challenges

**Implementation Details**:
- 8px activation threshold prevents accidental drags during scrolling
- Touch events enabled for mobile devices
- Pointer sensor for unified mouse/touch handling
- Custom drag overlay for visual feedback

---

### 2. State Management: Zustand

**Decision**: Use Zustand for global state management

**Reasoning**:
- **Minimal Boilerplate**: No provider setup, reducers, or action creators needed
- **Performance**: Selector-based subscriptions prevent unnecessary re-renders
- **Developer Experience**: Built-in Redux DevTools support for debugging
- **Bundle Size**: ~1KB gzipped, negligible impact on bundle size
- **TypeScript**: Excellent type inference out of the box
- **Middleware**: Easy to add persistence, immer, or custom middleware
- **Testing**: Simpler to test than Context providers

**Alternatives Considered**:
1. **Context + useReducer**: Rejected due to:
   - More verbose setup required
   - Performance issues with frequent updates
   - Requires careful memoization to prevent re-renders
2. **Redux Toolkit**: Rejected as overkill for this scope, adds complexity
3. **Jotai/Recoil**: Rejected to avoid atomic state complexity for this use case

**Implementation Details**:
- Two stores: `inquiryStore` (data) and `filterStore` (UI state)
- DevTools integration for debugging state changes
- Optimistic update pattern for immediate UI feedback
- Automatic error recovery with rollback

---

### 3. Next.js 14 App Router

**Decision**: Use Next.js 14 with App Router (app directory)

**Reasoning**:
- **Official Recommendation**: App Router is stable and recommended for new projects
- **Built-in Patterns**: loading.tsx and error.tsx conventions for better UX
- **Server Components**: Ability to leverage RSC for future optimizations
- **Layouts**: Shared layouts reduce code duplication
- **API Routes**: Integrated API routes with new conventions
- **Future-Proof**: Aligned with Next.js direction

**Alternatives Considered**:
1. **Pages Router**: Rejected as legacy approach, not recommended for new projects
2. **Create React App**: Rejected due to lack of built-in features and optimization
3. **Vite**: Rejected to maintain SSR capabilities and integrated routing

**Implementation Details**:
- Client components (`'use client'`) for interactive features
- Server-side API routes for data fetching
- Metadata API for SEO optimization
- App directory structure for better organization

---

### 4. Styling: Tailwind CSS 4

**Decision**: Use Tailwind CSS 4 with @theme inline configuration

**Reasoning**:
- **Latest Features**: CSS-first configuration with improved DX
- **Performance**: PostCSS plugin for better build performance
- **Dark Mode**: Built-in dark mode support
- **Customization**: Easy to customize with CSS variables
- **Bundle Size**: Automatic purging for smaller CSS output
- **Developer Experience**: IntelliSense support, no CSS naming conflicts

**Alternatives Considered**:
1. **CSS Modules**: Rejected due to more boilerplate and naming challenges
2. **Styled Components**: Rejected due to runtime cost and bundle size
3. **Emotion**: Rejected due to similar runtime costs as styled-components

**Implementation Details**:
- Custom theme colors for phase states (--phase-new, --phase-sent, etc.)
- High-value indicator colors (--high-value, --high-value-bg)
- Dark mode support with media query
- Responsive breakpoints (mobile/tablet/desktop)

---

## Architecture Decisions

### 1. Component Structure

**Decision**: Organize by feature (kanban, filters, detail) rather than by type

**Reasoning**:
- **Colocation**: Related components grouped together
- **Maintainability**: Easier to understand feature scope
- **Scalability**: Easy to add new features without reorganizing
- **Imports**: Clearer import paths

**Structure**:
```
components/
├── kanban/      # All Kanban-related components
├── filters/     # All filter components
├── detail/      # All detail view components
└── ui/          # Reusable UI primitives
```

---

### 2. Optimistic UI Updates

**Decision**: Implement optimistic updates for phase changes

**Reasoning**:
- **User Experience**: Immediate feedback feels more responsive
- **Perceived Performance**: Users don't wait for network requests
- **Error Handling**: Automatic rollback on failure maintains data integrity
- **Network Simulation**: 500ms delay provides realistic behavior

**Implementation Flow**:
1. User drags card to new column
2. UI updates immediately (optimistic)
3. API request sent in background
4. On success: Update with server response
5. On failure: Revert to original state + show error

---

### 3. URL-Based Filter Persistence

**Decision**: Sync all filter state to URL query parameters

**Reasoning**:
- **Shareability**: Users can share filtered views via URL
- **Bookmarking**: Filtered states can be bookmarked
- **Browser Navigation**: Back/forward buttons work as expected
- **State Restoration**: Filters persist across page refreshes

**Implementation**:
- `client` param for client name search
- `dateFrom`/`dateTo` params for date range
- `minValue` param for minimum value filter
- Filter store syncs with URL bidirectionally

---

### 4. API Design

**Decision**: RESTful API routes with mock data backend

**Reasoning**:
- **Realistic Simulation**: 500ms delay simulates real network latency
- **Easy Migration**: Structure matches typical REST API patterns
- **Filter Support**: Query parameters for filtering
- **Type Safety**: Shared TypeScript types between frontend and backend

**Endpoints**:
- `GET /api/inquiries` - List with filters
- `PATCH /api/inquiries/:id` - Update phase
- `GET /api/inquiries/:id` - Get single inquiry (bonus)

---

## UX/UI Decisions

### 1. High-Value Inquiry Indicators

**Decision**: Visually distinguish inquiries >50K CHF with gold borders and badges

**Reasoning**:
- **Business Priority**: High-value deals need immediate attention
- **Visual Hierarchy**: Gold stands out without being distracting
- **Consistency**: Same indicator across card and detail views

**Implementation**:
- Gold border (--high-value)
- Gold background tint (--high-value-bg)
- "High Value" badge in card header
- Special highlighting in detail modal

---

### 2. Relative Date Formatting

**Decision**: Use "2 days ago" format instead of absolute dates in cards

**Reasoning**:
- **Cognitive Load**: Easier to understand recency at a glance
- **Context**: More relevant for task management
- **Fallback**: Absolute dates shown in detail view and tooltips

**Implementation**:
- date-fns `formatDistanceToNow()` for relative dates
- Hover to see absolute timestamp
- Detail view shows both formats

---

### 3. Mobile Drag-and-Drop Alternative

**Decision**: Provide phase dropdown in detail modal as alternative to drag

**Reasoning**:
- **Touch Complexity**: Drag-and-drop on mobile can be finicky
- **Accessibility**: Some users prefer/need alternative interaction method
- **Precision**: Dropdown is more precise than drag on small screens

**Implementation**:
- Both methods update the same store action
- Dropdown in detail modal works identically to drag-and-drop
- Same optimistic update pattern

---

### 4. Filter Panel Position

**Decision**: Sticky sidebar on desktop, collapsible on mobile

**Reasoning**:
- **Desktop**: Sidebar maximizes screen space for Kanban columns
- **Mobile**: Vertical layout prevents horizontal scrolling
- **Accessibility**: Always visible filters on large screens

**Implementation**:
- `sticky top-8` on desktop (>1024px)
- Full-width above Kanban board on mobile
- Hidden by default on tablet (768px-1024px)

---

### 5. Loading and Error States

**Decision**: Dedicated UI for loading and error states

**Reasoning**:
- **User Feedback**: Users always know what's happening
- **Error Recovery**: Clear error messages with retry options
- **Professional**: Better than blank screens or generic errors

**Implementation**:
- Animated spinner during initial load
- Error message with retry button
- Empty state when no results found
- All states styled consistently

---

## Future Improvements

### High Priority

1. **Real-time Updates**
   - Implement WebSocket or polling for multi-user scenarios
   - Show when other users are viewing/editing
   - Conflict resolution for simultaneous updates

2. **Bulk Operations**
   - Multi-select cards (Shift+click, Ctrl+click)
   - Bulk phase updates
   - Bulk export/delete

3. **Undo/Redo Functionality**
   - Command pattern for all state changes
   - Ctrl+Z / Ctrl+Shift+Z keyboard shortcuts
   - History panel showing recent changes

4. **Advanced Filtering**
   - Filter by hotel name/city
   - Filter by event type
   - Filter by phase combinations
   - Save filter presets

5. **Export Functionality**
   - Export to CSV/Excel
   - Export filtered results
   - Generate PDF reports
   - Email reports

### Medium Priority

6. **Email Notifications**
   - Notify on phase changes
   - Daily digest of new inquiries
   - Reminder emails for pending tasks

7. **User Authentication**
   - User accounts and roles
   - Permission-based access control
   - Audit log of user actions

8. **Activity Log**
   - Track all changes to inquiries
   - Display timeline in detail view
   - Filter by user, date, action type

9. **Analytics Dashboard**
   - Conversion rates by phase
   - Average time in each phase
   - Revenue forecasting
   - Top clients/hotels

10. **Calendar View**
    - View inquiries by event date
    - Month/week/day views
    - Drag-and-drop between dates

### Low Priority

11. **Virtual Scrolling**
    - Implement for columns with >100 cards
    - react-virtual or @tanstack/virtual
    - Maintain performance with large datasets

12. **Offline Support**
    - Service Worker for offline access
    - IndexedDB for local storage
    - Sync when connection restored

13. **Mobile App**
    - React Native version
    - Native drag-and-drop
    - Push notifications

14. **Internationalization (i18n)**
    - Multi-language support
    - Locale-specific date/currency formatting
    - RTL language support

15. **Dark Mode Toggle**
    - Manual dark mode switch
    - Remember user preference
    - System preference detection

### Performance Optimizations

16. **Code Splitting**
    - Lazy load detail modal
    - Lazy load filter components
    - Route-based splitting

17. **Image Optimization**
    - Use Next.js Image component
    - Lazy load hotel images
    - WebP format support

18. **Caching Strategy**
    - SWR or React Query for data fetching
    - Optimistic updates with cache invalidation
    - Background revalidation

---

## Lessons Learned

1. **@dnd-kit Setup**: Initial learning curve, but worth it for accessibility
2. **Zustand Simplicity**: Faster development than Redux would have been
3. **Tailwind v4**: CSS-first config took some adjustment from v3
4. **Optimistic Updates**: Critical for good UX, but requires careful error handling
5. **URL State**: More complex than local state, but invaluable for users

---

## Conclusion

This application demonstrates modern React/Next.js best practices with a focus on:
- **User Experience**: Responsive, accessible, performant
- **Developer Experience**: Type-safe, maintainable, well-documented
- **Architecture**: Scalable, testable, production-ready patterns

All decisions were made to balance development speed, code quality, and user experience while maintaining a path for future enhancements.
