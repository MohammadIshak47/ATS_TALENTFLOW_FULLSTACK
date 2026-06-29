import { api } from './config';
import type {
  CandidateProfile,
  Education,
  Experience,
  JobAlert,
  ApiResponse,
  PaginatedResponse
} from '../types';

export interface UpdateProfileRequest extends Partial<CandidateProfile> {}

export const candidatesApi = {
  getProfile: async (): Promise<CandidateProfile> => {
    const response = await api.get<ApiResponse<CandidateProfile>>('/candidates/me');
    return response.data;
  },

  updateProfile: async (data: UpdateProfileRequest): Promise<CandidateProfile> => {
    const response = await api.patch<ApiResponse<CandidateProfile>>('/candidates/me', data);
    return response.data;
  },

  addExperience: async (data: Omit<Experience, 'id'>): Promise<Experience> => {
    const response = await api.post<ApiResponse<Experience>>('/candidates/me/experiences', data);
    return response.data;
  },

  updateExperience: async (id: string, data: Partial<Experience>): Promise<Experience> => {
    const response = await api.patch<ApiResponse<Experience>>(`/candidates/me/experiences/${id}`, data);
    return response.data;
  },

  deleteExperience: async (id: string): Promise<void> => {
    await api.delete(`/candidates/me/experiences/${id}`);
  },

  addEducation: async (data: Omit<Education, 'id'>): Promise<Education> => {
    const response = await api.post<ApiResponse<Education>>('/candidates/me/educations', data);
    return response.data;
  },

  updateEducation: async (id: string, data: Partial<Education>): Promise<Education> => {
    const response = await api.patch<ApiResponse<Education>>(`/candidates/me/educations/${id}`, data);
    return response.data;
  },

  deleteEducation: async (id: string): Promise<void> => {
    await api.delete(`/candidates/me/educations/${id}`);
  },

  uploadResume: async (file: File): Promise<{ url: string; score: number }> => {
    const formData = new FormData();
    formData.append('file', file);

    const token = localStorage.getItem('auth_token');
    const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'}/candidates/me/resume`, {
      method: 'POST',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to upload resume');
    }

    return response.json();
  },
};

export const jobAlertsApi = {
  list: async (): Promise<JobAlert[]> => {
    const response = await api.get<ApiResponse<JobAlert[]>>('/job-alerts');
    return response.data;
  },

  create: async (data: Omit<JobAlert, 'id'>): Promise<JobAlert> => {
    const response = await api.post<ApiResponse<JobAlert>>('/job-alerts', data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/job-alerts/${id}`);
  },
};

export const savedJobsApi = {
  list: async (): Promise<string[]> => {
    const response = await api.get<ApiResponse<string[]>>('/saved-jobs');
    return response.data;
  },

  add: async (jobId: string): Promise<void> => {
    await api.post('/saved-jobs', { job_id: jobId });
  },

  remove: async (jobId: string): Promise<void> => {
    await api.delete(`/saved-jobs/${jobId}`);
  },
};

export const applicationsCandidateApi = {
  listMyApplications: async (): Promise<import('../types').Application[]> => {
    const response = await api.get<PaginatedResponse<import('../types').Application>>('/candidates/me/applications');
    return response.data;
  },

  apply: async (jobId: string, coverLetter?: string, resumeId?: string): Promise<import('../types').Application> => {
    const response = await api.post<ApiResponse<import('../types').Application>>('/candidates/apply', {
      job_id: jobId,
      cover_letter: coverLetter,
      resume_id: resumeId,
    });
    return response.data;
  },
};
