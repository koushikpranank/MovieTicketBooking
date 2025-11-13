// src/api/services/showtime.service.js
import api from '../axios.config';

export const showtimeService = {
  getAllShowtimes: async (params = {}) => {
    const response = await api.get('/showtimes', { params });
    return response.data;
  },

  getShowtimesByMovie: async (movieId) => {
    const response = await api.get(`/showtimes/movie/${movieId}`);
    return response.data;
  },

  getShowtimeById: async (id) => {
    const response = await api.get(`/showtimes/${id}`);
    return response.data;
  },

  createShowtime: async (showtimeData) => {
    const response = await api.post('/showtimes', showtimeData);
    return response.data;
  },

  updateShowtime: async (id, showtimeData) => {
    const response = await api.put(`/showtimes/${id}`, showtimeData);
    return response.data;
  },

  deleteShowtime: async (id) => {
    const response = await api.delete(`/showtimes/${id}`);
    return response.data;
  }
};
