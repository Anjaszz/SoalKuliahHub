import axios from 'axios';
import type { Post, FilterOptions } from '../types/index';

const API_URL = import.meta.env.VITE_API_URL || 'https://soal-kuliah-hub-backend.vercel.app/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const questionService = {
  // Get all questions with filters
  getQuestions: async (filters?: FilterOptions) => {
    const params = new URLSearchParams();
    if (filters?.type) params.append('type', filters.type);
    if (filters?.subject) params.append('subject', filters.subject);
    if (filters?.category) params.append('category', filters.category);
    if (filters?.difficulty) params.append('difficulty', filters.difficulty);
    if (filters?.search) params.append('search', filters.search);

    const response = await api.get(`/questions?${params.toString()}`);
    return response.data;
  },

  // Get single question by ID
  getQuestionById: async (id: string) => {
    const response = await api.get(`/questions/${id}`);
    return response.data;
  },

  // Create new post
  createQuestion: async (post: Post) => {
    const response = await api.post('/questions', post);
    return response.data;
  },

  // Update post
  updateQuestion: async (id: string, post: Partial<Post>) => {
    const response = await api.put(`/questions/${id}`, post);
    return response.data;
  },

  // Delete question
  deleteQuestion: async (id: string) => {
    const response = await api.delete(`/questions/${id}`);
    return response.data;
  },

  // Get subjects
  getSubjects: async () => {
    const response = await api.get('/questions/metadata/subjects');
    return response.data;
  },

  // Get categories
  getCategories: async () => {
    const response = await api.get('/questions/metadata/categories');
    return response.data;
  },
};

export default api;
