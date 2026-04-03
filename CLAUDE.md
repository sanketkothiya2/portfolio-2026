# Sanket Kothiya - Portfolio 2026

## Project Overview
Modern, next-gen 3D portfolio website for **Sanket Kothiya** — Full Stack Developer with 4+ years of experience. Built with cutting-edge frontend technologies for maximum visual impact.

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **3D Graphics**: Three.js + React Three Fiber + Drei
- **Animations**: Framer Motion (parallax, scroll-triggered, page transitions)
- **Styling**: Tailwind CSS v4 + custom CSS
- **Dark Mode**: next-themes (dark-first design)
- **Contact**: EmailJS (real email: sanketkothiya1309@gmail.com)
- **Fonts**: Inter + JetBrains Mono (code aesthetic)
- **Deployment**: Vercel-ready

## Design Philosophy
- **Dark-first**: Deep navy/charcoal base with cyan/purple accent gradients
- **3D immersive**: Floating geometry, particle fields, interactive 3D elements
- **Parallax scrolling**: Multi-layer depth on every section
- **Glass morphism**: Frosted glass cards with subtle borders
- **Micro-interactions**: Hover effects, magnetic buttons, cursor trails
- **Clean typography**: Large bold headings, readable body text

## Color Palette
- Background: `#0a0a0f` (deep dark), `#111827` (card dark)
- Primary Accent: `#06b6d4` (cyan-500)
- Secondary Accent: `#8b5cf6` (violet-500)
- Gradient: cyan-500 → violet-500
- Text: `#f8fafc` (slate-50), `#94a3b8` (slate-400)
- Glass: `rgba(255,255,255,0.05)` with backdrop-blur

## Sections
1. **Hero** — 3D particle/geometry background, name, title, CTA buttons
2. **About** — Parallax bio section with floating elements
3. **Skills** — 3D rotating tech sphere or animated skill cards
4. **Experience** — Animated timeline (Accenture, Cognizant)
5. **Projects** — 3D tilt cards with hover effects
6. **Contact** — Working email form + real contact info
7. **Footer** — Social links, copyright

## Contact Information (Real)
- Email: sanketkothiya1309@gmail.com
- Phone: +1 (226) 975-7452
- Location: Windsor, ON, Canada
- LinkedIn: linkedin.com/in/sanket-kothiya

## Conventions
- Use TypeScript throughout
- Components in `src/components/sections/` and `src/components/ui/`
- 3D components in `src/components/3d/`
- Data files in `src/data/`
- Use `"use client"` only where needed (Three.js, Framer Motion components)
- Keep bundle size in check — lazy load 3D components
