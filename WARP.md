# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Common Development Commands

### Setup & Installation
```bash
# Install dependencies for all packages
npm install

# Set up environment variables
cp server/.env.example server/.env
# Edit server/.env with your database and Redis configurations
```

### Database Management
```bash
# Generate Prisma client (when schema changes)
cd server && npm run db:generate

# Push schema changes to development database
cd server && npm run db:push

# Create and apply migration
cd server && npm run db:migrate

# Deploy migrations to production
cd server && npm run db:migrate:deploy

# Seed database with initial data
cd server && npm run db:seed
```

### Development
```bash
# Start both client and server in development mode
npm run dev

# Start only the client (localhost:5173)
npm run dev:client

# Start only the server (localhost:3000)
npm run dev:server
```

### Building & Testing
```bash
# Build all packages for production
npm run build

# Build individual packages
npm run build:client
npm run build:server
npm run build:shared

# Run tests across all packages
npm test

# Run tests for specific package
npm run test:client
npm run test:server
cd shared && npm test
```

### Code Quality
```bash
# Lint code across all packages
npm run lint

# Format code with Prettier
npm run format
```

### Running Single Tests
```bash
# Client tests (Vitest)
cd client && npm test -- --reporter=verbose

# Server tests (Jest)
cd server && npm test -- --verbose

# Shared package tests (Jest)
cd shared && npm test -- --verbose
```

## Project Architecture

### Monorepo Structure
This project uses npm workspaces with three main packages:
- **`client/`**: React frontend with Vite, TailwindCSS, and TypeScript
- **`server/`**: Express.js backend with Socket.io, Prisma, and TypeScript
- **`shared/`**: Common types, schemas (Zod), and utilities shared between client and server

### Technology Stack
- **Frontend**: React 18, TypeScript, Vite, TailwindCSS, Zustand, React Router, Socket.io-client, React Query
- **Backend**: Node.js, Express, TypeScript, Prisma ORM, Socket.io, JWT auth, Winston logging
- **Database**: PostgreSQL with Prisma ORM
- **Validation**: Zod schemas in shared package
- **Testing**: Vitest (client), Jest (server/shared)

### Key Architectural Patterns

#### Block-Based Content System
The application uses a hierarchical block system for document content:
- Each document contains an array of `Block` objects
- Blocks support nested children and various types (paragraph, heading1-3, lists, code, etc.)
- Block schemas are defined in `shared/src/schemas.ts` with Zod validation

#### Real-time Collaboration
- Socket.io handles real-time document updates
- Users join document-specific rooms (`doc-${documentId}`)
- Document updates are broadcast to all connected users in the same document
- Socket events are typed in `shared/src/types.ts`

#### Workspace & Document Hierarchy
- Workspaces contain multiple documents
- Documents can have parent-child relationships (nested pages)
- Role-based access control with owner/admin/member/viewer permissions
- All relationships managed through Prisma models

### Shared Package Usage
The shared package (`@shared/*` path alias) exports:
- TypeScript interfaces for all data models
- Zod validation schemas
- Utility functions
- Socket.io event types

Import shared types using: `import { Document, Block, User } from '@shared/types'`
Import validation schemas: `import { documentSchema, loginSchema } from '@shared/schemas'`

### Environment Configuration
Server requires these environment variables (see `server/.env.example`):
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: Secret for JWT token signing
- `REDIS_URL`: Redis connection for caching/sessions
- `CLIENT_URL`: Frontend URL for CORS configuration

### Socket.io Events
Key real-time events for document collaboration:
- `join-document`: Subscribe to document updates
- `document-update`: Send content changes
- `document-updated`: Receive content changes
- `user-cursor`: Share cursor positions

### Development Notes
- Use `tsx watch` for server development (hot reload)
- Client uses Vite HMR for fast development
- Shared package builds to `dist/` and is imported by client/server
- ESLint configured with React-specific rules for client, Node.js rules for server
- All packages use ES modules (`"type": "module"`)