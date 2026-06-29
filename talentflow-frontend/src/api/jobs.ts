import { api } from './config';
import type { Job, JobFilters, ApiResponse, PaginatedResponse } from '../types';

export interface CreateJobRequest {
  title: string;
  department: string;
  salary_min: number;
  salary_max: number;
  experience_level: 'junior' | 'mid' | 'senior' | 'lead';
  type: 'full_time' | 'part_time' | 'contract' | 'internship';
  remote: boolean;
  description: string;
  skills: string[];
  status?: 'draft' | 'published' | 'paused' | 'closed';
}

export interface UpdateJobRequest extends Partial<CreateJobRequest> {}

export const jobsApi = {
  list: async (filters?: JobFilters): Promise<Job[]> => {
    const response = await api.get<PaginatedResponse<Job>>('/jobs', filters as Record<string, string | number | boolean | undefined>);
    return response.data;
  },

  get: async (id: string): Promise<Job> => {
    const response = await api.get<ApiResponse<Job>>(`/jobs/${id}`);
    return response.data;
  },

  create: async (data: CreateJobRequest): Promise<Job> => {
    const response = await api.post<ApiResponse<Job>>('/jobs', data);
    return response.data;
  },

  update: async (id: string, data: UpdateJobRequest): Promise<Job> => {
    const response = await api.patch<ApiResponse<Job>>(`/jobs/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/jobs/${id}`);
  },

  publish: async (id: string): Promise<Job> => {
    const response = await api.patch<ApiResponse<Job>>(`/jobs/${id}/publish`);
    return response.data;
  },

  pause: async (id: string): Promise<Job> => {
    const response = await api.patch<ApiResponse<Job>>(`/jobs/${id}/pause`);
    return response.data;
  },
};
