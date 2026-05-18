import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Auto-attach token from localStorage
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('quicknotes_user') || 'null');
  if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
  return config;
});

export const register = (data) => API.post('/auth/register', data);
export const login    = (data) => API.post('/auth/login', data);
export const getMe    = ()     => API.get('/auth/me');

export const getNotes    = ()        => API.get('/notes');
export const createNote  = (data)    => API.post('/notes', data);
export const updateNote  = (id, data)=> API.put(`/notes/${id}`, data);
export const deleteNote  = (id)      => API.delete(`/notes/${id}`);
