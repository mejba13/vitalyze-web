# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Vitalyze is an AI-powered personal health companion landing page built with Next.js 15. The landing page serves as the primary marketing and conversion touchpoint for the Vitalyze mobile application.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Commands

```bash
pnpm dev          # Start development server (localhost:3000)
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout with fonts and metadata
│   ├── page.tsx        # Landing page entry point
│   └── globals.css     # Global styles and CSS variables
├── components/
│   └── sections/       # Page section components
│       ├── Navigation.tsx
│       ├── Hero.tsx
│       ├── Features.tsx
│       ├── HowItWorks.tsx
│       ├── Pricing.tsx
│       ├── Testimonials.tsx
│       ├── CTA.tsx
│       └── Footer.tsx
└── lib/
    ├── utils.ts        # cn() utility for class merging
    └── constants.ts    # Site config, nav links, features, pricing data
```

## Architecture

### Design System (globals.css)

CSS variables defined via Tailwind `@theme inline`:
- Colors: `--color-primary`, `--color-secondary`, `--color-accent`, etc.
- Typography: `--font-display` (Outfit), `--font-body` (DM Sans)

Custom utilities: `.gradient-text`, `.glass`, `.animated-gradient`, `.float`, `.card-lift`, `.dot-pattern`

### Component Pattern

All section components are client components (`"use client"`) using Framer Motion for scroll-triggered animations:
- Use `motion.div` with `variants` for staggered reveals
- `useInView` hook for scroll-triggered animations with `once: true`
- Easing: `[0.22, 1, 0.36, 1] as const` (easeOutExpo)

### Content Management

All text content, features, pricing plans, and testimonials are centralized in `src/lib/constants.ts`. Update content there rather than in components.

## Styling Conventions

- Mobile-first responsive design
- 8px grid spacing system (space-2 = 8px, space-4 = 16px, etc.)
- Tailwind classes with `cn()` utility for conditional styling
- Section padding: `py-28 lg:py-36` (112px mobile, 144px desktop)
- Max container width: `max-w-7xl` with `px-6 lg:px-8`

## Key Files for Common Changes

- **Update site metadata**: `src/app/layout.tsx`
- **Modify page sections**: `src/components/sections/`
- **Change colors/fonts**: `src/app/globals.css`
- **Update content/copy**: `src/lib/constants.ts`
