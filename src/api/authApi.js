import api from './axiosInstance';

export const authApi = {
  login: async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    return data;
  },
  register: async (userData) => {
    const { data } = await api.post('/auth/register', userData);
    return data;
  },
  getMe: async () => {
    const { data } = await api.get('/auth/me');
    return data.user;
  },
  updateProfile: async (userData) => {
  const { data } = await api.put('/auth/profile', userData);
  return data; // Devuelve { user }
},
};
