import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useTranslation } from 'react-i18next'
import {
  useUsersByTenant,
  useCreateUser,
  useUpdateUser,
  useDeleteUser,
  useToggleUserActive,
} from '@/hooks/useUsers'
import { UserCard } from './components/UserCard'
import { UserFormModal } from './components/UserFormModal'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Plus, Loader2, Users } from 'lucide-react'
import type { User, CreateUserRequest, UpdateUserRequest } from '@/services/userService'

export const UsersPage = () => {
  const { t } = useTranslation()
  const { user } = useAuth()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [deletingUserId, setDeletingUserId] = useState<string | null>(null)
  const [togglingUserId, setTogglingUserId] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  // Fetch users
  const { data: users = [], isLoading, isError, refetch } = useUsersByTenant(user?.tenantId)
  const term = search.trim().toLowerCase()
  const matchingUsers = users.filter(member =>
    member.fullName.toLowerCase().includes(term) || member.email.toLowerCase().includes(term),
  )

  // Mutations
  const createMutation = useCreateUser(user?.tenantId)
  const updateMutation = useUpdateUser(user?.tenantId)
  const deleteMutation = useDeleteUser(user?.tenantId)
  const toggleMutation = useToggleUserActive(user?.tenantId)

  const openCreateModal = () => {
    createMutation.reset()
    updateMutation.reset()
    setEditingUser(null)
    setIsModalOpen(true)
  }

  const openEditModal = (user: User) => {
    createMutation.reset()
    updateMutation.reset()
    setEditingUser(user)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingUser(null)
  }

  const handleFormSubmit = (data: CreateUserRequest | UpdateUserRequest) => {
    if (editingUser) {
      updateMutation.mutate(
        { id: editingUser.id, data: data as UpdateUserRequest },
        {
          onSuccess: closeModal,
        }
      )
    } else {
      createMutation.mutate(data as CreateUserRequest, {
        onSuccess: closeModal,
      })
    }
  }

  const handleDelete = (userId: string) => {
    if (!window.confirm(t('dashboard.users.confirmDelete'))) return
    setDeletingUserId(userId)
    deleteMutation.mutate(userId, {
      onSettled: () => setDeletingUserId(null),
    })
  }

  const handleToggleActive = (user: User, isActive: boolean) => {
    setTogglingUserId(user.id)
    toggleMutation.mutate(
      { user, isActive },
      {
        onSettled: () => setTogglingUserId(null),
      }
    )
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-[#009688]" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A237E] sm:text-3xl">{t('dashboard.users.title')}</h1>
          <p className="text-sm text-[#616161] sm:text-base">
            {t('dashboard.users.subtitle')}
          </p>
        </div>
        <Button onClick={openCreateModal} className="bg-[#009688] hover:bg-[#00796B]">
          <Plus className="mr-2 h-4 w-4" />
          {t('dashboard.users.addButton')}
        </Button>
      </div>

      {isError && (
        <div role="alert" className="flex items-center gap-3 rounded-md bg-red-50 p-4 text-red-800">
          {t('dashboard.users.loadError')}
          <Button variant="outline" onClick={() => refetch()}>{t('dashboard.users.retry')}</Button>
        </div>
      )}
      {(deleteMutation.isError || toggleMutation.isError) && (
        <p role="alert" className="rounded-md bg-red-50 p-4 text-red-800">{t('dashboard.users.actionError')}</p>
      )}
      {users.length > 0 && (
        <Input
          className="max-w-sm"
          aria-label={t('dashboard.users.search')}
          placeholder={t('dashboard.users.search')}
          value={search}
          onChange={event => setSearch(event.target.value)}
        />
      )}
      {isError && users.length === 0 ? null : users.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Users className="mb-4 h-12 w-12 text-gray-400" />
            <p className="mb-2 text-lg font-medium text-gray-600">{t('dashboard.users.empty.title')}</p>
            <p className="mb-4 text-sm text-gray-500">{t('dashboard.users.empty.description')}</p>
            <Button onClick={openCreateModal} className="bg-[#009688] hover:bg-[#00796B]">
              <Plus className="mr-2 h-4 w-4" />
              {t('dashboard.users.addButton')}
            </Button>
          </CardContent>
        </Card>
      ) : matchingUsers.length === 0 ? (
        <p role="status" className="text-sm text-muted-foreground">{t('dashboard.users.noMatches')}</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matchingUsers.map((userItem) => (
            <UserCard
              key={userItem.id}
              user={userItem}
              onEdit={() => openEditModal(userItem)}
              onDelete={() => handleDelete(userItem.id)}
              onToggleActive={(isActive) => handleToggleActive(userItem, isActive)}
              isDeleting={deletingUserId === userItem.id}
              isToggling={togglingUserId === userItem.id}
              isCurrentUser={userItem.id === user?.id}
            />
          ))}
        </div>
      )}

      {/* User Form Modal */}
      <UserFormModal
        user={editingUser}
        showPlatformAdmin={user?.role === 'PlatformAdmin'}
        tenantId={user?.tenantId || ''}
        open={isModalOpen}
        onClose={closeModal}
        onSubmit={handleFormSubmit}
        isPending={createMutation.isPending || updateMutation.isPending}
        error={createMutation.error || updateMutation.error}
      />
    </div>
  )
}
