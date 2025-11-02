# 𝖒𝖊𝖙𝖍 - Discord Bot Landing Page

## Overview

This is a landing page for a Discord bot suite called "𝖒𝖊𝖙𝖍" that provides protection and raiding capabilities for Discord servers. The application is a single-page marketing site built with React, featuring a cyberpunk-themed design with animated backgrounds, particle effects, and gradient text. The landing page showcases the bot's features and provides calls-to-action to join the Discord server and add the bot to user servers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript
- Single-page application using Wouter for client-side routing
- Component-based architecture with functional components and hooks
- Custom particle background effect using Canvas API for visual interest

**UI Component System**: shadcn/ui (New York style variant)
- Pre-built accessible components based on Radix UI primitives
- Comprehensive component library including forms, dialogs, cards, buttons, navigation, and more
- Component aliases configured for clean imports (`@/components`, `@/lib`, `@/hooks`)

**Styling Approach**: Tailwind CSS with custom theming
- Dark mode first design (pure black background #000000)
- Cyberpunk aesthetic with neon gradients (purple, pink, cyan, red)
- Custom CSS variables for theming with HSL color values
- Animated effects including pulse animations, glow effects, and particle systems
- Responsive design with mobile-first breakpoints
- Grid overlay and gradient backgrounds for depth

**State Management**: TanStack Query (React Query)
- Configured for API data fetching and caching
- Custom query client with optimized defaults (no automatic refetching)
- Error handling through custom API request wrapper

### Backend Architecture

**Server Framework**: Express.js
- Minimal REST API structure (currently no routes implemented)
- Configured for JSON and URL-encoded request parsing
- Request logging middleware for API routes
- Error handling middleware for consistent error responses

**Development Environment**:
- Vite dev server in middleware mode for hot module replacement
- Separate build process using esbuild for server code
- Development-only Replit plugins (cartographer, dev banner, runtime error overlay)

**Server Organization**:
- Route registration pattern via `registerRoutes()` function
- Storage abstraction layer for future database operations
- Separation of concerns with dedicated files for routes, storage, and server setup

### Data Storage Solutions

**Database Configuration**: PostgreSQL with Drizzle ORM
- Neon serverless PostgreSQL configured but not actively used
- Schema defined with users table (id, username, password fields)
- Drizzle Kit configured for schema migrations
- Type-safe database operations with Drizzle-Zod integration

**Current Storage**: In-memory storage implementation
- `MemStorage` class implementing `IStorage` interface
- User management methods (getUser, getUserByUsername, createUser)
- UUID generation for user IDs
- Designed for easy swapping with database-backed storage

### Authentication and Authorization

**Current State**: Infrastructure prepared but not implemented
- User schema defined with username/password fields
- Storage interface includes user lookup methods
- Session management dependency installed (connect-pg-simple)
- No active authentication routes or middleware

### External Dependencies

**UI Libraries**:
- Radix UI: Headless accessible component primitives
- Lucide React: Icon system
- class-variance-authority: Component variant management
- tailwind-merge/clsx: Utility class management

**Form Handling**:
- React Hook Form with Hookform Resolvers
- Zod for schema validation
- Integration with shadcn/ui form components

**Data Visualization** (installed but unused):
- Recharts for potential future analytics/charts
- date-fns for date formatting

**Development Tools**:
- TypeScript for type safety
- Vite for build tooling and dev server
- PostCSS with Tailwind CSS and Autoprefixer
- Drizzle Kit for database migrations

**Third-Party Integrations**:
- Discord OAuth links in the UI (no server-side integration)
- Discord server invite: https://discord.gg/Jp673FdZ86
- Discord bot authorization URL with client ID: 1427794593818345564

**Build and Deployment**:
- Production build combines Vite (frontend) and esbuild (backend)
- Static files served from `dist/public`
- Node.js production server runs compiled backend code
- Environment variable required: `DATABASE_URL`