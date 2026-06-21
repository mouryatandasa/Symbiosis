# SkillSage — UI Audit & Full Application Build Plan

## 1. UI Audit: Extracted Design System

The following design tokens and patterns have been extracted from the **existing, approved** landing page and dashboard codebase. Every new page must conform to these findings exactly.

---

### 1.1 Color Palette

#### Primary Brand Colors (Landing Page + Candidate Dashboard)
| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| **Green-600** | `#16a34a` | `green-500` | Primary CTA buttons, default button `bg-green-600 hover:bg-green-700` |
| **Green-700** | `#15803d` | `green-400` | Headings, link text, accent text |
| **Green-800** | `#166534` | `green-300` | Section headings, sidebar text |
| **Green-100** | `#dcfce7` | `green-900` | Sidebar gradient, sidebar borders |
| **Green-50** | `#f0fdf4` | `gray-800` | Section backgrounds, light tint areas |

#### Secondary Brand Colors (HR/Recruiter Dashboard)
| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| **Purple-600** | `#9333ea` | `purple-400` | HR brand text, chart accents, decorative elements |
| **Purple-700** | `#7e22ce` | `purple-400` | HR dashboard headings |
| **Purple-100** | `#f3e8ff` | `purple-900/10` | HR stat card borders, decorative blurs |
| **Purple-500** | `#a855f7` | — | Notification badges, accent dots |

#### Neutral Surface Colors
| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| **White** | `#ffffff` | `gray-900` / `gray-950` | Card surfaces, dialog backgrounds |
| **Gray-100** | `#f3f4f6` | `#121212` | Page body background |
| **Gray-50** | `#f9fafb` | `gray-800` | Muted info blocks, date/time boxes |
| **Gray-200** | `#e5e7eb` | `gray-700` | Borders throughout |
| **Gray-800** | — | `#1f2937` | Dark mode card surfaces |
| **#eceeed** | `#eceeed` | — | Global body background (`globals.css`) |

#### Semantic Colors
| Token | Usage |
|-------|-------|
| `red-500` / `red-600` | Destructive button, logout, error alerts |
| `amber-500` | Medium priority indicators, sparkles |
| `emerald-600` | Success states, positive scores |
| `rose-600` | Poor/fail scores |
| `sky-600` | Mock test section icons |
| `violet-600` | AI chatbot icon |

---

### 1.2 Typography

| Property | Value |
|----------|-------|
| **Font Stack** | `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif` |
| **Google Font (imported)** | Poppins (imported but system-ui override applies via `*` selector) |
| **Dashboard Font** | `Inter` via `next/font/google` (used in layout) |
| **Hero H1** | `text-5xl md:text-6xl font-extrabold` |
| **Section H2** | `text-4xl font-bold` |
| **Subsection H2** | `text-3xl font-semibold` |
| **Card Title** | `text-2xl font-semibold` / `text-xl font-bold` / `text-lg` |
| **Stat Title** | `text-sm font-medium uppercase` |
| **Stat Value** | `text-3xl font-bold` / `text-3xl font-semibold` |
| **Body Text** | `text-lg md:text-xl` (hero) / `text-sm` (dashboard) |
| **Muted/Description** | `text-sm text-muted-foreground` / `text-gray-600 dark:text-gray-400` |
| **Small/Caption** | `text-xs` |

---

### 1.3 Spacing System (Tailwind defaults)

| Context | Values Used |
|---------|-------------|
| **Section Padding** | `py-24 px-6`, `py-20 px-6`, `py-32` |
| **Card Padding** | `p-6`, `p-8`, `p-4`, `p-5` |
| **Gap System** | `gap-4`, `gap-6`, `gap-10`, `gap-12` |
| **Dashboard Grid** | `grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6` |
| **Main Content Padding** | `p-6` (via `<main className="flex-1 p-6">`) |
| **Sidebar Width** | Min: `240px`, Max: `300px`, Collapsed: `72px` |

---

### 1.4 Border Radius

| Element | Radius |
|---------|--------|
| **Buttons (CTA)** | `rounded-full` (pill shape) |
| **Buttons (UI)** | `rounded-md` (default shadcn) |
| **Cards** | `rounded-lg` (shadcn default) / `rounded-xl` (dashboard) / `rounded-3xl` (stat cards) |
| **Stat Cards** | `rounded-3xl` |
| **Form Container** | `rounded-3xl` (login page) |
| **Nav Link Pills** | `rounded-full` / `rounded-lg` |
| **Sidebar Nav Items** | `rounded-md` / `rounded-lg` |
| **Modals/Dialogs** | `sm:rounded-lg` |
| **Avatar** | `rounded-full` |

