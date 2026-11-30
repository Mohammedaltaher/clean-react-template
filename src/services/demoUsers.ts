import type { CreateUserRequest, LoginRequest, LoginResponse, RegisterRequest, UpdateUserProfileRequest, UpdateUserRequest, User } from './userService'
import { storage } from '@/utils/storage'

const key = 'clean-react-template.demo.users.v1'
const demoPassword = 'demo-pass-123'
const seedUser: User = {
  id: 'demo-admin',
  email: 'admin@example.test',
  fullName: 'Demo Admin',
  tenantId: 'demo-workspace',
  role: 'BusinessOwner',
  isActive: true,
  createdAt: '2025-12-01T00:00:00.000Z',
}

function readUsers(): User[] {
  const saved = localStorage.getItem(key)
  return saved ? JSON.parse(saved) : [seedUser]
}

function writeUsers(users: User[]) {
  localStorage.setItem(key, JSON.stringify(users))
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

function assertUniqueEmail(users: User[], email: string, id?: string) {
  if (users.some(user => user.email === email && user.id !== id)) {
    throw new Error('A user already exists with this email.')
  }
}

function createUser(fields: Pick<User, 'tenantId' | 'fullName' | 'email' | 'phoneNumber' | 'role'>): User {
  const users = readUsers()
  const email = normalizeEmail(fields.email)
  assertUniqueEmail(users, email)
  const user: User = {
    ...fields,
    email,
    id: crypto.randomUUID(),
    isActive: true,
    createdAt: new Date().toISOString(),
  }
  writeUsers([...users, user])
  return user
}

function session(user: User): LoginResponse {
  const { id: userId, email, fullName, role, tenantId } = user
  return { token: 'demo:' + crypto.randomUUID(), userId, email, fullName, role, tenantId }
}

function update(id: string, fields: UpdateUserRequest | UpdateUserProfileRequest): User {
  const users = readUsers()
  const user = users.find(candidate => candidate.id === id)
  if (!user) throw new Error('User not found.')
  if (id === signedInUserId() && 'role' in fields && (!fields.isActive || fields.role !== user.role)) {
    throw new Error('Use another administrator account to change your access.')
  }
  const email = normalizeEmail(fields.email)
  assertUniqueEmail(users, email, id)
  const updated = { ...user, ...fields, id, email }
  writeUsers(users.map(candidate => candidate.id === id ? updated : candidate))
  return updated
}

function signedInUserId(): string | undefined {
  const currentUser = storage.getUser()
  return currentUser ? JSON.parse(currentUser).id : undefined
}

export const demoUsers = {
  login({ email, password }: LoginRequest) {
    const user = readUsers().find(candidate => candidate.email === normalizeEmail(email))
    if (!user?.isActive || password !== demoPassword) throw new Error('Invalid demo credentials.')
    return session(user)
  },
  register({ fullName, email }: RegisterRequest) {
    return session(createUser({ fullName, email, tenantId: crypto.randomUUID(), role: 'BusinessOwner' }))
  },
  list(tenantId: string) {
    return readUsers().filter(user => user.tenantId === tenantId)
  },
  get(id: string) {
    const user = readUsers().find(candidate => candidate.id === id)
    if (!user) throw new Error('User not found.')
    return user
  },
  create({ tenantId, fullName, email, phoneNumber, role }: CreateUserRequest) {
    return createUser({ tenantId, fullName, email, phoneNumber, role })
  },
  update,
  remove(id: string) {
    if (signedInUserId() === id) {
      throw new Error('You cannot delete the signed-in demo user.')
    }
    writeUsers(readUsers().filter(user => user.id !== id))
  },
}
