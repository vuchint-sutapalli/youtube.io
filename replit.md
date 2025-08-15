# YouTube Transcript Downloader

## Overview

This is a full-stack web application that allows users to download transcripts from YouTube videos. Users can input a YouTube URL, view the video metadata and transcript segments with timestamps, search through the transcript content, and download transcripts in different formats. The application features a modern UI with dark/light theme support and is built with React frontend and Express backend.

## Recent Updates (January 2025)
- Enhanced accessibility and WCAG AA compliance with improved contrast ratios
- Added comprehensive keyboard navigation and screen reader support
- Created detailed README.md with local setup instructions
- Improved button focus states and interactive elements
- Added proper ARIA labels and semantic HTML structure

## User Preferences

Preferred communication style: Simple, everyday language.
Project requirements: Accessible design following best practices.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/UI components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API with JSON responses
- **Data Storage**: In-memory storage using Map (temporary solution)
- **Validation**: Zod schemas for request/response validation
- **Development**: Hot module replacement with Vite integration

### Data Layer
- **Database**: Drizzle ORM configured for PostgreSQL (schema defined but not actively used)
- **Storage Interface**: Abstracted storage layer with `IStorage` interface
- **Current Implementation**: `MemStorage` class using JavaScript Map for temporary data persistence
- **Schema**: Shared TypeScript types using Zod for runtime validation

### Core Features
- **YouTube URL Processing**: Validates and extracts video IDs from various YouTube URL formats
- **Transcript Fetching**: Mock implementation that simulates YouTube transcript API
- **Search Functionality**: Client-side full-text search through transcript segments
- **Download Options**: Multiple format support for transcript downloads (TXT, SRT, VTT)
- **Theme System**: Complete dark/light mode with CSS custom properties

### Component Structure
- **Layout Components**: Header with theme toggle, responsive design
- **Input Components**: URL validation with real-time feedback
- **Display Components**: Video metadata cards, searchable transcript segments
- **Control Components**: Search, download controls with toast notifications

### Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: ESBuild for production bundling
- **Development Experience**: Hot reload, error overlay, Replit integration

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Neon database client for PostgreSQL
- **drizzle-orm**: TypeScript ORM for database operations
- **drizzle-kit**: Migration and schema management tools

### UI/UX Libraries
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **@tanstack/react-query**: Powerful data synchronization for React
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating variant-based component APIs
- **cmdk**: Command palette component

### Form and Validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Form validation resolvers
- **zod**: TypeScript-first schema declaration and validation

### Development and Build Tools
- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: React support for Vite
- **esbuild**: Fast JavaScript bundler for production
- **tsx**: TypeScript execution environment

### Utilities
- **wouter**: Minimalist routing library
- **date-fns**: Modern JavaScript date utility library
- **clsx**: Utility for constructing className strings conditionally
- **nanoid**: Tiny, secure, URL-friendly unique string ID generator