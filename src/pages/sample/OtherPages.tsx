import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowDownAZ,
  ArrowUpAZ,
  ChevronDown,
  MessagesSquare,
  Search,
  Send,
  SquarePen,
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/Dialog'
import {
  IconDiscord,
  IconDocker,
  IconFigma,
  IconGithub,
  IconGitlab,
  IconGmail,
  IconMedium,
  IconNotion,
  IconSkype,
  IconSlack,
  IconStripe,
  IconTelegram,
  IconTrello,
  IconWhatsapp,
  IconZoom,
} from './BrandIcons'
import { useSampleStorage, type Direction } from './model'

const apps = [
  {
    name: 'Discord',
    icon: IconDiscord,
    description: 'Connect with Discord for seamless team communication.',
  },
  {
    name: 'Docker',
    icon: IconDocker,
    description: 'Manage containers from your dashboard.',
  },
  {
    name: 'Figma',
    icon: IconFigma,
    description: 'View and collaborate on Figma designs in one place.',
  },
  {
    name: 'GitHub',
    icon: IconGithub,
    description: 'Keep code and project activity together.',
  },
  {
    name: 'GitLab',
    icon: IconGitlab,
    description: 'Track and manage GitLab projects.',
  },
  {
    name: 'Gmail',
    icon: IconGmail,
    description: 'Access and manage Gmail messages.',
  },
  {
    name: 'Medium',
    icon: IconMedium,
    description: 'Explore and share Medium stories.',
  },
  {
    name: 'Notion',
    icon: IconNotion,
    description: 'Sync Notion pages for team collaboration.',
  },
  {
    name: 'Skype',
    icon: IconSkype,
    description: 'Connect with your Skype contacts.',
  },
  {
    name: 'Slack',
    icon: IconSlack,
    description: 'Keep up with team communication in Slack.',
  },
  {
    name: 'Stripe',
    icon: IconStripe,
    description: 'Review payments and transactions.',
  },
  {
    name: 'Telegram',
    icon: IconTelegram,
    description: 'Connect Telegram groups and messages.',
  },
  {
    name: 'Trello',
    icon: IconTrello,
    description: 'Sync Trello cards and project status.',
  },
  {
    name: 'WhatsApp',
    icon: IconWhatsapp,
    description: 'Organize conversations from WhatsApp.',
  },
  {
    name: 'Zoom',
    icon: IconZoom,
    description: 'Track Zoom meetings from the dashboard.',
  },
]

export function AppsPage() {
  const [connected, setConnected] = useSampleStorage('integrations', [
    'Figma',
    'Gmail',
    'Notion',
    'Zoom',
  ])
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [descending, setDescending] = useState(false)
  const filtered = apps.filter(
    app =>
      app.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (filter === 'all' ||
        connected.includes(app.name) === (filter === 'connected'))
  )
  if (descending) filtered.reverse()

  return (
    <>
      <h1 className="sample-title">App Integrations</h1>
      <p className="sample-muted text-base">
        Explore integrations in the sample workspace.
      </p>
      <div className="my-4 flex flex-wrap items-center gap-3 border-b border-(--sa-border) pb-4">
        <div className="w-full sm:w-64">
          <input
            className="sample-field"
            aria-label="Filter apps"
            placeholder="Filter apps…"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
        </div>
        <div className="w-36">
          <select
            className="sample-field"
            aria-label="Connection status"
            value={filter}
            onChange={event => setFilter(event.target.value)}
          >
            <option value="all">All Apps</option>
            <option value="connected">Connected</option>
            <option value="available">Not connected</option>
          </select>
        </div>
        <button
          className="sample-button ms-auto"
          data-variant="outline"
          data-size="icon"
          aria-label={descending ? 'Sort A to Z' : 'Sort Z to A'}
          onClick={() => setDescending(!descending)}
        >
          {descending ? <ArrowDownAZ /> : <ArrowUpAZ />}
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map(({ name, icon: Icon, description }) => {
          const active = connected.includes(name)
          return (
            <article
              key={name}
              className="sample-card min-h-[182px] !rounded-xl !p-4"
            >
              <div className="mb-8 flex items-center justify-between gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-(--sa-muted)">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <button
                  className="sample-button"
                  data-size="small"
                  data-variant="outline"
                  data-connected={active}
                  aria-label={`${active ? 'Disconnect' : 'Connect'} ${name}`}
                  aria-pressed={active}
                  onClick={() =>
                    setConnected(previous =>
                      active
                        ? previous.filter(item => item !== name)
                        : [...previous, name]
                    )
                  }
                >
                  {active ? 'Connected' : 'Connect'}
                </button>
              </div>
              <h2 className="text-base font-bold">{name}</h2>
              <p className="sample-muted mt-1 text-base">{description}</p>
            </article>
          )
        })}
      </div>
      {!filtered.length && (
        <p className="sample-muted py-8" role="status">
          No apps match your filters.
        </p>
      )}
    </>
  )
}

