import api from './api';

const managerService = {
  getManagerDashboardStats: () => api.get('/manager/dashboard'),
  getOrders: (status) => api.get(`/manager/orders?status=${status}`),
  updateOrderStatus: (orderId, status) => api.put(`/manager/orders/${orderId}/status`, { status }),
};

export default managerService;