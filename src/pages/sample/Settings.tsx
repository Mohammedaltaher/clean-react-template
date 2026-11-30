import { useState, type FormEvent } from 'react'
import { NavLink } from 'react-router-dom'
import {
  initialProfile,
  settingsLinks,
  useSampleStorage,
  type Appearance,
} from './model'

export function AppearanceFields({
  value,
  onChange,
}: {
  value: Appearance
  onChange: (value: Appearance) => void
}) {
  return (
    <div className="grid gap-5">
      <fieldset>
        <legend className="mb-2 font-bold">Theme</legend>
        <div className="grid grid-cols-3 gap-2">
          {(['Light', 'Dark', 'System'] as const).map(theme => (
            <label
              key={theme}
              className="grid cursor-pointer gap-2 rounded-lg border border-(--sa-border) p-3"
            >
              <input
                type="radio"
                name="sample-theme"
                checked={value.theme === theme}
                onChange={() => onChange({ ...value, theme })}
              />
              {theme}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="grid gap-1 font-bold">
        Direction
        <select
          className="sample-field font-normal"
          value={value.direction}
          onChange={event =>
            onChange({
              ...value,
              direction: event.target.value === 'rtl' ? 'rtl' : 'ltr',
            })
          }
        >
          <option value="ltr">Left to right</option>
          <option value="rtl">Right to left</option>
        </select>
      </label>
      <label className="grid gap-1 font-bold">
        Sidebar
        <select
          className="sample-field font-normal"
          value={value.sidebar}
          onChange={event =>
            onChange({
              ...value,
              sidebar:
                event.target.value === 'Collapsed' ? 'Collapsed' : 'Expanded',
            })
          }
        >
          <option>Expanded</option>
          <option>Collapsed</option>
        </select>
      </label>
    </div>
  )
}

function ProfileForm({
  profile,
  onSave,
}: {
  profile: typeof initialProfile
  onSave: (profile: typeof initialProfile) => void
}) {
  const [urls, setUrls] = useState(profile.urls)
  const [saved, setSaved] = useState(false)

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const username = String(data.get('username')).trim()
    if (!username) return
    onSave({
      username,
      email: String(data.get('email')).trim(),
      bio: String(data.get('bio')).trim(),
      urls,
    })
    setSaved(true)
  }

  return (
    <form
      className="grid max-w-[35.25rem] gap-7"
      onSubmit={save}
      onChange={() => setSaved(false)}
    >
      <label className="grid gap-1 font-bold">
        Username
        <input
          name="username"
          className="sample-field font-normal"
          defaultValue={profile.username}
          required
        />
        <span className="sample-muted font-normal">
          This name appears on your profile and in the workspace menu. Choose a
          name your teammates will recognize.
        </span>
      </label>
      <label className="grid gap-1 font-bold">
        Email
        <input
          name="email"
          type="email"
          className="sample-field font-normal"
          defaultValue={profile.email}
          required
        />
        <span className="sample-muted font-normal">
          Use an example address for the sample workspace.
        </span>
      </label>
      <label className="grid gap-1 font-bold">
        Bio
        <textarea
          name="bio"
          className="sample-field min-h-16 font-normal"
          defaultValue={profile.bio}
        />
        <span className="sample-muted font-normal">
          Add a short introduction for your profile.
        </span>
      </label>
      <fieldset className="grid gap-2">
        <legend className="font-bold">URLs</legend>
        <p className="sample-muted">
          Add links to your website, blog, or social profiles.
        </p>
        {urls.map((url, index) => (
          <input
            key={index}
            aria-label={`Profile URL ${index + 1}`}
            type="url"
            className="sample-field"
            value={url}
            onChange={event =>
              setUrls(previous =>
                previous.map((item, position) =>
                  position === index ? event.target.value : item
                )
              )
            }
          />
        ))}
        <button
          type="button"
          className="sample-button w-fit"
          data-variant="outline"
          data-size="small"
          onClick={() => {
            setUrls(previous => [...previous, ''])
            setSaved(false)
          }}
        >
          Add URL
        </button>
      </fieldset>
      <div className="flex flex-wrap items-center gap-3">
        <button className="sample-button" data-variant="primary" type="submit">
          Update profile
        </button>
        {saved && (
          <p role="status" className="sample-muted">
            Profile updated.
          </p>
        )}
      </div>
    </form>
  )
}

const descriptions: Record<string, string> = {
  Profile: 'This is how others will see you on the site.',
  Account: 'Choose your preferred time zone.',
  Appearance: 'Customize the theme and layout of this workspace.',
  Notifications: 'Choose the updates you want to receive in this sample.',
  Display: 'Control how the sidebar is displayed.',
}

export function SettingsPage({
  panel,
  profile,
  onSave,
  appearance,
  changeAppearance,
}: {
  panel: string
  profile: typeof initialProfile
  onSave: (profile: typeof initialProfile) => void
  appearance: Appearance
  changeAppearance: (value: Appearance) => void
}) {
  const active =
    settingsLinks.find(link => link.to === panel)?.label ?? 'Profile'
  const [zone, setZone] = useSampleStorage('timezone', 'Asia/Dubai')
  const [notifications, setNotifications] = useSampleStorage('notifications', {
    email: true,
    reports: false,
  })

  return (
    <>
      <div className="border-b border-(--sa-border) pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight">Settings</h1>
        <p className="sample-muted mt-1 text-base">
          Manage your account settings and set email preferences.
        </p>
      </div>
      <div className="mt-7 grid min-w-0 gap-6 md:grid-cols-[minmax(9rem,16%)_minmax(0,1fr)] xl:gap-14">
        <nav
          aria-label="Settings pages"
          className="flex max-w-full gap-1 overflow-x-auto md:flex-col"
        >
          {settingsLinks.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              className="sample-nav-link !w-auto shrink-0 md:!w-full"
            >
              <Icon />
              {label}
            </NavLink>
          ))}
        </nav>
        <section className="min-w-0">
          <div className="mb-4 border-b border-(--sa-border) pb-4">
            <h2 className="text-lg font-bold">{active}</h2>
            <p className="sample-muted">{descriptions[active]}</p>
          </div>
          {active === 'Profile' && (
            <ProfileForm profile={profile} onSave={onSave} />
          )}
          {active === 'Account' && (
            <label className="grid max-w-lg gap-1 font-bold">
              Time zone
              <select
                className="sample-field font-normal"
                value={zone}
                onChange={event => setZone(event.target.value)}
              >
                {['Asia/Dubai', 'Europe/London', 'America/New_York', 'UTC'].map(
                  value => (
                    <option key={value}>{value}</option>
                  )
                )}
              </select>
            </label>
          )}
          {active === 'Appearance' && (
            <div className="max-w-lg">
              <AppearanceFields
                value={appearance}
                onChange={changeAppearance}
              />
            </div>
          )}
          {active === 'Notifications' && (
            <div className="grid max-w-lg gap-4">
              <label className="flex items-center justify-between gap-4 rounded-lg border border-(--sa-border) p-4">
                Email notifications
                <input
                  type="checkbox"
                  checked={notifications.email}
                  onChange={event =>
                    setNotifications({
                      ...notifications,
                      email: event.target.checked,
                    })
                  }
                />
              </label>
              <label className="flex items-center justify-between gap-4 rounded-lg border border-(--sa-border) p-4">
                Monthly report reminders
                <input
                  type="checkbox"
                  checked={notifications.reports}
                  onChange={event =>
                    setNotifications({
                      ...notifications,
                      reports: event.target.checked,
                    })
                  }
                />
              </label>
            </div>
          )}
          {active === 'Display' && (
            <label className="flex max-w-lg items-center justify-between gap-4 rounded-lg border border-(--sa-border) p-4">
              Collapse the desktop sidebar
              <input
                type="checkbox"
                checked={appearance.sidebar === 'Collapsed'}
                onChange={event =>
                  changeAppearance({
                    ...appearance,
                    sidebar: event.target.checked ? 'Collapsed' : 'Expanded',
                  })
                }
              />
            </label>
          )}
        </section>
      </div>
    </>
  )
}