---

### 1.5 Shadows

| Token | Value | Usage |
|-------|-------|-------|
| **shadow-sm** | Tailwind default | Stat cards |
| **shadow-md** | Tailwind default | Dashboard header, chart cards |
| **shadow-lg** | Tailwind default | Sidebar, mobile menu, hover states |
| **shadow-2xl** | Tailwind default | Login form card |
| **shadow-input** | `0px 2px 3px -1px rgba(0,0,0,0.1), 0px 1px 0px 0px rgba(25,28,33,0.02), 0px 0px 0px 1px rgba(25,28,33,0.08)` | Custom input shadow |
| **Hover elevation** | `hover:shadow-lg`, `hover:shadow-xl` | Card hover states |

---

### 1.6 Button Variants (from [button.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/components/ui/button.tsx))

| Variant | Light | Dark |
|---------|-------|------|
| **default** | `bg-green-600 text-white hover:bg-green-700` | `bg-green-500 hover:bg-green-600` |
| **destructive** | `bg-red-500 text-white hover:bg-red-600` | `bg-red-600 hover:bg-red-700` |
| **outline** | `border-green-300 bg-white text-green-700 hover:bg-green-50` | `border-green-600 text-green-300 hover:bg-green-800/30` |
| **secondary** | `bg-green-100 text-green-800 hover:bg-green-200` | `bg-green-800 text-green-100 hover:bg-green-700` |
| **ghost** | `bg-transparent text-green-700 hover:bg-green-50` | `text-green-300 hover:bg-green-800/40` |
| **link** | `text-green-700 underline-offset-4 hover:underline` | `text-green-300` |
| **Focus ring** | `ring-green-400` | Same |
| **Sizes** | `default: h-10 px-4`, `sm: h-9 px-3`, `lg: h-11 px-8`, `icon: h-10 w-10` | — |

**Additional Button Components:**
- [ShinyButton](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/components/magicui/shiny-button.tsx) — Animated shimmer mask effect, `rounded-full`
- [ShimmerButton](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/components/magicui/shimmer-button.tsx) — Animated conic-gradient border, `rounded-full`
- Inline CTA buttons: `bg-green-600 text-white font-semibold px-6 py-3 rounded-full shadow-md`

---

### 1.7 Card Styles

| Pattern | Classes |
|---------|---------|
| **Base Card** | `rounded-lg border bg-card text-card-foreground shadow-sm` |
| **Dashboard Stat Card** | `rounded-3xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-[#111827]` |
| **Feature Card** | `bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition` |
| **Pricing Card** | `bg-green-50 dark:bg-gray-800 rounded-xl p-8 shadow hover:shadow-lg transition` |
| **HR Stat Card** | `bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-purple-100 dark:border-purple-900/20 hover:shadow-lg` |
| **Chart Container** | `bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-purple-100 h-[350px]` |

---

### 1.8 Input Styles (from [input.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/components/ui/input.tsx))

- **Animated radial-gradient hover** using `framer-motion`
- Base: `h-10 bg-gray-50 dark:bg-zinc-800 text-black dark:text-white shadow-input rounded-md px-3 py-2 text-sm`
- Focus: `ring-[2px] ring-neutral-400 dark:ring-neutral-600`
- Wrapper: `p-[2px] rounded-lg` with motion radial gradient

---

### 1.9 Animation Patterns

| Pattern | Implementation |
|---------|---------------|
| **Framer Motion (Landing)** | `initial → animate` with `opacity: 0 → 1`, `y: 20 → 0`, `scale: 0.95 → 1` |
| **Scroll-triggered** | `whileInView` with `viewport={{ once: true }}`, stagger via `delay: i * 0.2` |
| **Button hover** | `whileHover={{ scale: 1.05 }}`, `whileTap={{ scale: 0.95 }}` |
| **Card hover** | `hover:shadow-lg`, `hover:-translate-y-1`, `hover:scale-[1.02]` |
| **Transition base** | `transition-all duration-300 ease-in-out` / `transition-colors duration-500` |
| **Sidebar transition** | `transition-all duration-300 ease-in-out` (width) / `duration-200` (HR sidebar) |
| **Dark mode toggle** | `transition-all duration-150` |
| **Input animation** | Radial gradient mask via `useMotionTemplate` |
| **ShinyButton** | Infinite `--x` loop spring animation |
| **ShimmerButton** | CSS conic-gradient rotation animation |

---

### 1.10 Layout Patterns