const contacts = [
  ['Alex John', 'See you later, Alex!', true],
  ['Taylor Grande', 'You should give it a try.', false],
  ['John Doe', 'I’ll send over the notes shortly.', false],
  ['Megan Flux', 'Could you check the latest draft?', false],
  ['David Brown', 'Great, I’ll review them now!', true],
  ['Julia Carter', 'It’s coming together nicely.', false],
  ['Brad Wilson', 'Got it! Thanks for the update.', false],
  ['Katie Lee', 'I’ll join the call in a few minutes.', false],
  ['Matt Green', 'Sure thing, I’ll share an update shortly.', false],
  ['Sophie Alex', 'Thanks! I’ll review the report.', true],
] as const

type Message = { text: string; mine: boolean }

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map(part => part[0])
    .join('')
}

export function ChatsPage({
  theme,
  direction,
  unread,
  onRead,
}: {
  theme: string
  direction: Direction
  unread: string[]
  onRead: (name: string) => void
}) {
  const [messages, setMessages] = useSampleStorage<Record<string, Message[]>>(
    'messages',
    {}
  )
  const [selected, setSelected] = useState('')
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState('')
  const [chooseContact, setChooseContact] = useState(false)
  const feed = useRef<HTMLDivElement>(null)
  const visible = contacts.filter(([name]) =>
    name.toLowerCase().includes(query.trim().toLowerCase())
  )

  useEffect(() => {
    if (feed.current) feed.current.scrollTop = feed.current.scrollHeight
  }, [selected, messages])

  function openChat(name: string) {
    onRead(name)
    setSelected(name)
    setDraft('')
    setChooseContact(false)
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.trim()) return
    setMessages(previous => ({
      ...previous,
      [selected]: [
        ...(previous[selected] ?? []),
        { text: draft.trim(), mine: true },
      ],
    }))
    setDraft('')
  }

  return (
    <div className="grid min-h-[calc(100svh-8rem)] gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <div className={selected ? 'hidden lg:block' : undefined}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h1 className="sample-title flex items-center gap-2">
            Inbox <MessagesSquare className="size-5" />
          </h1>
          <button
            className="sample-button"
            data-size="icon"
            aria-label="New chat"
            onClick={() => setChooseContact(true)}
          >
            <SquarePen />
          </button>
        </div>
        <div className="relative">
          <Search className="sample-muted pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2" />
          <input
            className="sample-field !min-h-10 !ps-8"
            placeholder="Search chat…"
            aria-label="Search chats"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
        </div>
        <div className="mt-3">
          {visible.map(([name, preview, mine]) => (
            <div key={name} className="border-b border-(--sa-border) py-1">
              <button
                className="sample-nav-link !items-start"
                data-active={selected === name}
                onClick={() => openChat(name)}
              >
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-(--sa-muted)"
                  aria-hidden="true"
                >
                  {initials(name)}
                </span>
                <span className="min-w-0 flex-1 pb-1">
                  <span className="block font-bold">{name}</span>
                  <span className="sample-muted line-clamp-2">
                    {messages[name]?.length
                      ? `You: ${messages[name].slice(-1)[0].text}`
                      : `${mine ? 'You: ' : ''}${preview}`}
                  </span>
                </span>
                {unread.includes(name) && (
                  <span
                    className="mt-2 size-2 shrink-0 rounded-full bg-(--sa-primary)"
                    aria-label="Unread"
                  />
                )}
              </button>
            </div>
          ))}
          {!visible.length && (
            <p className="sample-muted p-2">No conversations found.</p>
          )}
        </div>
      </div>
      <section
        className={`sample-card !rounded-lg ${selected ? 'flex' : 'hidden lg:flex'} min-h-[65svh] flex-col`}
        aria-label="Conversation"
      >
        {selected ? (
          <>
            <div className="flex items-center gap-3 border-b border-(--sa-border) pb-3">
              <button
                className="sample-button lg:hidden"
                data-size="icon"
                aria-label="Back to inbox"
                onClick={() => setSelected('')}
              >
                <ArrowLeft className="sample-direction-icon" />
              </button>
              <span
                className="grid size-8 place-items-center rounded-full bg-(--sa-muted)"
                aria-hidden="true"
              >
                {initials(selected)}
              </span>
              <h2 className="text-base font-bold">{selected}</h2>
            </div>
            <div
              ref={feed}
              className="flex max-h-[60svh] min-h-32 flex-1 flex-col gap-3 overflow-y-auto py-4"
              role="log"
              aria-live="polite"
            >
              {[
                ...contacts
                  .filter(([name]) => name === selected)
                  .map(([, text, mine]) => ({ text, mine })),
                ...(messages[selected] ?? []),
              ].map((message, index) => (
                <p
                  key={index}
                  className={`max-w-[85%] rounded-lg px-3 py-2 break-words ${message.mine ? 'self-end bg-(--sa-primary) text-(--sa-primary-fg)' : 'self-start bg-(--sa-muted)'}`}
                >
                  {message.text}
                </p>
              ))}
            </div>
            <form
              onSubmit={send}
              className="flex gap-2 border-t border-(--sa-border) pt-4"
            >
              <input
                className="sample-field"
                value={draft}
                onChange={event => setDraft(event.target.value)}
                placeholder="Write a message…"
                aria-label="Message"
              />
              <button
                className="sample-button shrink-0"
                data-variant="primary"
                type="submit"
                disabled={!draft.trim()}
                aria-label="Send message"
              >
                <Send />
              </button>
            </form>
          </>
        ) : (
          <div className="m-auto grid justify-items-center gap-2 text-center">
            <span className="mb-4 grid size-16 place-items-center rounded-full border-2 border-(--sa-border)">
              <MessagesSquare className="size-8" />
            </span>
            <h2 className="text-xl font-bold">Your messages</h2>
            <p className="sample-muted">Send a message to start a chat.</p>
            <button
              className="sample-button mt-3"
              data-variant="primary"
              onClick={() => setChooseContact(true)}
            >
              Send message
            </button>
          </div>
        )}
      </section>
      <Dialog open={chooseContact} onOpenChange={setChooseContact}>
        <DialogContent
          dir={direction}
          data-theme={theme}
          className="sample-theme sample-portal w-[calc(100%-2rem)]"
        >
          <DialogTitle>New message</DialogTitle>
          <DialogDescription className="sample-muted">
            Choose a contact in the sample inbox.
          </DialogDescription>
          <div className="max-h-72 overflow-y-auto">
            {contacts.map(([name]) => (
              <button
                key={name}
                className="sample-nav-link"
                onClick={() => openChat(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export function HelpPage() {
  return (
    <>
      <h1 className="sample-title">Help Center</h1>
      <div className="mt-4 grid max-w-2xl gap-3">
        {[
          [
            'How do I find a page?',
            'Open Search in the header or press Ctrl+K (Cmd+K on a Mac).',
          ],
          [
            'Where are sample changes saved?',
            'Tasks, users, settings, and messages are saved in this browser. Clear this site’s storage to reset the example.',
          ],
          [
            'How do I change the theme?',
            'Use the theme control in the header or choose a setting under Appearance.',
          ],
        ].map(([question, answer]) => (
          <details key={question} className="sample-card !p-4">
            <summary className="cursor-pointer font-bold">
              {question}
              <ChevronDown className="float-end size-4" />
            </summary>
            <p className="sample-muted mt-2">{answer}</p>
          </details>
        ))}
      </div>
    </>
  )
}

const errors: Record<string, [string, string]> = {
  '401': ['Unauthorized', 'Sign in to access this page.'],
  '403': ['Forbidden', 'Your account does not have access to this page.'],
  '404': ['Page not found', 'The page you’re looking for could not be found.'],
  '500': [
    'Internal server error',
    'Something went wrong. Return to the dashboard to continue.',
  ],
  '503': ['Under maintenance', 'This page is temporarily unavailable.'],
}

export function ErrorExample({ code }: { code: string }) {
  const status = Object.prototype.hasOwnProperty.call(errors, code)
    ? code
    : '404'
  const [title, description] = errors[status]
  return (
    <div className="grid min-h-[65svh] place-content-center justify-items-center gap-3 text-center">
      <p className="text-7xl font-extrabold" aria-hidden="true">
        {status}
      </p>
      <h1 className="sample-title">{title}</h1>
      <p className="sample-muted">{description}</p>
      <Link className="sample-button mt-2" data-variant="primary" to="/sample">
        Back to Dashboard
      </Link>
    </div>
  )
}
