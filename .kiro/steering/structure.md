# Project Structure

## Root Configuration
- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration with path aliases (`@/*` → `./src/*`)
- `next.config.ts` - Next.js configuration (ESLint/TS errors ignored for builds)
- `prisma/schema.prisma` - Database schema definition
- `vercel.json` - Vercel deployment configuration

## Source Directory (`src/`)

### App Router (`src/app/`)
Next.js 15 App Router with role-based route organization:

- `/admin/*` - Admin dashboard, user management, sections, applicant review
- `/applicant/portal/*` - Applicant application submission and status tracking
- `/parent/*` - Parent dashboard, student monitoring, alerts, schedules
- `/student/*` - Student dashboard, assignments, quizzes, grades, materials, schedule
- `/teacher/*` - Teacher dashboard, class management, assignments, attendance, gradebook
- `/login` & `/signup` - Authentication pages
- `/api/*` - API routes organized by role and feature

### API Routes (`src/app/api/`)
RESTful API endpoints following role-based structure:

- `/api/admin/*` - Admin operations (users, sections, applicants, students, parents)
- `/api/teacher/*` - Teacher operations (announcements, assignments)
- `/api/student/*` - Student operations (assignment submissions)
- `/api/parent/*` - Parent operations (alerts)
- `/api/auth/[...nextauth]` - NextAuth.js authentication
- `/api/[resource]/*` - Shared resources (assignments, attendance, grades, quizzes, materials)

### Components (`src/components/`)
Organized by role and feature:

- `ui/` - Reusable UI primitives (shadcn/ui pattern): buttons, cards, dialogs, forms, tables
- `admin/` - Admin-specific components (user management, sections)
- `applicant/` - Applicant navigation and forms
- `parent/dashboard/` - Parent dashboard widgets (alerts, attendance, assignments, schedules)
- `student/dashboard/` - Student dashboard components (assignments, classes, materials, subjects)
- `teacher/` - Teacher components (assignments, attendance, gradebook)
- `providers/` - Context providers (auth-provider)
- Shared navigation components: `AdminNav`, `StudentNav`, `TeacherNav`, `LogoutButton`, `Footer`

### Libraries (`src/lib/`)
Core utilities and configurations:

- `auth.ts` - NextAuth configuration with Prisma adapter
- `prisma.ts` - Prisma client singleton
- `session.ts` - Session management utilities
- `utils.ts` - Utility functions (cn for className merging)
- `validators.ts` - Zod validation schemas
- `idGenerator.ts` - Custom ID generation logic
- `alert-service.ts` - Alert system for parent notifications

## Key Patterns

### Route Organization
- Role-based folders: `/[role]/[feature]/[action]`
- Dynamic routes: `[id]`, `[classId]`, `[assignmentId]`, etc.
- Nested layouts for consistent navigation per role

### Component Patterns
- Server Components by default (Next.js 15)
- Client Components marked with `"use client"` directive
- Form components use React Hook Form + Zod validation
- UI components follow shadcn/ui variant pattern with CVA

### API Route Pattern
```typescript
// GET, POST, PUT, DELETE handlers
export async function GET(request: Request) { }
export async function POST(request: Request) { }
```

### Database Access
- Always use `prisma` singleton from `@/lib/prisma`
- Include relations with `include` option
- Use Prisma enums for type safety (Role, Gender, AttendanceStatus, etc.)

### Authentication
- Protected routes check session via `getServerSession(authOptions)`
- Role-based access control in API routes
- Session includes user role for authorization

### File Uploads
- Files stored in `public/uploads/`
- Vercel Blob for production file storage
- Upload API at `/api/upload`

## Naming Conventions
- Files: kebab-case for routes, PascalCase for components
- Components: PascalCase (e.g., `StudentNav.tsx`)
- API routes: lowercase with hyphens (e.g., `assignment-submissions`)
- Database fields: snake_case in Prisma schema, camelCase in TypeScript