# Tasks: 001-lomrah-website

## Phase 1: Project Setup

- [x] T001 [P] Initialize Next.js 14 app in project root with TypeScript, Tailwind, ESLint, App Router
- [x] T002 [P] Install additional dependencies: zod, react-hook-form, @hookform/resolvers, lucide-react, @prisma/client, prisma, resend, bcryptjs, @types/bcryptjs, @upstash/ratelimit, @upstash/redis
- [x] T003 Configure Tailwind with custom colors (#0F172A primary, #3B82F6 secondary) and Inter font
- [x] T004 Initialize shadcn/ui and add required components (button, card, input, textarea, label, navigation-menu)
- [x] T005 Create .env.example with all required environment variables
- [x] T006 Initialize Prisma, define ContactSubmission model in schema.prisma, create lib/prisma.ts singleton
- [x] T007 Create lib/services-data.ts with service content map (4 services)

## Phase 2: Layout

- [x] T008 Create components/layout/Header.tsx (logo, nav links, CTA button)
- [x] T009 Create components/layout/Footer.tsx (logo, links, social icons, copyright)
- [x] T010 Update app/layout.tsx with Header, Footer, Inter font, metadata, and global styles

## Phase 3: Home Page

- [x] T011 [P] Create components/home/Hero.tsx (headline, subheadline, dual CTA buttons, gradient bg)
- [x] T012 [P] Create components/home/ServicesGrid.tsx (4 cards with icons, titles, descriptions, links)
- [x] T013 [P] Create components/home/WhyUs.tsx (3 points: Expert Team, Security First, Tailored Solutions)
- [x] T014 [P] Create components/home/Testimonials.tsx (static testimonial cards)
- [x] T015 [P] Create components/home/CTA.tsx (full-width CTA band with button)
- [x] T016 Assemble app/page.tsx with all home sections

## Phase 4: Services Pages

- [x] T017 Create app/services/page.tsx (services overview with ServicesGrid)
- [x] T018 Create app/services/[slug]/page.tsx (dynamic service page from services-data)

## Phase 5: About & Contact

- [x] T019 Create app/about/page.tsx (story, mission, team placeholders)
- [x] T020 Create app/contact/page.tsx with react-hook-form + Zod client validation
- [x] T021 Create app/api/contact/route.ts (Zod server validation, Prisma DB save, Resend email)

## Phase 6: Security & Middleware

- [x] T022 Create middleware.ts with security headers (CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy)
- [x] T023 Add rate limiting to app/api/contact/route.ts (in-memory; swap to @upstash/ratelimit in production)

## Phase 7: Polish

- [x] T024 Add not-found.tsx (404 page)
- [x] T025 Add loading.tsx skeletons for key routes
- [x] T026 Verify all internal links resolve correctly
- [x] T027 Add next.config.mjs with security headers and image domains config
