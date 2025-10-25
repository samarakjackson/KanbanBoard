# Task Board Application

A modern, responsive task management application built with React, TypeScript, and Vite. This application provides an intuitive kanban-style board for managing tasks across different workflow stages.

## 🎯 Project Overview

This is a full-featured task board application that allows users to:
- Create, view, edit, and manage tasks
- Move tasks between workflow stages (To Do → In Progress → Done)
- Drag and drop tasks on desktop for easy reordering
- Use mobile-friendly status selectors on touch devices
- Persist task data locally using browser storage
- View task details in a modal interface

This project took approximately 12 hours to complete.

I had a few difficulties with the drag-and-drop implementation on mobile, but it is actually not ideal to really use drag-and-drop on mobile.
This caused me to rethink the implementation and use a dropdown instead.
I also included editing tasks, which was not in the original requirements, but I felt it was an important feature for a task management app.



### Desktop Experience
- Full drag-and-drop support using @dnd-kit
- Drag tasks between columns to change status
- Drag within columns to reorder tasks
- Hover effects and visual feedback

### Mobile Experience
- Touch-optimized interface with larger tap targets
- Dropdown-based status changes (drag-and-drop disabled)
- Horizontal scrolling cards with navigation arrows
- Responsive button and text sizing

## 🛠 Technology Stack

### Core Framework
- **React 19.2.0** - Latest version with improved concurrent features and performance
- **TypeScript 5.9.3** - Type safety and enhanced developer experience
- **Vite 7.1.7** - Fast build tool with HMR for rapid development

### State Management
- **Zustand 5.0.8** - Lightweight state management solution
  - Simple API with minimal boilerplate
  - Built-in persistence middleware for localStorage
  - No context providers needed
  - Excellent TypeScript support

### UI & Styling
- **Tailwind CSS 4.1.16** - Utility-first CSS framework
  - Rapid UI development with utility classes
  - Responsive design out of the box
  - Custom design system configuration
  - PostCSS integration for optimal builds

### Drag and Drop
- **@dnd-kit/core 5.0.3** - Modern drag-and-drop library
  - Accessibility-first approach
  - Touch and mouse support
  - Collision detection algorithms
  - High performance with minimal re-renders
- **@dnd-kit/sortable 6.0.1** - Sortable list presets
- **@dnd-kit/utilities 3.2.2** - Helper utilities for transforms

### Testing
- **Vitest 1.3.0** - Fast unit test framework (Vite-native)
- **@testing-library/react 16.3.0** - User-centric testing utilities
- **@testing-library/jest-dom 6.0.0** - Custom jest matchers for DOM
- **jsdom 27.0.1** - DOM implementation for Node.js testing

### Code Quality
- **ESLint 9.36.0** - Code linting and style enforcement
- **Prettier 3.0.0** - Code formatting
- **TypeScript ESLint 8.46.2** - TypeScript-specific linting rules

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── layout/         # Layout system (Box, Flex, Stack, Container)
│   ├── BaseModal.tsx   # Modal component
│   ├── Button.tsx      # Button with size and color variants
│   ├── CustomSelect.tsx # Custom dropdown select component
│   └── IconButton.tsx  # Icon button component
├── hooks/              # Custom React hooks
│   ├── useDragAndDrop.tsx    # Drag-and-drop logic
│   ├── useIsMobile.tsx       # Mobile device detection
│   ├── useScrollbar.tsx      # Horizontal scroll navigation
│   ├── useStatusSelect.tsx   # Status selection logic
│   ├── useStatusValidation.tsx # Visual feedback for drops
│   └── useTasks.tsx          # Task CRUD operations
├── store/              # Zustand state management
│   └── useStore.ts     # Global app state
├── tasks/              # Task-related components
│   ├── StatusSection.tsx  # Column for each status
│   ├── TaskCard.tsx       # Individual task card
│   └── TaskModal.tsx      # Task create/edit modal
├── types/              # TypeScript type definitions
│   ├── tasks.ts        # Task-related types
│   └── dndkit.ts       # Drag-and-drop types
└── consts/             # Constants and configuration
    └── tasks.ts        # Status configuration
