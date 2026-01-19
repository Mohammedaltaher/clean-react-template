import type { DashboardStats } from '@/types/dashboard'
import { api } from './api'

export interface GetDashboardStatsParams {
  tenantId: string
  startDate?: string // ISO date string
  endDate?: string // ISO date string
}

export const dashboardService = {
  /**
   * Get comprehensive dashboard statistics for a tenant
   */
  async getDashboardStats(params: GetDashboardStatsParams): Promise<DashboardStats> {
    const { tenantId, startDate, endDate } = params
    const queryParams = new URLSearchParams()

    if (startDate) {
      queryParams.append('startDate', startDate)
    }
    if (endDate) {
      queryParams.append('endDate', endDate)
    }

    const url = `/dashboard/${tenantId}${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
    const response = await api.get<DashboardStats>(url)
    return response.data
  },
}
