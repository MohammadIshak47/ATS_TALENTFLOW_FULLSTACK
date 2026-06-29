import { api } from './config';
import type { Application, Stage, ApiResponse, PaginatedResponse } from '../types';

export const applicationsApi = {
  list: async (jobId?: string): Promise<Application[]> => {
    const params = jobId ? { job_id: jobId } : undefined;
    const response = await api.get<PaginatedResponse<Application>>('/applications', params);
    return response.data;
  },

  get: async (id: string): Promise<Application> => {
    const response = await api.get<ApiResponse<Application>>(`/applications/${id}`);
    return response.data;
  },

  moveStage: async (id: string, stageId: string): Promise<Application> => {
    const response = await api.patch<ApiResponse<Application>>(`/applications/${id}/stage`, { stage_id: stageId });
    return response.data;
  },

  reject: async (id: string, reason?: string): Promise<Application> => {
    const response = await api.patch<ApiResponse<Application>>(`/applications/${id}/reject`, { reason });
    return response.data;
  },

  hire: async (id: string): Promise<Application> => {
    const response = await api.patch<ApiResponse<Application>>(`/applications/${id}/hire`);
    return response.data;
  },

  withdraw: async (id: string): Promise<Application> => {
    const response = await api.patch<ApiResponse<Application>>(`/applications/${id}/withdraw`);
    return response.data;
  },
};

export const stagesApi = {
  list: async (companyId: string): Promise<Stage[]> => {
    const response = await api.get<ApiResponse<Stage[]>>('/stages', { company_id: companyId });
    return response.data;
  },

  create: async (data: Omit<Stage, 'id'>): Promise<Stage> => {
    const response = await api.post<ApiResponse<Stage>>('/stages', data);
    return response.data;
  },

  update: async (id: string, data: Partial<Stage>): Promise<Stage> => {
    const response = await api.patch<ApiResponse<Stage>>(`/stages/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/stages/${id}`);
  },

  reorder: async (stageIds: string[]): Promise<Stage[]> => {
    const response = await api.patch<ApiResponse<Stage[]>>('/stages/reorder', { order: stageIds });
    return response.data;
  },
};
