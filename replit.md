# TrustGuard - Next-Generation Fintech Security Platform

## Overview

TrustGuard is a comprehensive fintech security and transparency platform that combines AI-powered fraud detection, blockchain-based identity management, and automated compliance monitoring. The platform is designed to proactively prevent financial fraud while providing users with transparent control over their financial identity and assets.

The application features real-time transaction monitoring, multi-chain wallet functionality, KYC/AML compliance automation, and a sophisticated security dashboard. It draws design inspiration from trusted fintech leaders like Stripe, Plaid, and Coinbase, emphasizing trust, security, and professional credibility.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Routing**: Wouter for lightweight client-side routing without the complexity of React Router
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: Radix UI primitives with shadcn/ui components for accessible, customizable interfaces
- **Styling**: Tailwind CSS with custom design system based on fintech industry standards
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js for RESTful API endpoints
- **Language**: TypeScript for shared type definitions between frontend and backend
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **AI Integration**: OpenAI GPT-5 for fraud detection analysis and compliance monitoring
- **Session Management**: Express sessions with PostgreSQL storage for secure user sessions

### Data Storage Solutions
- **Primary Database**: PostgreSQL hosted on Neon for production scalability
- **ORM**: Drizzle with code-first schema definition in TypeScript
- **Migrations**: Drizzle Kit for database schema management and version control
- **Connection**: Neon serverless driver with WebSocket support for optimal performance

### Authentication and Authorization
- **User Management**: Custom user system with encrypted passwords
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **Identity Verification**: Multi-step KYC process with document upload, selfie verification, and biometric checks
- **Security Levels**: Risk-based authentication with progressive security requirements

### Design System
- **Color Palette**: Trust-focused colors with deep blue primary, charcoal text, and semantic status colors
- **Typography**: Inter for UI text and JetBrains Mono for technical data display
- **Components**: Comprehensive component library with security shields, risk scores, and transaction cards
- **Responsive Design**: Mobile-first approach with consistent 8px grid system
- **Theme Support**: Light and dark mode variants with CSS custom properties

## External Dependencies

### Cloud Services
- **Database**: Neon PostgreSQL for serverless database hosting
- **AI Services**: OpenAI API for fraud detection and compliance analysis using GPT-5 model

### UI and Component Libraries
- **Design System**: Radix UI primitives for accessible component foundations
- **Icons**: Lucide React for consistent iconography
- **Charts**: Recharts for financial data visualization and fraud detection analytics
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Development Tools
- **Build System**: Vite with React plugin for development and production builds
- **Type Checking**: TypeScript with strict configuration for compile-time safety
- **Styling**: Tailwind CSS with PostCSS for utility-first styling
- **Code Quality**: Class Variance Authority for component variant management

### Financial and Security Features
- **Transaction Analysis**: Real-time fraud detection using machine learning models
- **Compliance Monitoring**: Automated AML, KYC, GDPR, and PSD2 compliance tracking
- **Wallet Functionality**: Multi-chain cryptocurrency wallet with security controls
- **Risk Assessment**: Dynamic risk scoring for transactions and user behavior patterns