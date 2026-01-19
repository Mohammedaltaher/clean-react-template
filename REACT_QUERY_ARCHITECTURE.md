# React Query Architecture

## ✅ All Data Fetching Uses React Query

This project follows a clean separation of concerns using **React Query (TanStack Query)** for all server state management.

## Architecture Pattern

```
┌─────────────────────────────────────────────────────────┐
│                      Components/Pages                    │
│  (UI Layer - Uses hooks, never calls services directly) │
└────────────────────┬────────────────────────────────────┘
                     │
                     ↓
┌─────────────────────────────────────────────────────────┐
│                    Custom Hooks                          │
│   (React Query Layer - useQuery, useMutation)           │
│   - useServices, useAvailability, useTenant, etc.       │
└────────────────────┬────────────────────────────────────┘
                     │
                     ↓
┌─────────────────────────────────────────────────────────┐
│                  Service Functions                       │
│        (API Layer - Pure async functions)                │
│   - serviceService, availabilityService, etc.           │
└────────────────────┬────────────────────────────────────┘
                     │
                     ↓
┌─────────────────────────────────────────────────────────┐
│                    Axios Instance                        │
│              (HTTP Client - api.ts)                      │
└─────────────────────────────────────────────────────────┘
```

## Directory Structure

```
src/
├── hooks/                      # React Query hooks
│   ├── useAvailability.ts     # Availability queries & mutations
│   ├── useServices.ts         # Services queries & mutations
│   ├── useTenant.ts           # Tenant queries & mutations
│   ├── useChat.ts             # Chat queries & mutations
│   └── useUsers.ts            # User queries & mutations
│
├── services/                   # API service functions
│   ├── api.ts                 # Axios instance with interceptors
│   ├── availabilityService.ts # Availability API calls
│   ├── serviceService.ts      # Services API calls
│   ├── tenantService.ts       # Tenant API calls
│   ├── chatService.ts         # Chat API calls
│   └── userService.ts         # User API calls
│
└── pages/                      # Pages using hooks
    └── dashboard/
        ├── services/
        │   ├── index.tsx      # Uses useServices hooks
        │   └── components/
        ├── availability/
        │   ├── index.tsx      # Uses useAvailability hooks
        │   └── components/
        └── ProfilePage.tsx    # Uses useTenant hooks
```

## Example: Services Feature

### 1. Service Layer (`services/serviceService.ts`)
```typescript
import { api } from './api'
import type { Service, CreateServiceRequest } from '@/types/service'

export const serviceService = {
  async getServicesByTenant(tenantId: string): Promise<Service[]> {
    const response = await api.get<Service[]>(`/services/tenant/${tenantId}`)
    return response.data
  },

  async createService(data: CreateServiceRequest): Promise<Service> {
    const response = await api.post<Service>('/services', data)
    return response.data
  },
}
```

### 2. Hooks Layer (`hooks/useServices.ts`)
```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { serviceService } from '@/services/serviceService'

export const useServices = (tenantId: string | undefined) => {
  return useQuery<Service[], Error>({
    queryKey: ['services', tenantId],
    queryFn: () => serviceService.getServicesByTenant(tenantId!),
    enabled: !!tenantId,
    staleTime: 1000 * 60 * 2, // 2 minutes
  })
}

export const useCreateService = (tenantId: string | undefined) => {
  const queryClient = useQueryClient()

  return useMutation<Service, Error, CreateServiceRequest>({
    mutationFn: serviceService.createService,
    onSuccess: () => {
      // Auto-refresh services list
      queryClient.invalidateQueries({ queryKey: ['services', tenantId] })
    },
  })
}
```

