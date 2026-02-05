# Technology Stack

## Core Framework
- **Next.js 15.5.4** with App Router (React 19.1.0)
- **TypeScript** for type safety
- **Turbopack** for fast development builds

## Database & ORM
- **PostgreSQL** with **Prisma ORM**
- Database migrations in `prisma/migrations/`
- Prisma Client for type-safe database queries

## Authentication
- **NextAuth.js v4** with JWT strategy
- **bcrypt** for password hashing
- Credentials provider with email/username login
- Role-based access control (RBAC)

## UI & Styling
- **Tailwind CSS v4** for styling
- **Radix UI** components for accessible primitives
- **shadcn/ui** component library pattern
- **Lucide React** for icons
- **Framer Motion** for animations
- **class-variance-authority** for component variants

## Form Handling & Validation
- **React Hook Form** with **@hookform/resolvers**
- **Zod** for schema validation
- Form validation integrated with UI components

## File Storage & Email
- **Vercel Blob** for file uploads
- **Resend** for email services
- **@react-email/render** for email templates

## Development Tools
- **ESLint** with Next.js config
- **PostCSS** for CSS processing
- **Vercel Analytics** and **Speed Insights**

## Common Commands

```bash
# Development
npm run dev          # Start dev server with Turbopack
npm run build        # Production build with Turbopack
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npx prisma generate  # Generate Prisma client
npx prisma db push   # Push schema changes to database
npx prisma migrate dev # Create and apply migration
npx prisma studio    # Open Prisma Studio GUI

# Deployment
vercel deploy        # Deploy to Vercel
```

## Environment Variables Required
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - NextAuth.js secret key
- `NEXTAUTH_URL` - Application URL for NextAuth
- Additional Vercel Blob and Resend API keys as needed