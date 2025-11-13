// src/api/services/booking.service.js
import api from '../axios.config';

export const bookingService = {
  getUserBookings: async () => {
    const response = await api.get('/bookings');
    return response.data;
  },

  getBookingById: async (id) => {
    const response = await api.get(`/bookings/${id}`);
    return response.data;
  },

  createBooking: async (bookingData) => {
    const response = await api.post('/bookings', bookingData);
    return response.data;
  },

  cancelBooking: async (id) => {
    const response = await api.put(`/bookings/${id}/cancel`);
    return response.data;
  },

  getAllBookings: async () => {
    const response = await api.get('/bookings/admin/all');
    return response.data;
  }
};