| Pattern | Details |
|---------|---------|
| **Landing Page** | Full-page sections, `max-w-7xl mx-auto`, gradient backgrounds |
| **Dashboard Layout** | Fixed sidebar + scrollable main content with fixed header |
| **Sidebar** | Fixed left, full height, resizable (`240–300px`), collapsible to `72px` |
| **Header** | Fixed top bar, width = `100% - sidebar`, green-themed |
| **Main Content** | `flex-1 p-6`, scrollable `overflow-y-auto` |
| **Grid System** | `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`, `max-w-6xl/7xl mx-auto` |
| **Dark Mode Background** | Dot-grid pattern: `radial-gradient(#ffffff20_1px,#000000_1px) bg-[size:20px_20px]` |
| **Dark Mode Toggle** | Custom pill toggle with animated knob (`translate-x-5`/`translate-x-0`) |

---

### 1.11 Existing Reusable Components (56 UI + 3 MagicUI + 10 Custom)

#### shadcn/ui Primitives (56 components in `src/components/ui/`)
Accordion, AlertDialog, Alert, Avatar, Badge, Breadcrumb, **Button**, Calendar, **Card**, Carousel, **Chart**, Checkbox, Collapsible, Command, ContextMenu, **Dialog**, Drawer, **DropdownMenu**, Form, HoverCard, **Input**, InputOTP, Label, Menubar, NavigationMenu, Pagination, Popover, **Progress**, RadioGroup, Resizable, ScrollArea, **Select**, Separator, Sheet, Sidebar, Skeleton, Slider, Sonner, Switch, **Table**, **Tabs**, Textarea, Toast, Toaster, ToggleGroup, Toggle, Tooltip

#### MagicUI Components (`src/components/magicui/`)
- **InteractiveHoverButton**, **ShimmerButton**, **ShinyButton**

#### Custom App Components (`src/components/`)
- **AppSidebar** — Candidate sidebar (green-themed)
- **HrSidebar** — Recruiter sidebar (purple/green-themed)
- **Header** — Dashboard top bar (green-themed)
- **DashboardHeader** — User dashboard sub-header (purple title, green actions)
- **HrDashboardHeader** — HR dashboard sub-header (identical structure)
- **Footer** — Landing page footer (CSS modules)
- **Navbar** — Landing page floating navbar
- **Loader** — Banter-style animated loader (styled-components)
- **Uploader** — File upload component
- **ThemeProvider** — next-themes wrapper

---

### 1.12 Theme Configuration

| Setting | Value |
|---------|-------|
| **Dark mode strategy** | `class` (Tailwind `darkMode: "class"`) |
| **CSS Variables** | `--background`, `--foreground` (via `tailwind.config.ts`) |
| **shadcn style** | `new-york` |
| **shadcn base color** | `zinc` |
| **Icon library** | `lucide-react` |
| **State management** | `zustand` |
| **Auth** | `@kinde-oss/kinde-auth-nextjs` + localStorage fallback |
| **Charts** | `recharts` |
| **Animations** | `framer-motion` / `motion` |
| **File uploads** | `uploadthing` |

---

### 1.13 Existing Pages Inventory

| Route | Status | Notes |
|-------|--------|-------|
| `/` | ✅ Complete | Landing page — **DO NOT TOUCH** |
| `/login` | ✅ Complete | Login form |
| `/signup` | ✅ Complete | Signup form |
| `/signup-choice` | ✅ Exists | Signup choice |
| `/about` | ✅ Exists | About page |
| `/contact` | ✅ Exists | Contact page |
| `/billing` | ✅ Exists | Billing page |
| `/upload-resume` | ✅ Exists | Resume upload |
| `/employer-onboarding` | ✅ Exists | Employer onboarding |
| `/u/dashboard` | ✅ Complete | Candidate dashboard (kanban + stats + chat) |
| `/u/resume` | ✅ Complete | Resume management |
| `/u/rank` | ✅ Complete | Candidate ranking |
| `/u/schedule` | ✅ Complete | Schedule management |
| `/u/settings` | ✅ Complete | Settings page |
| `/u/notifications` | ⬜ Placeholder | Just renders `<div>Notifications</div>` |
| `/u/profile` | ⬜ Placeholder | Just renders `<div>ProfilePage</div>` |
| `/u/support` | ⬜ Exists | Support page |
| `/h/dashboard` | ✅ Complete | HR dashboard (stats + charts + activity) |
| `/h/hire` | ✅ Complete | Hire page |
| `/h/rank` | ⬜ Exists | HR ranking |
| `/h/schedule` | ⬜ Exists | HR schedule |
| `/h/settings` | ⬜ Exists | HR settings |
| `/h/support` | ⬜ Exists | HR support |

---

