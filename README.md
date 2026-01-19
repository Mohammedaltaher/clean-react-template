# Clean React Template

A modern, production-ready React application template with authentication, dashboard, internationalization, and best practices built-in.

## Features

- ⚛️ **React 18** with TypeScript
- 🎨 **Tailwind CSS** for styling
- 🔐 **Authentication** system with JWT
- 📊 **Dashboard** layout with sidebar navigation
- 🌍 **Internationalization** (i18n) - English & Arabic support
- 🔄 **React Query** for data fetching and state management
- 🧩 **UI Components** built with Radix UI primitives
- 📱 **Responsive** design
- 🚀 **Vite** for fast development and building
- 🎯 **TypeScript** for type safety

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd clean-react-template
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── dashboard/      # Dashboard-specific components
│   └── ui/            # Base UI components (shadcn/ui)
├── context/            # React Context providers
├── hooks/              # Custom React hooks
├── i18n/               # Internationalization config and locales
├── layouts/            # Layout components
├── pages/              # Page components
│   ├── auth/          # Authentication pages
│   └── dashboard/     # Dashboard pages
├── services/           # API service functions
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Customization

### Changing the App Name

1. Update `src/i18n/locales/en.json` and `src/i18n/locales/ar.json`:
   - Change `common.appName` to your app name

2. Update the logo/icon in:
   - `src/pages/auth/LoginPage.tsx`
   - `src/pages/auth/RegisterPage.tsx`
   - `src/components/dashboard/DashboardSidebar.tsx`
   - `src/pages/LandingPage.tsx`

### Adding New Pages

1. Create your page component in `src/pages/`
2. Add the route in `src/App.tsx`
3. Add navigation items in `src/components/dashboard/DashboardSidebar.tsx` if needed
4. Add translations in `src/i18n/locales/`

### Styling

The project uses Tailwind CSS. Customize colors in `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      'teal-blue': '#009688',
      'deep-navy': '#1A237E',
      // ... add your colors
    }
  }
}
```

## Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **TanStack Query** - Data fetching
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible UI primitives
- **i18next** - Internationalization
- **Axios** - HTTP client

## Architecture

### Authentication

The app uses JWT-based authentication with:
- Login/Register pages
- Protected routes
- Auth context for global state
- Token storage in localStorage

### State Management

- **React Query** for server state
- **React Context** for global client state (auth)
- **Local state** with useState for component-specific state

### API Integration

API calls are centralized in `src/services/`:
- `api.ts` - Axios instance with interceptors
- Service files for different domains (users, dashboard, etc.)

## Internationalization

The template supports multiple languages:
- English (default)
- Arabic (RTL support)

Add new languages by:
1. Creating a new locale file in `src/i18n/locales/`
2. Adding it to `src/i18n/config.ts`

## Building for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## Docker Support

The project includes Docker configuration:
- `Dockerfile` - Production Docker image
- `docker-compose.prod.yml` - Docker Compose for production
- `nginx.conf` - Nginx configuration

## License

[Your License Here]

## Support

For questions or issues, please open an issue on GitHub.
