import api from './api';

const adminService = {
  getAdminDashboardStats: () => api.get('/admin/dashboard'),
  getReports: (period, type) => api.get(`/admin/reports?period=${period}&type=${type}`),
  manageUsers: {
    getUsers: () => api.get('/admin/users'),
    createUser: (userData) => api.post('/admin/users', userData),
    updateUser: (id, userData) => api.put(`/admin/users/${id}`, userData),
    deleteUser: (id) => api.delete(`/admin/users/${id}`),
  },
};

export default adminService;