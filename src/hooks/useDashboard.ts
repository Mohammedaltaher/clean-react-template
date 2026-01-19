import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '@/services/dashboardService'
import type { DashboardStats } from '@/types/dashboard'

export interface UseDashboardStatsOptions {
  startDate?: string
  endDate?: string
  enabled?: boolean
}

/**
 * Hook to fetch dashboard statistics for a tenant
 */
export const useDashboardStats = (
  tenantId: string | undefined,
  options: UseDashboardStatsOptions = {}
) => {
  const { startDate, endDate, enabled = true } = options

  return useQuery<DashboardStats>({
    queryKey: ['dashboard', tenantId, startDate, endDate],
    queryFn: () => {
      if (!tenantId) {
        throw new Error('Tenant ID is required')
      }
      return dashboardService.getDashboardStats({
        tenantId,
        startDate,
        endDate,
      })
    },
    enabled: enabled && !!tenantId,
    staleTime: 1000 * 60 * 2, // 2 minutes
    refetchOnWindowFocus: true,
  })
}
