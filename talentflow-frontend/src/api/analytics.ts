import { api } from './config';
import type { AnalyticsData, ApiResponse } from '../types';

export interface DashboardStats {
  active_jobs: number;
  total_candidates: number;
  time_to_hire: number;
  offer_acceptance: number;
}

export const analyticsApi = {
  getDashboard: async (): Promise<AnalyticsData> => {
    const response = await api.get<ApiResponse<AnalyticsData>>('/analytics/dashboard');
    return response.data;
  },

  getStats: async (): Promise<DashboardStats> => {
    const response = await api.get<ApiResponse<DashboardStats>>('/analytics/stats');
    return response.data;
  },

  getFunnel: async (jobId?: string): Promise<AnalyticsData['funnel']> => {
    const params = jobId ? { job_id: jobId } : undefined;
    const response = await api.get<ApiResponse<AnalyticsData['funnel']>>('/analytics/funnel', params);
    return response.data;
  },

  getApplicationsOverTime: async (): Promise<AnalyticsData['over_time']> => {
    const response = await api.get<ApiResponse<AnalyticsData['over_time']>>('/analytics/applications-over-time');
    return response.data;
  },
};
