# Overview

This is an AI-powered resume builder application that allows users to create, edit, and manage professional resumes. The application features a modern web interface built with React and TypeScript, backed by a Node.js/Express server with PostgreSQL database integration. Users can authenticate via Replit's OIDC system, create multiple resumes with structured sections (personal info, experience, education, skills), and export their resumes as PDFs.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Radix UI components with shadcn/ui design system and Tailwind CSS for styling
- **State Management**: TanStack React Query for server state management and caching
- **Routing**: Wouter for client-side routing with conditional rendering based on authentication state
- **Form Handling**: React Hook Form with Zod validation for type-safe form schemas

## Backend Architecture
- **Server Framework**: Express.js with TypeScript support
- **Development**: Hot reload using tsx for TypeScript execution
- **API Design**: RESTful endpoints under `/api` prefix with structured error handling middleware
- **Session Management**: Express sessions with PostgreSQL session storage using connect-pg-simple
- **Authentication**: Passport.js with OpenID Connect strategy for Replit authentication

## Data Storage
- **Database**: PostgreSQL with Neon serverless driver for connection pooling
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Data Models**: 
  - Users table for authentication data
  - Resumes table with JSONB fields for flexible content storage (personal info, experience, education, skills)
  - Sessions table for authentication session persistence

## External Dependencies

- **Authentication Provider**: Replit OIDC for user authentication and authorization
- **Database Hosting**: PostgreSQL database (configured for Neon but adaptable to other providers)
- **UI Components**: Radix UI primitives for accessible component foundation
- **Styling**: Tailwind CSS with custom design tokens and responsive utilities
- **PDF Generation**: Client-side PDF generation capabilities using browser print functionality
- **Development Tools**: Replit-specific plugins for enhanced development experience and error handling