## 2. User Review Required

> [!IMPORTANT]
> **Landing page is untouched.** All existing files in the landing page, existing components, and completed pages will NOT be modified. All new work strictly extends the codebase.

> [!WARNING]
> **Design system compliance:** Every new page will use ONLY the green/purple palette, the existing Tailwind config, the existing shadcn/ui primitives, and the existing layout shell (sidebar + header + main). No new design system or third-party UI library will be introduced.

---

## Open Questions

> [!IMPORTANT]
> **1. Admin Dashboard routing:** Should the Admin Dashboard be a new route group `(admin-dashboard)` with route prefix `/a/` (similar to `/u/` and `/h/`), or should it be nested under the HR dashboard? I'm proposing a new `/a/` prefix with its own sidebar.

> [!IMPORTANT]
> **2. Backend integration:** The backend has routers for `assessments`, `applications`, `ats`, `interviews`, `jobs`, `matching`, `messages`, `notifications`, `pipeline`, `resumes`, `skill_gap`, `users`, and `admin`. Should the new pages call the **real backend API** (e.g., `http://localhost:8000/api/...`), or should they use **mock data / localStorage** like the existing dashboard does? I'll proceed with mock data + clear API hook stubs so real integration is easy later.

> [!IMPORTANT]
> **3. Messaging implementation:** Should messaging be real-time (WebSocket) or polling-based? The existing codebase has no WebSocket setup. I'll build a mock messaging UI with a clear interface for future WebSocket integration.

---

## 3. Proposed Changes

The work is organized by feature area. Each section lists the new/modified files.

---

### Component: Candidate Dashboard — Fill Placeholder Pages

Summary: Build out the 2 placeholder pages (`notifications`, `profile`) under the existing `(user-dashboard)` layout.

#### [MODIFY] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(user-dashboard)/u/notifications/page.tsx)
- Full notifications page with notification list, filters (All/Unread/Read), notification cards with icons, timestamps, read/unread status, mark-as-read
- Uses: `Card`, `Badge`, `Button`, `Tabs` from existing UI components
- Colors: green-themed consistent with candidate sidebar

#### [MODIFY] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(user-dashboard)/u/profile/page.tsx)
- Full profile page with avatar, user info, resume summary, skills, experience timeline
- Edit profile dialog for updating info
- Uses: `Card`, `Avatar`, `Badge`, `Button`, `Input`, `Dialog`, `Progress` components
- Colors: green-themed

---

### Component: Recruiter Dashboard — Additional Pages

Summary: Build out placeholder/missing pages under the existing `(hr-dashboard)` layout.

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(hr-dashboard)/h/notifications/page.tsx)
- HR notifications page: application alerts, interview reminders, system updates
- Purple/green themed matching HR dashboard design language

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(hr-dashboard)/h/profile/page.tsx)
- HR profile with company info, recruiter details, team members

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(hr-dashboard)/h/candidates/page.tsx)
- Full candidate list with search, filter by status/skills/score, sortable table
- Uses: `Table`, `Badge`, `Input`, `Select`, `Button`, `Avatar`

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(hr-dashboard)/h/candidates/[id]/page.tsx)
- Individual candidate detail view: resume, score, skills radar, interview history, notes

---

### Component: Admin Dashboard (New Route Group)

Summary: Create a new `(admin-dashboard)` route group with `/a/` prefix, dedicated admin sidebar, and admin-specific pages.

#### [NEW] [layout.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(admin-dashboard)/a/layout.tsx)
- Admin layout mirroring the user/HR layout pattern (fixed sidebar + header + main)
- Uses Inter font, same dark mode background pattern

#### [NEW] [admin-sidebar.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/components/admin-sidebar.tsx)
- Admin sidebar with navigation: Dashboard, Users, Jobs, Applications, Reports, Settings
- Themed with a third accent color: **indigo/slate** for admin differentiation while using the same structural pattern and green accents

#### [NEW] [admin-dashboard-header.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/components/admin-dashboard-header.tsx)
- Admin header matching the existing dashboard header pattern

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(admin-dashboard)/a/dashboard/page.tsx)
- Admin dashboard: system stats (total users, total jobs, total applications, active interviews)
- Charts: user growth, application funnel, hiring pipeline
- Recent system activity feed

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(admin-dashboard)/a/users/page.tsx)
- User management table: all users, roles (candidate/recruiter/admin), status, actions (activate/deactivate/delete)
- Search + filter + pagination

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(admin-dashboard)/a/jobs/page.tsx)
- Job management: all posted jobs, status, applicant count, recruiter, actions
- Ability to approve/reject/feature jobs

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(admin-dashboard)/a/reports/page.tsx)
- System reports: hiring metrics, platform usage stats, charts

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(admin-dashboard)/a/settings/page.tsx)
- Admin system settings: platform config, email templates, API keys

