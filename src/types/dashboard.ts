// Dashboard Statistics Types - matches backend GetDashboardStatsResponse

export interface DashboardStats {
  overview: OverviewMetrics
  appointments: AppointmentStatistics
  revenue: RevenueAnalytics
  clients: ClientAnalytics
  services: ServicePerformance
  staffPerformance: StaffPerformance[]
}

export interface OverviewMetrics {
  totalAppointmentsToday: number
  totalAppointmentsThisWeek: number
  totalAppointmentsThisMonth: number
  totalRevenueToday: number
  totalRevenueThisWeek: number
  totalRevenueThisMonth: number
  totalActiveClients: number
  totalClients: number
  totalActiveServices: number
  totalServices: number
}

export interface AppointmentStatistics {
  byStatus: AppointmentByStatus[]
  upcomingCount: number
  todayCount: number
  completionRate: number
  totalCompleted: number
  totalCancelled: number
  totalNoShow: number
}

export interface AppointmentByStatus {
  status: string
  count: number
  percentage: number
}

export interface RevenueAnalytics {
  today: number
  thisWeek: number
  thisMonth: number
  lastMonth: number
  growthPercentage: number
  byService: RevenueByService[]
  currency?: string
}

export interface RevenueByService {
  serviceId: string
  serviceName: string
  revenue: number
  appointmentCount: number
}

export interface ClientAnalytics {
  newThisMonth: number
  newThisWeek: number
  topClients: TopClient[]
  vipClientCount: number
  retentionRate: number
}

export interface TopClient {
  clientId: string
  clientName: string
  phoneNumber?: string
  appointmentCount: number
  totalSpent: number
  isVip: boolean
}

export interface ServicePerformance {
  mostBooked: ServicePerformanceData[]
  leastBooked: ServicePerformanceData[]
  averageDuration: number
}

export interface ServicePerformanceData {
  serviceId: string
  serviceName: string
  bookingCount: number
  revenue: number
  durationMinutes: number
}

export interface StaffPerformance {
  staffId: string
  staffName: string
  appointmentCount: number
  completedCount: number
  totalRevenue: number
  completionRate: number
}