```

## 🏗 Architecture & Design Decisions

### Component Architecture
- **Composition over inheritance** - Components are composed of smaller, reusable pieces
- **Layout system** - Custom Box, Flex, Stack, and Container components provide consistent spacing and responsive layout
- **Prop-based customization** - Components accept props for colors, sizes, variants, and behaviors
- **Responsive by default** - All components adapt to mobile and desktop viewports

### State Management Strategy
- **Zustand for global state** - Task data, CRUD operations
- **Local component state** - Modal visibility, dropdown state, form inputs
- **Derived state** - Tasks grouped by status computed via useMemo
- **Persistence** - Zustand middleware automatically syncs to localStorage

### Mobile-First Responsive Design
- **Breakpoint-based utilities** - Tailwind's responsive classes (sm, md, lg)
- **Touch-optimized interactions** - Larger tap targets (44x44px minimum)
- **Conditional rendering** - Different UIs for mobile vs desktop (dropdown vs drag-and-drop)
- **Device detection hook** - useIsMobile hook checks touch capability and screen width

### Drag-and-Drop Implementation
- **Desktop only** - Drag-and-drop disabled on mobile devices
- **Multiple drop zones** - Cards can be dropped on other cards (for reordering) or columns (for status change)
- **Visual feedback** - Highlight valid drop targets, show drag overlay
- **Optimistic updates** - Immediate UI updates with state synchronization

### Custom Hooks Pattern
- **Separation of concerns** - Business logic extracted from components
- **Reusability** - Hooks can be shared across components
- **Testability** - Hooks can be unit tested independently
- **Examples**: useStatusSelect, useDragAndDrop, useScrollbar

### Type Safety
- **Strict TypeScript** - All components and functions are fully typed
- **Type inference** - Leveraging TypeScript's inference where possible
- **Custom type definitions** - Domain-specific types in `/types` directory
- **No `any` usage** - Proper types or `unknown` used throughout

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start dev server (usually http://localhost:5173)
npm run dev
```

### Building

```bash
# Type check and build for production
npm run build

# Preview production build locally
npm run preview
```

### Testing

```bash
# Run tests in watch mode
npm test

# Run tests with UI
npm test:ui
```

### Code Quality

```bash
# Lint code
npm run lint

# Format code with Prettier
npm run format

# Check formatting
npm run format:check
```

## 🎨 Design System

### Colors
- **Primary (Violet)**: Task actions, focus states, active elements
- **Gray Scale**: Backgrounds, borders, text hierarchy
- **Semantic Colors**: Success (green), warning (yellow), error (red)

### Typography
- **Font Sizes**: Responsive sizing from sm (14px) to xl (20px)
- **Font Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)

### Spacing
- **System**: Based on 4px grid (1, 2, 3, 4, 6, 8, 12, 16...)
- **Responsive**: Different spacing on mobile vs desktop

### Components
- **Buttons**: Three sizes (sm, md, lg) with four color variants
- **Cards**: Fixed height (160px) with consistent padding
- **Modals**: Responsive width with backdrop and animations
- **Inputs**: 16px font size on mobile (prevents zoom on iOS)

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Safari (iOS 14+)
- Chrome Mobile (Android)

## 🔄 Future Enhancements

Potential improvements and features:
- [ ] Backend API integration for multi-user support
- [ ] Task search and filtering
- [ ] Due dates and reminders
- [ ] Task assignments and collaboration
- [ ] Dark mode support
- [ ] Keyboard shortcuts
- [ ] Task templates
- [ ] Export/import functionality
- [ ] Task history and audit log

## 📝 License

This project is private and not licensed for public use.

## 🤝 Contributing

This is a take-home project. Contributions are not currently accepted.

