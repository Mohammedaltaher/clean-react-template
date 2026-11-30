import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Edit2, Trash2, Loader2, Phone, Mail, Shield, Calendar } from 'lucide-react'
import type { User } from '@/services/userService'

interface UserCardProps {
  user: User
  onEdit: () => void
  onDelete: () => void
  onToggleActive: (isActive: boolean) => void
  isDeleting: boolean
  isToggling: boolean
  isCurrentUser: boolean
}

export const UserCard = ({
  user,
  onEdit,
  onDelete,
  onToggleActive,
  isDeleting,
  isToggling,
  isCurrentUser,
}: UserCardProps) => {
  const { t } = useTranslation()

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'PlatformAdmin':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'BusinessOwner':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'Staff':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getRoleLabel = (role: string) => {
    return t(`dashboard.users.roles.${role}`)
  }

  return (
    <Card className={!user.isActive ? 'opacity-60' : ''}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{user.fullName}</CardTitle>
            <div className="mt-1">
              <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                <Shield className="h-3 w-3" />
                {getRoleLabel(user.role)}
              </span>
            </div>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" onClick={onEdit} disabled={isCurrentUser} aria-label={t('dashboard.users.card.edit')}>
              <Edit2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onDelete}
              aria-label={t('dashboard.users.card.delete')}
              disabled={isDeleting || isCurrentUser}
            >
              {isDeleting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4 text-red-500" />
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <Mail className="h-4 w-4 text-[#009688]" />
          <span className="font-medium">{user.email}</span>
        </div>
        {user.phoneNumber && (
          <div className="flex items-center gap-2 text-sm">
            <Phone className="h-4 w-4 text-[#009688]" />
            <span dir="ltr">{user.phoneNumber}</span>
          </div>
        )}
        {user.lastLoginAt && (
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-[#009688]" />
            <span className="text-gray-600">
              {t('dashboard.users.card.lastLogin')}: {new Date(user.lastLoginAt).toLocaleDateString()}
            </span>
          </div>
        )}
        <div className="pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onToggleActive(!user.isActive)}
            disabled={isToggling || isCurrentUser}
            className="w-full"
          >
            {user.isActive ? t('dashboard.users.card.deactivate') : t('dashboard.users.card.activate')}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
