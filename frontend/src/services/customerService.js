import api from './api';

const customerService = {
  getMenuItems: () => api.get('/customer/menu'),
  placeOrder: (orderData) => api.post('/customer/orders', orderData),
  bookTable: (bookingData) => api.post('/customer/bookings', bookingData),
};

export default customerService;