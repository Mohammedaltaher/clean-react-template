import { useEffect, useState } from 'react'
import {
  Bell,
  CircleHelp,
  LayoutDashboard,
  ListTodo,
  MessagesSquare,
  Monitor,
  Package,
  Palette,
  Settings,
  UserCog,
  Users,
  Wrench,
} from 'lucide-react'

export const mainLinks = [
  { label: 'Dashboard', to: '/sample', icon: LayoutDashboard },
  { label: 'Tasks', to: '/sample/tasks', icon: ListTodo },
  { label: 'Apps', to: '/sample/apps', icon: Package },
  { label: 'Chats', to: '/sample/chats', icon: MessagesSquare },
  { label: 'Users', to: '/sample/users', icon: Users },
]

export const settingsLinks = [
  { label: 'Profile', to: '/sample/settings', icon: UserCog },
  { label: 'Account', to: '/sample/settings/account', icon: Wrench },
  { label: 'Appearance', to: '/sample/settings/appearance', icon: Palette },
  { label: 'Notifications', to: '/sample/settings/notifications', icon: Bell },
  { label: 'Display', to: '/sample/settings/display', icon: Monitor },
]

export const searchLinks = [
  ...mainLinks,
  { label: 'Settings', to: '/sample/settings', icon: Settings },
  ...settingsLinks.slice(1),
  { label: 'Help Center', to: '/sample/help', icon: CircleHelp },
]

export type Theme = 'Light' | 'Dark' | 'System'
export type Direction = 'ltr' | 'rtl'
export type Appearance = {
  theme: Theme
  direction: Direction
  sidebar: 'Expanded' | 'Collapsed'
}

export const defaultAppearance: Appearance = {
  theme: 'System',
  direction: 'ltr',
  sidebar: 'Expanded',
}

export const initialProfile = {
  username: 'shadcn',
  email: 'admin@example.test',
  bio: 'I own a computer.',
  urls: ['https://ui.shadcn.com', ''],
}

export function useSampleStorage<T>(key: string, initial: T) {
  const storageKey = `shadcn-admin-sample:${key}`
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      // The example remains usable when browser storage is unavailable.
    }
  }, [storageKey, value])

  return [value, setValue] as const
}
