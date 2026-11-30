import { useState, type FormEvent } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Circle,
  CircleHelp,
  CircleOff,
  Download,
  Ellipsis,
  MailPlus,
  Plus,
  PlusCircle,
  SlidersHorizontal,
  UserPlus,
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/Dialog'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/Popover'
import { Close as PopoverClose } from '@radix-ui/react-popover'
import { cn } from '@/utils/cn'
import { useSampleStorage, type Direction } from './model'

type Row = {
  id: string
  title: string
  detail: string
  status: string
  group: string
  phone?: string
}
type SortField = 'title' | 'detail' | 'status' | 'group'

const taskStatuses = ['Backlog', 'Todo', 'In Progress', 'Done', 'Canceled']
const priorities = ['Low', 'Medium', 'High']
const taskLabels = ['Documentation', 'Bug', 'Feature']
const userStatuses = ['Active', 'Invited', 'Inactive', 'Suspended']
const roles = ['Admin', 'Manager', 'Cashier']
const taskSeeds = [
  [
    '9366',
    'Document workspace permissions for new team members',
    'Documentation',
    'Canceled',
    'Low',
  ],
  [
    '5736',
    'Resolve duplicate notifications on account updates',
    'Bug',
    'In Progress',
    'Medium',
  ],
  [
    '3204',
    'Review the onboarding checklist and empty states',
    'Documentation',
    'Todo',
    'High',
  ],
  [
    '7141',
    'Fix the timezone displayed in scheduled reports',
    'Bug',
    'Done',
    'High',
  ],
  [
    '8689',
    'Write the guide for monthly revenue exports',
    'Documentation',
    'Backlog',
    'Medium',
  ],
  [
    '3359',
    'Add a quick filter for recently active users',
    'Feature',
    'Canceled',
    'High',
  ],
  [
    '4715',
    'Investigate missing avatars in customer search',
    'Bug',
    'Todo',
    'Medium',
  ],
  [
    '7138',
    'Allow managers to archive completed tasks',
    'Feature',
    'Done',
    'Low',
  ],
  [
    '1373',
    'Add a notification when the integration is connected',
    'Feature',
    'In Progress',
    'Low',
  ],
  ['4140', 'Create a reusable monthly report layout', 'Feature', 'Done', 'Low'],
  [
    '6120',
    'Add a shortcut for the account settings page',
    'Feature',
    'Backlog',
    'Low',
  ],
  [
    '8192',
    'Clarify the invitation expiry message',
    'Documentation',
    'Todo',
    'Medium',
  ],
].map(([id, title, detail, status, group]) => ({
  id: `TASK-${id}`,
  title,
  detail,
  status,
  group,
}))

const userSeeds = [
  ['Olivia Martin', 'olivia.martin', 'Active', 'Manager'],
  ['Jackson Lee', 'jackson.lee', 'Invited', 'Admin'],
  ['Isabella Nguyen', 'isabella.nguyen', 'Active', 'Cashier'],
  ['William Kim', 'william.kim', 'Inactive', 'Admin'],
  ['Sofia Davis', 'sofia.davis', 'Active', 'Admin'],
  ['Mia Chen', 'mia.chen', 'Active', 'Manager'],
  ['Noah Williams', 'noah.williams', 'Suspended', 'Cashier'],
  ['Amira Hassan', 'amira.hassan', 'Active', 'Manager'],
  ['Leo Martinez', 'leo.martinez', 'Invited', 'Cashier'],
  ['Ava Patel', 'ava.patel', 'Active', 'Manager'],
  ['Samira Haddad', 'samira.haddad', 'Active', 'Admin'],
  ['Ethan Brown', 'ethan.brown', 'Inactive', 'Cashier'],
].map(([title, username, status, group], index) => ({
  id: username,
  title,
  detail: `${username}@example.test`,
  status,
  group,
  phone: `+120255501${String(index).padStart(2, '0')}`,
}))

const statusIcons = {
  Backlog: CircleHelp,
  Todo: Circle,
  'In Progress': Circle,
  Done: CheckCircle2,
  Canceled: CircleOff,
}
const priorityIcons = { Low: ArrowDown, Medium: ArrowRight, High: ArrowUp }

