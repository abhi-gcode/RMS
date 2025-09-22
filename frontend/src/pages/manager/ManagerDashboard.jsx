import React from 'react';
import Dashboard from '../../component/admin/Dashboard';

const ManagerDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <Dashboard role="manager" />
    </div>
  );
};

export default ManagerDashboard;