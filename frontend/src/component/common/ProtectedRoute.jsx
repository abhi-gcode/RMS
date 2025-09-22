import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { PageLoading } from '../common/LoadingSpinner';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <PageLoading />;
  }

  if (!isAuthenticated) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  // Check if user's role is in the list of allowed roles
  if (user && !allowedRoles.includes(user.role)) {
    // Redirect to a dashboard or a page indicating no access
    // This is a more user-friendly approach than a blank page
    if (user.role === 'customer') {
      return <Navigate to="/customer/home" replace />;
    } else if (user.role === 'manager') {
      return <Navigate to="/manager/dashboard" replace />;
    } else if (user.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    // Fallback if role is not recognized
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;