function Options({
  label,
  options,
  value,
  onChange,
  theme,
  direction,
}: {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
  theme: string
  direction: Direction
}) {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-size="small"
          data-variant="outline"
          className="sample-button !border-dashed"
        >
          <PlusCircle /> {label}
          {value && <span className="sample-pill">{value}</span>}
        </button>
      </PopoverTrigger>
      <PopoverContent
        data-theme={theme}
        dir={direction}
        align="start"
        className="sample-theme sample-portal w-44 p-1"
      >
        {['', ...options].map(option => (
          <button
            key={option}
            type="button"
            aria-pressed={option === value}
            className="sample-nav-link"
            onClick={() => {
              onChange(option)
              setOpen(false)
            }}
          >
            {option || `All ${label.toLowerCase()}`}
          </button>
        ))}
      </PopoverContent>
    </Popover>
  )
}

export function WorkspaceTable({
  kind,
  theme,
  direction,
}: {
  kind: 'tasks' | 'users'
  theme: string
  direction: Direction
}) {
  const tasks = kind === 'tasks'
  const statusOptions = tasks ? taskStatuses : userStatuses
  const groupOptions = tasks ? priorities : roles
  const groupLabel = tasks ? 'Priority' : 'Role'
  const [rows, setRows] = useSampleStorage<Row[]>(
    kind,
    tasks ? taskSeeds : userSeeds
  )
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [group, setGroup] = useState('')
  const [sort, setSort] = useState<{ field: SortField; ascending: boolean }>()
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(10)
  const [selected, setSelected] = useState<string[]>([])
  const [showStatus, setShowStatus] = useState(true)
  const [showGroup, setShowGroup] = useState(true)
  const [editor, setEditor] = useState<Row | 'new' | 'secondary' | null>(null)
  const [error, setError] = useState('')

  const query = search.trim().toLowerCase()
  const filtered = rows.filter(
    row =>
      (!status || row.status === status) &&
      (!group || row.group === group) &&
      [row.title, row.id, row.detail].some(value =>
        value.toLowerCase().includes(query)
      )
  )
  if (sort)
    filtered.sort(
      (a, b) =>
        a[sort.field].localeCompare(b[sort.field]) * (sort.ascending ? 1 : -1)
    )
  const totalPages = Math.max(1, Math.ceil(filtered.length / size))
  const currentPage = Math.min(page, totalPages - 1)
  const visible = filtered.slice(currentPage * size, (currentPage + 1) * size)
  const allSelected =
    visible.length > 0 && visible.every(row => selected.includes(row.id))
  const formRow = editor && typeof editor === 'object' ? editor : undefined
  const typeLabel = tasks ? 'task' : 'user'
  const colspan = (tasks ? 4 : 6) + Number(showStatus) + Number(showGroup)

  function openEditor(next: typeof editor) {
    setError('')
    setEditor(next)
  }

  function removeRows(ids: string[]) {
    if (
      !window.confirm(
        `Delete ${ids.length === 1 ? `this ${typeLabel}` : `${ids.length} ${typeLabel}s`} from the sample?`
      )
    )
      return
    setRows(previous => previous.filter(row => !ids.includes(row.id)))
    setSelected(previous => previous.filter(id => !ids.includes(id)))
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    if (tasks && editor === 'secondary') {
      const titles = String(fields.get('titles'))
        .split(/\r?\n/)
        .map(title => title.trim())
        .filter(Boolean)
      if (!titles.length) return
      const stamp = Date.now()
      setRows(previous => [
        ...titles.map((title, index) => ({
          id: `TASK-${stamp + index}`,
          title,
          detail: 'Feature',
          status: 'Todo',
          group: 'Medium',
        })),
        ...previous,
      ])
    } else {
      const title = String(fields.get('title')).trim()
      const detail = String(fields.get('detail')).trim()
      if (!title || !detail) {
        setError('Fill in all required fields.')
        return
      }
      if (
        !tasks &&
        rows.some(
          row =>
            row.id !== formRow?.id &&
            row.detail.toLowerCase() === detail.toLowerCase()
        )
      ) {
        setError('A user with that email already exists.')
        return
      }
      const row: Row = {
        id: formRow?.id ?? (tasks ? `TASK-${Date.now()}` : crypto.randomUUID()),
        title,
        detail,
        status: String(fields.get('status')),
        group: String(fields.get('group')),
      }
      if (!tasks) row.phone = String(fields.get('phone') ?? '').trim()
      setRows(previous =>
        formRow
          ? previous.map(item => (item.id === row.id ? row : item))
          : [row, ...previous]
      )
    }
    setPage(0)
    openEditor(null)
  }

  function sortBy(field: SortField) {
    setSort(previous => ({
      field,
      ascending: previous?.field !== field || !previous.ascending,
    }))
    setPage(0)
  }

  function sortable(label: string, field: SortField) {
    const Icon =
      sort?.field === field
        ? sort.ascending
          ? ArrowUp
          : ArrowDown
        : ArrowUpDown
    return (
      <th
        scope="col"
        aria-sort={
          sort?.field === field
            ? sort.ascending
              ? 'ascending'
              : 'descending'
            : undefined
        }
      >
        <button
          className="inline-flex items-center gap-2"
          onClick={() => sortBy(field)}
        >
          {label}
          <Icon className="sample-muted size-3" />
        </button>
      </th>
    )
  }

  return (
    <div className="flex min-h-[calc(100svh-7rem)] flex-col gap-4">
      <div className="mb-2 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="sample-title">{tasks ? 'Tasks' : 'User List'}</h1>
          <p className="sample-muted text-base">
            {tasks
              ? 'Here’s a list of your tasks for this month!'
              : 'Manage your users and their roles here.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            className="sample-button"
            data-variant="outline"
            onClick={() => openEditor('secondary')}
          >
            {tasks ? (
              <>
                <span>Import</span>
                <Download />
              </>
            ) : (
              <>
                <span>Invite User</span>
                <MailPlus />
              </>
            )}
          </button>
          <button
            className="sample-button"
            data-variant="primary"
            onClick={() => openEditor('new')}
          >
            {tasks ? (
              <>
                <span>Create</span>
                <Plus />
              </>
            ) : (
              <>
                <span>Add User</span>
                <UserPlus />
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="w-full sm:w-[250px]">
          <input
            className="sample-field !min-h-8"
            placeholder={tasks ? 'Filter by title or ID…' : 'Filter users…'}
            aria-label={tasks ? 'Filter tasks' : 'Filter users'}
            value={search}
            onChange={event => {
              setSearch(event.target.value)
              setPage(0)
            }}
          />
        </div>
        <Options
          label="Status"
          options={statusOptions}
          value={status}
          theme={theme}
          direction={direction}
          onChange={value => {
            setStatus(value)
            setPage(0)
          }}
        />
        <Options
          label={groupLabel}
          options={groupOptions}
          value={group}
          theme={theme}
          direction={direction}
          onChange={value => {
            setGroup(value)
            setPage(0)
          }}
        />
        {selected.length > 0 && (
          <button
            className="sample-button ms-auto text-red-500"
            data-size="small"
            onClick={() => removeRows(selected)}
          >
            Delete selected ({selected.length})
          </button>
        )}
        <Popover>
          <PopoverTrigger asChild>
            <button
              className={cn('sample-button', !selected.length && 'ms-auto')}
              data-size="small"
              data-variant="outline"
            >
              <SlidersHorizontal /> View
            </button>
          </PopoverTrigger>
          <PopoverContent
            data-theme={theme}
            dir={direction}
            align="end"
            className="sample-theme sample-portal w-40 space-y-2 p-3 text-sm"
          >
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={showStatus}
                onChange={event => setShowStatus(event.target.checked)}
              />{' '}
              Status
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={showGroup}
                onChange={event => setShowGroup(event.target.checked)}
              />{' '}
              {groupLabel}
            </label>
          </PopoverContent>
        </Popover>
      </div>

      <div
        className="overflow-x-auto rounded-lg border border-(--sa-border)"
        tabIndex={0}
        role="region"
        aria-label={tasks ? 'Tasks table' : 'Users table'}
      >
        <table className="sample-table min-w-[720px]">
          <thead>
            <tr>
              <th scope="col" className="w-8">
                <input
                  type="checkbox"
                  aria-label="Select all visible rows"
                  checked={allSelected}
                  disabled={!visible.length}
                  onChange={() =>
                    setSelected(previous =>
                      allSelected
                        ? previous.filter(
                            id => !visible.some(row => row.id === id)
                          )
                        : [
                            ...new Set([
                              ...previous,
                              ...visible.map(row => row.id),
                            ]),
                          ]
                    )
                  }
                />
              </th>
              <th scope="col">{tasks ? 'Task' : 'Username'}</th>
              {sortable(tasks ? 'Title' : 'Name', 'title')}
              {!tasks && sortable('Email', 'detail')}
              {!tasks && <th scope="col">Phone Number</th>}
              {showStatus && sortable('Status', 'status')}
              {showGroup && sortable(groupLabel, 'group')}
              <th scope="col" className="w-12">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map(row => {
              const StatusIcon =
                statusIcons[row.status as keyof typeof statusIcons]
              const PriorityIcon =
                priorityIcons[row.group as keyof typeof priorityIcons]
              const checked = selected.includes(row.id)
              return (
                <tr key={row.id} data-selected={checked}>
                  <td>
                    <input
                      type="checkbox"
                      aria-label={`Select ${row.title}`}
                      checked={checked}
                      onChange={() =>
                        setSelected(previous =>
                          checked
                            ? previous.filter(id => id !== row.id)
                            : [...previous, row.id]
                        )
                      }
                    />
                  </td>
                  <td className="whitespace-nowrap">
                    {tasks ? row.id : row.detail.split('@')[0]}
                  </td>
                  <td>
                    <div className="flex min-w-40 items-center gap-2">
                      {tasks && (
                        <span className="sample-pill">{row.detail}</span>
                      )}
                      <span className="font-medium">{row.title}</span>
                    </div>
                  </td>
                  {!tasks && <td>{row.detail}</td>}
                  {!tasks && (
                    <td className="whitespace-nowrap" dir="ltr">
                      {row.phone || '—'}
                    </td>
                  )}
                  {showStatus && (
                    <td>
                      <span
                        className={cn(
                          'inline-flex items-center gap-2 whitespace-nowrap',
                          !tasks && 'sample-pill sample-status'
                        )}
                        data-status={row.status}
                      >
                        {StatusIcon && (
                          <StatusIcon className="sample-muted size-4" />
                        )}
                        {row.status}
                      </span>
                    </td>
                  )}
                  {showGroup && (
                    <td>
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        {PriorityIcon && (
                          <PriorityIcon className="sample-muted size-4" />
                        )}
                        {row.group}
                      </span>
                    </td>
                  )}
                  <td>
                    <Popover>
                      <PopoverTrigger asChild>
                        <button
                          className="sample-button"
                          data-size="icon"
                          aria-label={`Actions for ${row.title}`}
                        >
                          <Ellipsis />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent
                        data-theme={theme}
                        dir={direction}
                        align="end"
                        className="sample-theme sample-portal w-32 p-1"
                      >
                        <PopoverClose asChild>
                          <button
                            className="sample-nav-link"
                            onClick={() => openEditor(row)}
                          >
                            Edit
                          </button>
                        </PopoverClose>
                        <PopoverClose asChild>
                          <button
                            className="sample-nav-link text-red-500"
                            onClick={() => removeRows([row.id])}
                          >
                            Delete
                          </button>
                        </PopoverClose>
                      </PopoverContent>
                    </Popover>
                  </td>
                </tr>
              )
            })}
            {!visible.length && (
              <tr>
                <td
                  colSpan={colspan}
                  className="sample-muted !p-8 !text-center"
                >
                  No results.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 py-2">
        <label className="flex items-center gap-2">
          <select
            className="sample-field"
            value={size}
            onChange={event => {
              setSize(Number(event.target.value))
              setPage(0)
            }}
          >
            {[5, 10, 20].map(value => (
              <option key={value}>{value}</option>
            ))}
          </select>
          <span className="whitespace-nowrap">Rows per page</span>
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <p className="me-3">
            Page {currentPage + 1} of {totalPages}
          </p>
          {[
            {
              label: 'First page',
              icon: ChevronsLeft,
              next: 0,
              disabled: currentPage === 0,
            },
            {
              label: 'Previous page',
              icon: ChevronLeft,
              next: currentPage - 1,
              disabled: currentPage === 0,
            },
            {
              label: 'Next page',
              icon: ChevronRight,
              next: currentPage + 1,
              disabled: currentPage === totalPages - 1,
            },
            {
              label: 'Last page',
              icon: ChevronsRight,
              next: totalPages - 1,
              disabled: currentPage === totalPages - 1,
            },
          ].map(({ label, icon: Icon, next, disabled }) => (
            <button
              key={label}
              className="sample-button"
              data-size="icon"
              data-variant="outline"
              aria-label={label}
              disabled={disabled}
              onClick={() => setPage(next)}
            >
              <Icon className="sample-direction-icon" />
            </button>
          ))}
        </div>
      </div>

      <Dialog
        open={!!editor}
        onOpenChange={open => {
          if (!open) openEditor(null)
        }}
      >
        <DialogContent
          dir={direction}
          data-theme={theme}
          className="sample-theme sample-portal max-h-[90svh] w-[calc(100%-2rem)] overflow-y-auto"
        >
          <DialogTitle>
            {formRow
              ? `Edit ${typeLabel}`
              : editor === 'secondary'
                ? tasks
                  ? 'Import tasks'
                  : 'Invite user'
                : tasks
                  ? 'Create task'
                  : 'Add user'}
          </DialogTitle>
          <DialogDescription className="sample-muted">
            {!tasks && editor === 'secondary'
              ? 'Record an invitation in this sample workspace.'
              : `Save changes to the sample ${typeLabel} list.`}
          </DialogDescription>
          <form className="grid gap-4 text-sm" onSubmit={save}>
            {tasks && editor === 'secondary' ? (
              <label className="grid gap-1">
                Task titles, one per line
                <textarea
                  name="titles"
                  className="sample-field min-h-28"
                  required
                />
              </label>
            ) : (
              <>
                <label className="grid gap-1">
                  {tasks ? 'Title' : 'Full name'}
                  <input
                    name="title"
                    className="sample-field"
                    defaultValue={formRow?.title}
                    required
                  />
                </label>
                {tasks ? (
                  <label className="grid gap-1">
                    Label
                    <select
                      name="detail"
                      className="sample-field"
                      defaultValue={formRow?.detail}
                    >
                      {taskLabels.map(label => (
                        <option key={label}>{label}</option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <label className="grid gap-1">
                    Email
                    <input
                      type="email"
                      name="detail"
                      className="sample-field"
                      defaultValue={formRow?.detail}
                      required
                    />
                  </label>
                )}
                {!tasks && (
                  <label className="grid gap-1">
                    Phone number
                    <input
                      type="tel"
                      name="phone"
                      className="sample-field"
                      defaultValue={formRow?.phone}
                    />
                  </label>
                )}
                <div className="grid grid-cols-2 gap-3">
                  <label className="grid gap-1">
                    Status
                    <select
                      name="status"
                      className="sample-field"
                      defaultValue={
                        formRow?.status ??
                        (tasks
                          ? 'Todo'
                          : editor === 'secondary'
                            ? 'Invited'
                            : 'Active')
                      }
                    >
                      {statusOptions.map(option => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </label>
                  <label className="grid gap-1">
                    {groupLabel}
                    <select
                      name="group"
                      className="sample-field"
                      defaultValue={
                        formRow?.group ?? (tasks ? 'Medium' : 'Cashier')
                      }
                    >
                      {groupOptions.map(option => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </label>
                </div>
              </>
            )}
            {error && (
              <p role="alert" className="text-red-500">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="sample-button justify-self-end"
              data-variant="primary"
            >
              {formRow
                ? 'Save changes'
                : editor === 'secondary'
                  ? tasks
                    ? 'Import tasks'
                    : 'Record invitation'
                  : tasks
                    ? 'Create task'
                    : 'Add user'}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
