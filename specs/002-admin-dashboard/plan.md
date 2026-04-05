# Implementation Plan: Admin Dashboard

**Branch**: `002-admin-dashboard` | **Date**: 2026-03-08 | **Spec**: spec.md

## Summary
Protected admin dashboard built on top of the existing Lomrah Next.js 14 site. Uses NextAuth.js v4 (credentials provider), Prisma v7 for DB, and shadcn/ui components.

## Technical Context

**Auth**: NextAuth.js v4 + JWT sessions + bcryptjs
**New Dependencies**: `next-auth`, `@auth/prisma-adapter`
**DB changes**: Add Admin, Service, BlogPost models; update ContactSubmission
**Guards**: Middleware token check for `/admin/*`

## Phase 8: Admin Dashboard Development

- **8.1** Update Prisma schema with new models (Admin, Service, BlogPost). Update ContactSubmission. Run migration.
- **8.2** Seed the database with an initial admin user (email: admin@lomrah.com, password: hashed).
- **8.3** Set up NextAuth.js with credentials provider in `lib/auth.ts`.
- **8.4** Create `app/api/auth/[...nextauth]/route.ts`.
- **8.5** Update `middleware.ts` to protect `/admin/*` (token check via NextAuth).
- **8.6** Create login page at `/admin/login`.
- **8.7** Create admin layout with sidebar at `app/admin/layout.tsx`.
- **8.8** Build admin dashboard home `app/admin/page.tsx` with stats cards.
- **8.9** Implement services management CRUD (API + pages).
- **8.10** Implement contact submissions management (API + pages).
- **8.11** Implement settings page (change password).
- **8.12** Implement stats API route.
- **8.13** Protect all admin API routes with session check.
- **8.14** Style everything with Tailwind/shadcn.
