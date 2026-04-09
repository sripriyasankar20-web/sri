import axios from 'axios';

const api = axios.create({
  baseURL: 'https://pet-shop-api-t1hm.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getPets = () => api.get('/pets');
export const getPet = (id) => api.get(`/pets/${id}`);
export const addPet = (data) => api.post('/pets', data);
export const updatePet = (id, data) => api.put(`/pets/${id}`, data);
export const deletePet = (id) => api.delete(`/pets/${id}`);

export default api;
