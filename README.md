# Clean React Template

A React admin starter with runnable browser demos and service adapters for connecting your backend.

## Features

- ⚛️ **React 19** with TypeScript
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

- Node.js 22.13+ on the 22.x line, or Node.js 24 or later. CI and Docker use Node.js 24.

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Mohammedaltaher/clean-react-template.git
cd clean-react-template
```

2. Install dependencies:
```bash
npm ci
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Run the examples

Leave `VITE_API_BASE_URL` unset to run the examples with browser-local data.

| Route | Example |
| --- | --- |
| `/sample` | Public [shadcn-admin](https://github.com/satnaing/shadcn-admin) workspace with dashboards, Tasks, Users, Apps, Chats, and Settings. Sample changes are browser-local. |
| `/login`, `/register` | Sign-in, registration, session restoration, and protected-route redirects |
| `/dashboard` | Protected overview with sample metrics in demo mode |
| `/dashboard/users` | Search, add, edit, activate, deactivate, and delete team members. Business owners can use this screen in demo mode. Staff are redirected to the overview. |
| `/dashboard/profile` | View and edit the signed-in user's name, email, and phone |
| Any unknown path | Localized page with a link back home |

Sign in with **admin@example.test** and **demo-pass-123**. Registered and added demo accounts also use the shared demo password. Enter fictional information. Demo records are stored per browser and can be reset by clearing this site's storage.

## Connect a backend

Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL`. Restart Vite or rebuild for the setting to take effect. A configured API URL switches the app to real requests. For the Docker build, pass the same value with `--build-arg VITE_API_BASE_URL=https://your-api.example/api`.

| API route | Frontend contract |
| --- | --- |
| `POST /users/login` | Accepts `email` and `password`. Returns a session with `token` and `userId`. |
| `POST /users/register` | Example contract accepting `fullName`, `email`, and `password`. Returns the same session shape as login. Adapt it to your signup or invitation flow. |
| `GET /users/{id}` | Returns the current user's profile after sign-in and when opening the profile page. |
| `GET /users/tenant/{tenantId}` | Returns the tenant's user list. |
| `POST /users`, `PUT /users/{id}`, `DELETE /users/{id}` | Create, update, and delete users. The update endpoint also handles profile edits and active status. |
| `GET /dashboard/{tenantId}` | Returns the overview and revenue fields defined in `src/types/dashboard.ts`. |

See the request and response types in [userService.ts](src/services/userService.ts) and [dashboard.ts](src/types/dashboard.ts).

### Before using this in production

- Implement server-side authentication, session expiry and revocation, password recovery, and tenant and role checks on every protected endpoint. The UI's demo role check only illustrates navigation.
- Add persistent storage, data validation, and audit history for user and permission changes.
- Replace demo metrics with data from the backend and add the domain workflows your product requires.
- Add your product's terms, privacy, and support pages. Configure hosting, monitoring, and backups for the production services.

The [GitHub Actions workflow](.github/workflows/ci.yml) installs from the lockfile, runs lint, and builds on pushes and pull requests.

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

- **React 19** - UI library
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

The app demonstrates bearer-token authentication with:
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
- Arabic (default, RTL)
- English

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
