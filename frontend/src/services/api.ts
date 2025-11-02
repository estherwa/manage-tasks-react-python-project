import axios from 'axios';
import type { LoginCredentials, AuthToken, Note, NoteCreate, NoteUpdate } from '../types';

const API_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<string> => {
    const { data } = await api.post<AuthToken>('/login', credentials);
    return data.access_token;
  },
};

export const notesAPI = {
  getAll: async (): Promise<Note[]> => {
    const { data } = await api.get<Note[]>('/notes');
    return data;
  },

  create: async (note: NoteCreate): Promise<Note> => {
    const { data } = await api.post<Note>('/notes', note);
    return data;
  },

  update: async (id: number, note: NoteUpdate): Promise<Note> => {
    const { data } = await api.put<Note>(`/notes/${id}`, note);
    return data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/notes/${id}`);
  },
};
