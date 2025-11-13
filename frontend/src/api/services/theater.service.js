// src/api/services/theater.service.js
import api from "../axios.config";

export const theaterService = {
  getAllTheaters: async () => {
    const response = await api.get("/theaters");
    return response.data;
  },

  getTheaterById: async (id) => {
    const response = await api.get(`/theaters/${id}`);
    return response.data;
  },

  createTheater: async (theaterData) => {
    const response = await api.post("/theaters", theaterData);
    return response.data;
  },

  updateTheater: async (id, theaterData) => {
    const response = await api.put(`/theaters/${id}`, theaterData);
    return response.data;
  },

  deleteTheater: async (id) => {
    const response = await api.delete(`/theaters/${id}`);
    return response.data;
  },
};
