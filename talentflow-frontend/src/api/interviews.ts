import { api } from './config';
import type { Interview, ApiResponse, PaginatedResponse } from '../types';

export interface ScheduleInterviewRequest {
  application_id: string;
  scheduled_at: string;
  interviewer: string;
  type: string;
  link: string;
}

export const interviewsApi = {
  list: async (): Promise<Interview[]> => {
    const response = await api.get<PaginatedResponse<Interview>>('/interviews');
    return response.data;
  },

  get: async (id: string): Promise<Interview> => {
    const response = await api.get<ApiResponse<Interview>>(`/interviews/${id}`);
    return response.data;
  },

  schedule: async (data: ScheduleInterviewRequest): Promise<Interview> => {
    const response = await api.post<ApiResponse<Interview>>('/interviews', data);
    return response.data;
  },

  update: async (id: string, data: Partial<ScheduleInterviewRequest>): Promise<Interview> => {
    const response = await api.patch<ApiResponse<Interview>>(`/interviews/${id}`, data);
    return response.data;
  },

  cancel: async (id: string): Promise<Interview> => {
    const response = await api.patch<ApiResponse<Interview>>(`/interviews/${id}/cancel`);
    return response.data;
  },

  complete: async (id: string, notes?: string): Promise<Interview> => {
    const response = await api.patch<ApiResponse<Interview>>(`/interviews/${id}/complete`, { notes });
    return response.data;
  },
};
