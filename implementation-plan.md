# Personal Website — Implementation Plan

A comprehensive, dark & sleek personal website with a floating taskbar navigation. The site features six sections — **Hero**, **Portfolio**, **About**, **Resume**, **Blog**, and **Contact** — all on a single page with smooth scroll navigation and premium micro-animations.

## User Review Required

> [!IMPORTANT]
> **Placeholder Content**: The site will be built with realistic placeholder content (dummy project names, lorem text, etc.). You can swap in your real info afterwards — or let me know your details upfront and I'll personalize it from the start.

> [!IMPORTANT]
> **Blog Section**: The blog will be static cards linking to `#` for now. If you want a working blog with actual post pages, we'd need to expand the scope (e.g., use Astro or a CMS). Let me know if you'd prefer that.

## Open Questions

> [!NOTE]
> - **Your name / initials** — for the logo and hero section. (I'll use "JD" / "John Doe" as placeholders if not provided.)
> - **Profile photo** — Do you have one, or should I generate a stylized avatar placeholder?
> - **Color accent preference** — I'm going with **Carbon Mint (#00FFC2)** for the glowing accent. Want a different vibe? (Cyan, Electric Violet, Coral, etc.)

---

## Design System

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#0A0A0F` | Page background |
| `--bg-surface` | `#1A1A2E` | Cards, sections |
| `--bg-elevated` | `#222233` | Navbar, modals |
| `--text-primary` | `#E0E0E0` | Headings, body |
| `--text-secondary` | `#8B8B9A` | Labels, captions |
| `--accent` | `#00FFC2` | CTAs, active states, glow |
| `--accent-hover` | `#00E6AE` | Hover variant |
| `--border` | `rgba(255,255,255,0.08)` | Subtle dividers |
| `--glass-bg` | `rgba(255,255,255,0.05)` | Glassmorphism fills |

### Typography

| Role | Font | Weight |
|---|---|---|
| Headings | **Syne** | 700–800 |
| Body | **Inter** | 400–500 |
| Monospace | **JetBrains Mono** | 400 |

Loaded via Google Fonts CDN.

### Effects

- **Glassmorphism**: `backdrop-filter: blur(12px)` + semi-transparent bg + subtle border
- **Glow accents**: Layered `box-shadow` with accent color at low opacity
- **Hover lift**: `translateY(-4px)` + shadow increase on cards
- **Glow text**: Layered `text-shadow` for hero headline accent word

---

## Tech Stack

| Tool | Purpose |
|---|---|
| **Vite** (vanilla template) | Dev server, bundling, HMR |
| **Vanilla HTML/CSS/JS** | No framework overhead |
| **GSAP + ScrollTrigger** | Scroll-driven animations, staggered reveals |
| **Lenis** | Smooth momentum scrolling |

---

## Proposed Changes

### Project Setup

#### [NEW] Project scaffolding via Vite

```
Desktop/Projects/websites/personal-website/
├── index.html                 # Single-page entry
├── package.json
├── vite.config.js
├── public/
│   └── images/                # Project thumbnails, avatar
└── src/
    ├── main.js                # App entry — init nav, animations, scroll
    ├── styles/
    │   ├── base.css           # Reset, CSS variables, typography, utilities
    │   ├── nav.css            # Floating pill taskbar
    │   ├── hero.css           # Hero / landing section
    │   ├── portfolio.css      # Bento-style project grid
    │   ├── about.css          # Bio split-layout + skill tags
    │   ├── resume.css         # Timeline layout
    │   ├── blog.css           # Blog card grid
    │   ├── contact.css        # Contact form + info
    │   └── animations.css     # Keyframes, scroll-reveal classes
    └── js/
        ├── navigation.js      # Active link tracking, smooth scroll to sections
        └── animations.js      # GSAP ScrollTrigger setup, staggered reveals
```

---

### Navigation — Floating Pill Taskbar

#### [NEW] [nav.css](file:///C:/Users/14088/Desktop/Projects/websites/personal-website/src/styles/nav.css)
#### [NEW] [navigation.js](file:///C:/Users/14088/Desktop/Projects/websites/personal-website/src/js/navigation.js)

- **Fixed bottom bar** (desktop), centered pill shape with `border-radius: 999px`
- Glassmorphism background (`backdrop-filter: blur(16px)`)
- Links: Home · Portfolio · About · Resume · Blog · Contact
- **Active state**: Accent background glow + lighter text color
- **Scroll spy**: `IntersectionObserver` tracks which section is in view and updates active link
- **Mobile**: Collapses to icon-only mode or hamburger at small breakpoints

---

### Section 1 — Hero / Landing

#### [NEW] [hero.css](file:///C:/Users/14088/Desktop/Projects/websites/personal-website/src/styles/hero.css)

- Full viewport height (`100vh`), centered content
- **Headline**: Large Syne text with one accent word using glow `text-shadow`
- **Subtitle**: Brief tagline in Inter
- **CTA buttons**: "View My Work" (accent glow) + "Get in Touch" (ghost/outline)
- **Background**: Subtle animated gradient mesh or floating particles (CSS-only or lightweight canvas)
- **Entry animation**: GSAP staggered reveal — headline chars, then subtitle, then CTAs

---

### Section 2 — Portfolio / Projects

#### [NEW] [portfolio.css](file:///C:/Users/14088/Desktop/Projects/websites/personal-website/src/styles/portfolio.css)

- **Filter tabs**: All · Web · Mobile · Design — animated underline indicator
- **Bento grid**: CSS Grid with `auto-fill, minmax(320px, 1fr)`, featured items span 2 columns
- **Project cards**: Glassmorphism card with thumbnail, title, tech tags (pill badges), description
- **Hover**: Scale 1.02, glow border, overlay with "View Project →" link
- **Scroll animation**: Staggered card entrance via GSAP (0.15s delay between cards)
- 6 placeholder projects with generated thumbnail images

---

### Section 3 — About / Bio / Skills

#### [NEW] [about.css](file:///C:/Users/14088/Desktop/Projects/websites/personal-website/src/styles/about.css)

- **Split layout**: 2 columns on desktop, stacked on mobile
  - Left: Avatar/photo + social icon links (GitHub, LinkedIn, Twitter)
  - Right: Bio paragraphs, personality-driven writing
- **Skills**: Tag pills grouped by category (Languages, Frameworks, Tools) with subtle glow on hover
- Alternatively: Bento-grid "about tiles" (fun facts, location, tools, interests)
- **Scroll animation**: Fade-in-up for each element

---

### Section 4 — Resume / Experience

#### [NEW] [resume.css](file:///C:/Users/14088/Desktop/Projects/websites/personal-website/src/styles/resume.css)

- **"Download PDF" button** at top with accent glow
- **Vertical timeline**: Center line with alternating left/right entries
  - Each entry: Company logo placeholder, Role, Date Range, 2–3 bullet achievements
  - Timeline line "draws" itself as user scrolls (GSAP `drawSVG` or height animation)
  - Entries fade in when scrolled into view
- **Education**: Similar timeline or simple card grid below experience
- **Skills summary**: Grouped tag pills

---

### Section 5 — Blog

#### [NEW] [blog.css](file:///C:/Users/14088/Desktop/Projects/websites/personal-website/src/styles/blog.css)

- **Featured post**: Full-width hero card at top (large image, title, excerpt)
- **Card grid**: 3 columns on desktop, 1 on mobile
  - Each card: Thumbnail, category tag, title, 2-line excerpt, date, read time
- **Hover**: Lift effect + shadow increase
- 4–6 placeholder blog posts
- "View All Posts →" link at bottom

---

### Section 6 — Contact

#### [NEW] [contact.css](file:///C:/Users/14088/Desktop/Projects/websites/personal-website/src/styles/contact.css)

- **Split layout**:
  - Left: Glassmorphism form card — Name, Email, Message inputs + Submit button
  - Right: Direct contact info, email, location, social links with hover icon animations
- **Input styling**: Dark bg, subtle border, accent glow on focus
- **Submit button**: Accent color, glow pulse, loading spinner state
- Form submission: `mailto:` link or placeholder handler (no backend)

---

### Animations & Smooth Scroll

#### [NEW] [animations.css](file:///C:/Users/14088/Desktop/Projects/websites/personal-website/src/styles/animations.css)
#### [NEW] [animations.js](file:///C:/Users/14088/Desktop/Projects/websites/personal-website/src/js/animations.js)

- **Lenis**: Smooth momentum scrolling across entire page
- **GSAP ScrollTrigger**: Scroll-driven reveal for every section
  - Fade-up entrance (opacity 0 → 1, translateY 30px → 0)
  - Staggered children (cards, timeline entries, skill tags)
- **CSS keyframes**: Pulse glow on accent dots, gradient background animation
- **`prefers-reduced-motion`**: All animations wrapped in media query check — falls back to instant display

---

### Responsive Design

- **Desktop** (≥1024px): Full multi-column layouts, bottom pill taskbar
- **Tablet** (768–1023px): 2-column grids, adjusted spacing
- **Mobile** (≤767px): Single column, stacked sections, compact taskbar (icons only or hamburger)
- Fluid typography using `clamp()` for headings

---

## Verification Plan

### Automated Tests
```bash
npm run build    # Verify production build succeeds
npm run preview  # Verify production preview runs
```

### Manual Verification
- Launch dev server (`npm run dev`) and visually test all 6 sections
- Test responsive layouts at 1440px, 1024px, 768px, 375px breakpoints
- Verify smooth scroll and nav active-state tracking
- Verify all animations trigger correctly on scroll
- Test keyboard navigation and focus states
- Confirm no horizontal overflow / layout breaks