### 3. Component Layer (`pages/dashboard/services/index.tsx`)
```typescript
import { useServices, useCreateService } from '@/hooks/useServices'

export const ServicesPage = () => {
  const { user } = useAuth()

  // ✅ Use hooks - never call services directly
  const { data: services = [], isLoading } = useServices(user?.tenantId)
  const createMutation = useCreateService(user?.tenantId)

  const handleCreate = (data: CreateServiceRequest) => {
    createMutation.mutate(data, {
      onSuccess: () => closeModal(),
    })
  }

  return <div>...</div>
}
```

## Benefits of This Architecture

### 🎯 **Automatic Caching**
- Data is cached automatically
- No redundant API calls
- Stale-while-revalidate pattern

### 🔄 **Automatic Refetching**
- Background updates
- Window focus refetch
- Network reconnect refetch

### ⚡ **Optimistic Updates**
- UI updates immediately
- Rollback on error
- Better UX

### 🎨 **Loading & Error States**
- `isLoading`, `isError`, `isPending`
- Unified state management
- Easy to handle edge cases

### 🔧 **Cache Invalidation**
- Automatic after mutations
- Granular control with query keys
- Prevents stale data

## React Query Features Used

### Queries (GET requests)
```typescript
useQuery({
  queryKey: ['resource', id],        // Cache key
  queryFn: () => service.get(id),    // Fetch function
  enabled: !!id,                     // Conditional fetching
  staleTime: 1000 * 60 * 5,         // 5 minutes fresh
})
```

### Mutations (POST/PUT/DELETE)
```typescript
useMutation({
  mutationFn: service.create,        // API call
  onSuccess: () => {
    queryClient.invalidateQueries()  // Refresh related data
  },
})
```

### Cache Invalidation
```typescript
// Invalidate specific query
queryClient.invalidateQueries({ queryKey: ['services', tenantId] })

// Invalidate all services queries
queryClient.invalidateQueries({ queryKey: ['services'] })
```

## All Hooks

### Tenant Management
- `useTenant(tenantId)` - Get tenant profile
- `useUpdateTenant(tenantId)` - Update tenant

### Services Management
- `useServices(tenantId, activeOnly?)` - List services
- `useCreateService(tenantId)` - Create service
- `useUpdateService(tenantId)` - Update service
- `useDeleteService(tenantId)` - Delete service
- `useToggleServiceActive(tenantId)` - Toggle active status

### Availability Management
- `useAvailabilities(tenantId, staffId?)` - List availability
- `useCreateAvailability(tenantId)` - Create availability
- `useDeleteAvailability(tenantId)` - Delete availability

### User Management
- `useUsersByTenant(tenantId)` - List users by tenant
- `useCurrentUser(userId)` - Get current user

### Chat/Messages
- `useContacts()` - List contacts
- `useMessages(contactId)` - Get messages
- `useSendMessage()` - Send message
- `useMarkAsRead()` - Mark as read

## Query Client Configuration

Located in `src/lib/queryClient.ts`:

```typescript
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,        // 1 minute default
      retry: 1,                     // Retry failed requests once
      refetchOnWindowFocus: true,   // Refetch on tab focus
    },
  },
})
```

## Best Practices

### ✅ DO
- Always use custom hooks in components
- Use `enabled` option for conditional queries
- Set appropriate `staleTime` for each query
- Invalidate queries after mutations
- Use TypeScript for type safety

### ❌ DON'T
- Never call service functions directly from components
- Don't use `useEffect` for data fetching
- Don't manually manage loading/error states
- Don't forget to invalidate cache after mutations

## Testing React Query

```typescript
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { useServices } from '@/hooks/useServices'

test('fetches services', async () => {
  const queryClient = new QueryClient()
  const wrapper = ({ children }) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )

  const { result } = renderHook(() => useServices('tenant-1'), { wrapper })

  await waitFor(() => expect(result.current.isSuccess).toBe(true))
  expect(result.current.data).toHaveLength(3)
})
```

## DevTools

React Query DevTools are available in development:

```typescript
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <YourApp />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
```

---

**All data fetching in this application uses React Query** ✅

This ensures consistent, efficient, and maintainable data management throughout the application.
