import { useMutation } from '@tanstack/react-query'
import { userService, LoginRequest, LoginResponse } from '@/services/userService'

/**
 * Hook for login mutation using React Query
 */
export const useLogin = () => {
  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: userService.login,
  })
}
