# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project: Clean React Template

A modern, production-ready React application template with authentication, dashboard, internationalization, and best practices built-in.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:5173)
npm run dev

# Build for production (TypeScript check + Vite build)
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Format code
npm run format
```

## Architecture Overview

### Provider Hierarchy
The app uses a specific provider nesting order in `App.tsx` that must be maintained:
```
QueryClientProvider (TanStack Query)
  └── BrowserRouter (React Router)
      └── AuthProvider (Auth Context)
          └── AppRoutes
```

### Authentication Flow
- **AuthContext** (`src/context/AuthContext.tsx`) manages authentication state using React Context
- Auth state persists via localStorage through `src/utils/storage.ts`
- Auth tokens are stored as JWT and automatically attached to API requests via Axios interceptors
- 401 responses trigger automatic logout and redirect to `/login`

### API Layer
- **Axios instance** (`src/services/api.ts`) is pre-configured with:
  - Base URL from `VITE_API_BASE_URL` environment variable
  - Request interceptor: adds `Authorization: Bearer <token>` header
  - Response interceptor: handles 401 errors with automatic logout
- Service modules (e.g., `src/services/userService.ts`) use this configured Axios instance
- TanStack Query handles data fetching, caching, and state management

### Routing Architecture
Two layout types with different route protection:
- **MainLayout**: Standard app layout with navigation header, used for public and protected routes
- **AuthLayout**: Minimal centered layout for authentication pages

Route protection patterns:
- `<ProtectedRoute>`: Redirects to `/login` if not authenticated
- `<RedirectIfAuthenticated>`: Redirects to `/dashboard` if already logged in (prevents accessing login page when authenticated)

### Path Aliases
The `@/*` alias is configured to resolve to `./src/*` in both `vite.config.ts` and `tsconfig.json`. Always use `@/` imports for internal modules.

### UI Component System
- Uses shadcn/ui component architecture (Radix UI primitives)
- Tailwind utility classes with CSS variables for theming
- `cn()` utility (`src/utils/cn.ts`) for conditional class merging using `clsx` and `tailwind-merge`
- Theme colors defined as CSS custom properties in `src/index.css` with dark mode support
- **Mobile-First Design**: All components should be designed for mobile first, then enhanced with responsive breakpoints (`sm:`, `md:`, `lg:`, `xl:`)

### Brand Colors
The template uses a specific color schema that conveys trust, friendliness, and modern SaaS aesthetics:

**Primary Colors:**
- Teal Blue (`#009688`) - Primary brand color, buttons, highlights
- Deep Navy (`#1A237E`) - Headers, text, dashboard sidebar
- Bright Cyan (`#00BCD4`) - Accent color for CTAs, notifications

**Secondary/Accent Colors:**
- Lime Green (`#CDDC39`) - Success states, confirmations
- Amber (`#FFC107`) - Warnings, pending states
- Soft Grey (`#F5F5F5`) - Backgrounds, cards

**Text Colors:**
- Primary: `#212121`
- Secondary: `#616161`
- Disabled/Light: `#BDBDBD`

When implementing new UI components, use these colors to maintain brand consistency. Configure them as CSS custom properties in `src/index.css` for easy theme management.

### Responsive Design Philosophy
This template follows a **mobile-first** approach:
- Base styles are written for mobile devices (320px+)
- Responsive breakpoints enhance the experience progressively:
  - `sm:` - Small tablets (640px+)
  - `md:` - Tablets (768px+)
  - `lg:` - Laptops (1024px+)
  - `xl:` - Desktops (1280px+)
- Touch-friendly interface: Minimum 44x44px touch targets
- Flexible layouts using CSS Grid and Flexbox
- Images and media are responsive by default (`w-full`, `max-w-*`)
- Font sizes scale progressively (e.g., `text-sm sm:text-base md:text-lg`)
- Spacing adapts to screen size (e.g., `gap-4 sm:gap-6 md:gap-8`)

**Example Pattern:**
```tsx
// Mobile first: base classes for mobile
<div className="px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20">
  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
    Mobile First Heading
  </h1>
</div>
```

### State Management Strategy
- **Server state**: TanStack Query (configured in `src/lib/queryClient.ts`)
- **Auth state**: React Context (`src/context/AuthContext.tsx`)
- **Local state**: React useState hooks
- No global state management library (Redux/Zustand) is used

## Environment Variables

Create `.env` file with:
```
VITE_API_BASE_URL=http://localhost:3000/api
```

Vite environment variables must be prefixed with `VITE_` to be exposed to the client.
