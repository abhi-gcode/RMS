import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Customer Pages
import HomePageCustomer from './pages/customer/HomePageCustomer';
import MenuPage from './pages/customer/MenuPage';
import BookingPage from './pages/customer/BookingPage';

// Manager Pages
import ManagerDashboard from './pages/manager/ManagerDashboard';
import ManagerOrdersPage from './pages/manager/OrdersPage';
import ManagerTablesPage from './pages/manager/TablesPage';

// Admin Pages
import AdminDashboardPage from './pages/admin/AdminDashboard';
import ManageMenuPage from './pages/admin/ManageMenuPage';
import ManageOrdersPage from './pages/admin/ManageOrdersPage';
import ManageTablesPage from './pages/admin/ManageTablesPage';
import ReportsPage from './pages/admin/ReportsPage';

// Common Components
import ProtectedRoute from './component/common/ProtectedRoute';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Home Page Route */}
        <Route path="/" element={<Navigate to="/customer/home" replace />} />
        
        {/* Customer Routes (Protected) */}
        <Route
          path="/customer/home"
          element={
            <ProtectedRoute allowedRoles={['customer', 'manager', 'admin']}>
              <HomePageCustomer />
            </ProtectedRoute>
          }
        />
        <Route
          path="/menu"
          element={
            <ProtectedRoute allowedRoles={['customer', 'manager', 'admin']}>
              <MenuPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/booking"
          element={
            <ProtectedRoute allowedRoles={['customer', 'manager', 'admin']}>
              <BookingPage />
            </ProtectedRoute>
          }
        />

        {/* Manager Routes (Protected) */}
        <Route
          path="/manager/dashboard"
          element={
            <ProtectedRoute allowedRoles={['manager', 'admin']}>
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/orders"
          element={
            <ProtectedRoute allowedRoles={['manager', 'admin']}>
              <ManagerOrdersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/tables"
          element={
            <ProtectedRoute allowedRoles={['manager', 'admin']}>
              <ManagerTablesPage />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes (Protected) */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/menu"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ManageMenuPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ManageOrdersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/tables"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ManageTablesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ReportsPage />
            </ProtectedRoute>
          }
        />

        {/* Catch-all for unknown routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};

export default App;