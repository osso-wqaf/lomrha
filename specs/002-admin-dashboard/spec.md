# Feature Specification: Admin Dashboard

**Feature Branch**: `002-admin-dashboard`
**Created**: 2026-03-08
**Status**: Approved

## Overview
A protected admin dashboard allowing Lomrah staff to manage services, view contact submissions, and update settings. Authentication via NextAuth.js credentials provider with bcrypt-hashed passwords.

## Site Structure (Admin)
- `/admin/login` — Login page (public)
- `/admin` — Dashboard home (stats cards)
- `/admin/services` — Services list
- `/admin/services/new` — Create service
- `/admin/services/[id]/edit` — Edit service
- `/admin/contact` — Contact submissions list
- `/admin/contact/[id]` — Submission detail
- `/admin/settings` — Change password

## Auth
- NextAuth.js v4 with Credentials provider
- Passwords hashed with bcryptjs
- Session stored as JWT
- Middleware guards all `/admin/*` except `/admin/login`

## Database Models

```prisma
model Admin {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("admins")
}

model Service {
  id           String   @id @default(cuid())
  slug         String   @unique
  title        String
  tagline      String
  description  String
  icon         String
  offerings    String[]
  benefits     String[]
  technologies String[]
  caseStudy    String
  order        Int      @default(0)
  published    Boolean  @default(true)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  @@map("services")
}

model BlogPost {
  id          String    @id @default(cuid())
  slug        String    @unique
  title       String
  excerpt     String
  content     String
  published   Boolean   @default(false)
  publishedAt DateTime?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@map("blog_posts")
}
```

Update `ContactSubmission` to add `read` and `updatedAt` fields.

## API Routes
- `POST /api/auth/[...nextauth]` — NextAuth handler
- `GET/POST /api/admin/services` — List / create
- `GET/PUT/DELETE /api/admin/services/[id]` — Single service ops
- `GET /api/admin/contact` — List submissions
- `GET/DELETE/PATCH /api/admin/contact/[id]` — Single submission ops
- `POST /api/admin/change-password` — Update admin password
- `GET /api/admin/stats` — Dashboard stats

## Security
- All `/api/admin/*` routes verify session via `getServerSession`
- Rate limiting on login endpoint
- CSRF handled by NextAuth
- Input validated with Zod on all POST/PUT routes
