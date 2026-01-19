import { useQuery } from '@tanstack/react-query'
import { api } from '@/services/api'

export const useFetch = <T>(key: string[], url: string) => {
  return useQuery({
    queryKey: key,
    queryFn: async () => {
      const response = await api.get<T>(url)
      return response.data
    },
  })
}
