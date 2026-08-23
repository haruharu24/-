import { apiRequest } from './api';

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export const submitContactForm = (data: ContactFormData) =>
  apiRequest<{ ok: boolean }>('/api/contact', { method: 'POST', body: data });
