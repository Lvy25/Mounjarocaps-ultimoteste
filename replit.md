# Overview

This is a health/wellness marketing quiz application built with React, Express, and TypeScript. The application presents a multi-step quiz experience designed to generate leads for a health transformation program. It features a landing page, interactive quiz questions, and a results page with WhatsApp integration for lead conversion.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, built using Vite for fast development and optimized builds
- **Routing**: Client-side routing with Wouter library for lightweight navigation
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **State Management**: React hooks for local state, TanStack Query for server state management
- **UI Components**: Radix UI primitives with custom styling via shadcn/ui

## Backend Architecture
- **Server**: Express.js with TypeScript for API routes and static file serving
- **Database Integration**: Drizzle ORM configured for PostgreSQL with Neon database support
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Development**: Vite middleware integration for hot module replacement in development mode

## Key Features
- **Quiz Flow**: Three-step process (landing → quiz → results) with progress tracking
- **Lead Generation**: WhatsApp integration for direct contact with potential customers
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Performance**: Optimized builds with code splitting and asset optimization

## Data Layer
- **Schema**: Drizzle-based PostgreSQL schema with user management foundation
- **Validation**: Zod schemas for runtime type validation
- **Database**: PostgreSQL via Neon serverless with connection pooling

## External Dependencies

- **Database**: Neon PostgreSQL serverless database
- **UI Framework**: Radix UI for accessible component primitives
- **Styling**: Tailwind CSS for utility-first styling
- **Build Tools**: Vite for development and production builds
- **ORM**: Drizzle ORM for type-safe database operations
- **Validation**: Zod for schema validation
- **State Management**: TanStack Query for server state
- **Icons**: Lucide React for consistent iconography
- **Communication**: WhatsApp Business integration for lead conversion