---

### Component: ATS (Applicant Tracking System) Pages

Summary: Build ATS pipeline views for recruiters under the HR dashboard.

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(hr-dashboard)/h/ats/page.tsx)
- ATS pipeline Kanban board: columns for Applied → Screening → Interview → Offer → Hired → Rejected
- Drag-and-drop cards (reusing the existing drag pattern from user dashboard)
- Candidate cards with avatar, name, score, applied date
- Filters by job position, date range

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(hr-dashboard)/h/ats/pipeline/page.tsx)
- Pipeline analytics: conversion rates between stages, time-in-stage metrics
- Uses recharts (already installed)

---

### Component: Job Matching Pages

Summary: AI-powered job matching views for both candidates and recruiters.

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(user-dashboard)/u/jobs/page.tsx)
- Candidate job matching: list of matched jobs with match score percentage
- Job cards with company, title, match score, key matching skills, location, salary range
- Filter by match score, location, job type
- Apply button per job

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(user-dashboard)/u/jobs/[id]/page.tsx)
- Job detail view: full JD, skill match breakdown, gap analysis, one-click apply

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(hr-dashboard)/h/matching/page.tsx)
- Recruiter matching view: select a job → see ranked candidates with match scores
- Side-by-side comparison of candidate skills vs job requirements

---

### Component: Assessment Pages

Summary: Assessment/quiz system for candidate evaluation.

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(user-dashboard)/u/assessments/page.tsx)
- Candidate assessments list: available tests, completed tests, scores
- Test cards with title, duration, difficulty, status (pending/completed/expired)

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(user-dashboard)/u/assessments/[id]/page.tsx)
- Assessment taking view: multi-step quiz with progress bar, timer, question navigation
- Question types: MCQ, code snippets, short answer
- Uses: `RadioGroup`, `Button`, `Progress`, `Card`

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(user-dashboard)/u/assessments/[id]/results/page.tsx)
- Assessment results: score breakdown, correct/incorrect, time taken, recommendations

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(hr-dashboard)/h/assessments/page.tsx)
- Recruiter assessment management: create, assign, view results
- Assessment builder with question bank
- Results table by candidate with scores and status

---

### Component: Messaging Pages

Summary: In-app messaging between candidates and recruiters.

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(user-dashboard)/u/messages/page.tsx)
- Candidate messaging: conversation list (left panel) + active chat (right panel)
- Message bubbles with timestamps, read receipts
- Input with send button
- Responsive: full-screen chat on mobile

#### [NEW] [page.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/app/(hr-dashboard)/h/messages/page.tsx)
- Recruiter messaging: same layout, conversation list with candidate names + job positions
- Quick reply templates

---

### Component: Sidebar Updates

Summary: Add new navigation items to existing sidebars for the new pages.

#### [MODIFY] [app-sidebar.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/components/app-sidebar.tsx)
- Add links: Jobs (`/u/jobs`), Assessments (`/u/assessments`), Messages (`/u/messages`)

#### [MODIFY] [hr-sidebar.tsx](file:///c:/Users/mourya/OneDrive/Desktop/SYMBIOSIS/Resume-Screening-UI-Main/src/components/hr-sidebar.tsx)
- Add links: ATS (`/h/ats`), Candidates (`/h/candidates`), Matching (`/h/matching`), Assessments (`/h/assessments`), Messages (`/h/messages`), Notifications (`/h/notifications`)

---

## 4. Verification Plan

### Build Verification
- Run `npm run build` to ensure all TypeScript compiles without errors
- Run `npm run dev` and manually navigate to every new route

### Visual Verification
- Verify each page in both light and dark mode
- Verify responsive breakpoints (mobile, tablet, desktop)
- Confirm all new pages use the same sidebar + header shell
- Confirm color palette matches exactly (no foreign colors)

### Component Consistency
- Every `Button` uses the existing `buttonVariants` from `ui/button.tsx`
- Every `Card` uses the existing `Card` components
- Every `Table` uses the existing `Table` components
- Every `Dialog` uses the existing `Dialog` components
- All icons from `lucide-react` only

### Design System Compliance Checklist
- [ ] No new color values outside the documented palette
- [ ] No new font families
- [ ] No new spacing scale values
- [ ] All border-radius values from the documented set
- [ ] All shadows from the documented set
- [ ] Framer Motion animations match existing patterns
- [ ] Dark mode fully supported on all new pages
