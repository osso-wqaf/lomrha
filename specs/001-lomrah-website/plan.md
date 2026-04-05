# Implementation Plan: Lomrah Website

**Branch**: `001-lomrah-website` | **Date**: 2026-03-06 | **Spec**: spec.md

## Summary
Full Lomrah company website built with Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Prisma + PostgreSQL. Covers marketing pages, contact form with API, security hardening, and deployment.

## Technical Context

**Language/Version**: TypeScript / Node.js 20
**Primary Dependencies**: Next.js 14, Tailwind CSS, shadcn/ui, Prisma, Zod, react-hook-form, Resend, bcryptjs, lucide-react
**Storage**: PostgreSQL (Vercel Postgres or Supabase)
**Testing**: Manual + Lighthouse CI
**Target Platform**: Vercel (frontend) + Render (backend if separate)
**Project Type**: web-service / marketing site
**Performance Goals**: >90 Lighthouse score mobile + desktop
**Constraints**: WCAG 2.1 AA, OWASP Top 10 compliance, HTTPS only
**Scale/Scope**: Marketing site + contact form + optional blog

## Constitution Check

- [x] Next.js 14 + TypeScript ✅
- [x] Tailwind CSS + shadcn/ui ✅
- [x] Prisma + PostgreSQL ✅
- [x] Zod input validation ✅
- [x] Security headers via Next.js middleware ✅
- [x] Rate limiting on API routes ✅
- [x] bcrypt for password hashing (if auth added later) ✅
- [x] Inter font, #0F172A primary, #3B82F6 secondary ✅
- [x] >90 Lighthouse score target ✅
- [x] WCAG 2.1 AA contrast compliance ✅

## Project Structure

```text
/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # Home
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── services/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   └── api/
│       └── contact/route.ts
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── home/
│       ├── Hero.tsx
│       ├── ServicesGrid.tsx
│       ├── WhyUs.tsx
│       ├── Testimonials.tsx
│       └── CTA.tsx
├── lib/
│   ├── prisma.ts
│   └── services-data.ts
├── prisma/
│   └── schema.prisma
├── middleware.ts
├── .env.example
└── public/
```

## Phase 1: Project Setup & Core Infrastructure
- Initialize Next.js project with TypeScript, Tailwind, ESLint.
- Set up folder structure: /app, /components, /lib, /styles, /public.
- Install shadcn/ui and configure theme (colors match constitution).
- Set up environment variables.
- Configure Prisma with PostgreSQL (connection, schema).
- Create basic layout (Header, Footer) with placeholder navigation.

## Phase 2: Home Page
- Build Hero component with responsive design.
- Create Services card grid component.
- Build Why Choose Us section.
- Add Testimonials carousel (static for now).
- Add CTA section.
- Ensure all links work (even if pages not built yet).

## Phase 3: Services Pages
- Create a reusable layout for service pages.
- Build Web Development page with content.
- Build AI Solutions page.
- Build n8n Automation page.
- Build Web App Security page.
- Add navigation from Services overview to each.

## Phase 4: About & Contact Pages
- Build About Us page (static content).
- Build Contact page with form.
- Implement form handling API route (server validation, DB storage, email notification).

## Phase 5: Security & Performance
- Implement security headers (Next.js middleware).
- Add rate limiting to API routes.
- Optimize images, run Lighthouse, fix issues.

## Phase 6: Deployment
- Push to GitHub.
- Connect to Vercel.
- Set up custom domain (lomrah.com).
- Test all pages, forms, links.
