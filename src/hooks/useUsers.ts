import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { userService, User, CreateUserRequest, UpdateUserRequest, UpdateUserProfileRequest } from '@/services/userService'

/**
 * Hook to fetch users by tenant
 */
export const useUsersByTenant = (tenantId: string | undefined) => {
  return useQuery<User[], Error>({
    queryKey: ['users', tenantId],
    queryFn: () => userService.getUsersByTenant(tenantId!),
    enabled: !!tenantId,
    staleTime: 1000 * 60 * 5,
  })
}

/**
 * Hook to fetch current user
 */
export const useCurrentUser = (userId: string | undefined) => {
  return useQuery<User, Error>({
    queryKey: ['current-user', userId],
    queryFn: () => userService.getCurrentUser(userId!),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5,
  })
}

/**
 * Hook to create a user
 */
export const useCreateUser = (tenantId: string | undefined) => {
  const queryClient = useQueryClient()

  return useMutation<User, Error, CreateUserRequest>({
    mutationFn: userService.createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users', tenantId] })
    },
  })
}

/**
 * Hook to update a user
 */
export const useUpdateUser = (tenantId: string | undefined) => {
  const queryClient = useQueryClient()

  return useMutation<User, Error, { id: string; data: UpdateUserRequest }>({
    mutationFn: ({ id, data }) => userService.updateUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users', tenantId] })
    },
  })
}

/**
 * Hook to delete a user
 */
export const useDeleteUser = (tenantId: string | undefined) => {
  const queryClient = useQueryClient()

  return useMutation<void, Error, string>({
    mutationFn: userService.deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users', tenantId] })
    },
  })
}

/**
 * Hook to toggle user active status
 */
export const useToggleUserActive = (tenantId: string | undefined) => {
  const queryClient = useQueryClient()

  return useMutation<User, Error, { user: User; isActive: boolean }>({
    mutationFn: ({ user, isActive }) =>
      userService.updateUser(user.id, {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        isActive,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users', tenantId] })
    },
  })
}

/**
 * Hook to update user profile (self)
 */
export const useUpdateUserProfile = (userId: string | undefined) => {
  const queryClient = useQueryClient()

  return useMutation<User, Error, UpdateUserProfileRequest>({
    mutationFn: (data) => userService.updateUserProfile(data.id, data),
    onSuccess: profile => {
      queryClient.setQueryData(['current-user', userId], profile)
      queryClient.invalidateQueries({ queryKey: ['users', profile.tenantId] })
    },
  })
}
