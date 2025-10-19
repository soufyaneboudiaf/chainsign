# BlockSign - Blockchain Document Signing Platform

## Overview

BlockSign is a web-based document signing platform that combines traditional digital signatures with blockchain verification. Users can upload documents (PDF, DOCX, TXT), create digital signatures through multiple methods (typed, drawn, or uploaded), and store cryptographic proof of those signatures on a blockchain. The platform provides a dashboard for document management, signature tracking, and blockchain transaction verification.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR (Hot Module Replacement)
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and API data caching

**UI Component System**
- Radix UI primitives for accessible, unstyled components (dialogs, dropdowns, menus, etc.)
- Tailwind CSS for utility-first styling with custom design system
- shadcn/ui pattern for customizable, copy-paste component library
- Custom design system based on Linear's minimal aesthetics combined with Stripe's trust-building principles

**State Management**
- Authentication state managed through React Context (AuthContext)
- Theme state managed through React Context (ThemeProvider)
- Server state managed through TanStack Query with invalidation strategies
- Local component state using React hooks (useState, useEffect)

**Key Design Decisions**
- Hybrid design approach combining minimal dashboard aesthetics with trust-building UI patterns for blockchain/legal document credibility
- Dark/light theme support with CSS custom properties
- Responsive design using Tailwind's mobile-first breakpoints
- Font stack: Inter for UI elements, JetBrains Mono for blockchain hashes and technical data

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- TypeScript for type safety across the entire stack
- Modular route registration pattern separating concerns

**Authentication & Security**
- JWT (JSON Web Tokens) for stateless authentication with 7-day expiration
- bcrypt for password hashing with 10 salt rounds
- Bearer token authentication via Authorization headers
- Middleware-based auth protection for protected routes

**File Upload Management**
- Multer middleware for multipart/form-data file uploads
- 10MB file size limit enforcement
- File storage in local filesystem (`uploads/` directory)
- Support for PDF, DOCX, and TXT file types

**Blockchain Integration**
- Simulated blockchain transaction system for development/demo purposes
- SHA-256 hashing for signature data to create cryptographic proof
- Mock transaction hash and block number generation
- Designed to be replaceable with real blockchain integration (Ethereum, Polygon, etc.)

**API Design Patterns**
- RESTful endpoint structure (`/api/auth/*`, `/api/documents/*`)
- Consistent error handling with status codes and JSON error responses
- Request logging middleware for debugging and monitoring
- Schema validation using Zod for input validation

### Data Storage

**Database System**
- PostgreSQL as the primary relational database
- Neon serverless PostgreSQL for scalable, serverless deployment
- WebSocket connection support for serverless environments

**ORM & Schema Management**
- Drizzle ORM for type-safe database queries and schema definition
- Schema-first approach with TypeScript types generated from database schema
- Migration system using Drizzle Kit (`drizzle.config.ts`)

**Data Models**
1. **Users Table**: Stores user accounts with hashed passwords
2. **Documents Table**: Tracks uploaded documents with metadata (name, type, path, status, upload date)
3. **Signatures Table**: Stores signature data, type (typed/drawn/uploaded), and signature hash
4. **Blockchain Records Table**: Stores blockchain verification data (transaction hash, block number, wallet address, timestamp)

**Key Schema Decisions**
- UUID primary keys using PostgreSQL's `gen_random_uuid()` function
- Foreign key relationships: documents → users, signatures → documents, blockchain_records → documents
- Document status tracking: "unsigned", "signed", "blockchain"
- Timestamp fields for audit trails and temporal queries
- Separation of signature data from blockchain records for flexibility

### External Dependencies

**Third-Party UI Libraries**
- @radix-ui/* (v1.x) - Comprehensive collection of accessible UI primitives
- cmdk - Command palette component for keyboard-driven navigation
- date-fns - Date formatting and manipulation
- lucide-react - Icon library
- vaul - Drawer/bottom sheet component

**Development & Build Tools**
- vite - Fast build tool and dev server
- @vitejs/plugin-react - React support for Vite
- @replit/vite-plugin-* - Replit-specific development tools (runtime error overlay, cartographer, dev banner)
- esbuild - JavaScript bundler for production builds
- tsx - TypeScript execution for development server

**Database & ORM**
- @neondatabase/serverless - Neon PostgreSQL client with WebSocket support
- drizzle-orm - TypeScript ORM
- drizzle-kit - Schema management and migrations
- ws - WebSocket library for Neon connection

**Authentication & Security**
- bcrypt - Password hashing
- jsonwebtoken - JWT token generation and verification

**Form & Validation**
- react-hook-form - Form state management
- @hookform/resolvers - Form validation resolvers
- zod - Schema validation and type inference
- drizzle-zod - Integration between Drizzle schemas and Zod validation

**Styling**
- tailwindcss - Utility-first CSS framework
- autoprefixer - CSS vendor prefixing
- class-variance-authority - Type-safe variant management for components
- tailwind-merge - Utility for merging Tailwind classes
- clsx - Conditional class name utility

**State Management**
- @tanstack/react-query - Server state management and caching

**Routing**
- wouter - Lightweight client-side routing library

**Notes on Architecture**
- The blockchain integration is currently simulated, allowing for easy replacement with actual blockchain networks (Ethereum, Polygon, etc.) in production
- The application uses a monorepo structure with shared TypeScript types between client and server (`shared/schema.ts`)
- Environment variables required: `DATABASE_URL`, `SESSION_SECRET`
- The design system is documented in `design_guidelines.md` for consistency across development