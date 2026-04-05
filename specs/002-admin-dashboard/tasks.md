# Tasks: 002-admin-dashboard

## Phase A: Database & Auth Setup

- [x] A01 Install next-auth + @auth/prisma-adapter
- [x] A02 Update prisma/schema.prisma (Admin, Service, BlogPost models; update ContactSubmission with read+updatedAt)
- [ ] A03 Run Prisma migration (requires DATABASE_URL in .env)
- [x] A04 Create prisma/seed.ts with initial admin user (bcrypt hash)
- [x] A05 Create lib/auth.ts (NextAuth config, credentials provider, JWT strategy)
- [x] A06 Create app/api/auth/[...nextauth]/route.ts

## Phase B: Middleware & Login

- [x] B01 Update middleware.ts to protect /admin/* routes (except /admin/login)
- [x] B02 Create app/admin/login/page.tsx (email + password form, NextAuth signIn)

## Phase C: Admin Shell

- [x] C01 Create app/admin/layout.tsx (sidebar, logout, nav links)
- [x] C02 Create app/admin/page.tsx (stats cards: services count, submissions count, unread count)
- [ ] C03 Create app/api/admin/stats/route.ts (stats embedded in dashboard page directly)

## Phase D: Services CRUD

- [x] D01 Create app/api/admin/services/route.ts (GET all, POST create)
- [x] D02 Create app/api/admin/services/[id]/route.ts (GET, PUT, DELETE)
- [x] D03 Create app/admin/services/page.tsx (table with edit/delete)
- [x] D04 Create app/admin/services/new/page.tsx
- [x] D05 Create app/admin/services/[id]/edit/page.tsx

## Phase E: Contact Submissions

- [x] E01 Create app/api/admin/contact/route.ts (GET all)
- [x] E02 Create app/api/admin/contact/[id]/route.ts (GET, DELETE, PATCH read)
- [x] E03 Create app/admin/contact/page.tsx (table, read/unread, delete)
- [x] E04 Create app/admin/contact/[id]/page.tsx (detail view)

## Phase F: Settings

- [x] F01 Create app/api/admin/change-password/route.ts
- [x] F02 Create app/admin/settings/page.tsx

## Phase G: Security

- [x] G01 Ensure all /api/admin/* routes verify session
- [ ] G02 Add rate limiting to /api/auth (login brute-force protection)
