import api from './api';

const paymentService = {
  processPayment: (paymentData) => api.post('/payments/process', paymentData),
  getPaymentHistory: (userId) => api.get(`/payments/history/${userId}`),
};

export default paymentService;