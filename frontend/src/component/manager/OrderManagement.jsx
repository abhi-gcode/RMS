import React, { useState } from 'react';
import {
  Search,
  Filter,
  CheckCircle,
  Clock,
  X,
  RefreshCw,
  MoreVertical,
  Utensils,
  Plus
} from 'lucide-react';

const OrderManagement = () => {
  const [orders, setOrders] = useState([
    {
      id: 'ORD001',
      table: 'T05',
      customer: 'John Doe',
      items: [{ name: 'Butter Chicken', qty: 1 }, { name: 'Naan', qty: 2 }],
      total: 650,
      status: 'pending', // pending, preparing, ready, completed, cancelled
      orderTime: '2024-01-22T10:30:00Z',
      lastUpdated: '2024-01-22T10:35:00Z',
    },
    {
      id: 'ORD002',
      table: 'T02',
      customer: 'Jane Smith',
      items: [{ name: 'Veg Biryani', qty: 1 }],
      total: 320,
      status: 'preparing',
      orderTime: '2024-01-22T10:45:00Z',
      lastUpdated: '2024-01-22T10:50:00Z',
    },
    {
      id: 'ORD003',
      table: 'T11',
      customer: 'Mike Johnson',
      items: [{ name: 'Paneer Tikka', qty: 1 }, { name: 'Lemonade', qty: 1 }],
      total: 410,
      status: 'ready',
      orderTime: '2024-01-22T10:55:00Z',
      lastUpdated: '2024-01-22T11:05:00Z',
    },
  ]);

  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusClass = (status) => {
    switch (status) {
      case 'pending': return 'bg-orange-100 text-orange-800';
      case 'preparing': return 'bg-blue-100 text-blue-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-200 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleUpdateStatus = (id, newStatus) => {
    setOrders(orders.map(order => order.id === id ? { ...order, status: newStatus } : order));
  };

  const filteredOrders = orders.filter(order => {
    const statusMatch = filter === 'all' || order.status === filter;
    const searchMatch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        order.table.toLowerCase().includes(searchQuery.toLowerCase());
    return statusMatch && searchMatch;
  });

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Order Management</h2>
        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-1 px-4 py-2 text-sm font-medium bg-gray-100 rounded-lg hover:bg-gray-200">
            <RefreshCw size={16} />
            <span>Refresh</span>
          </button>
          <button className="flex items-center space-x-1 px-4 py-2 text-sm font-medium bg-orange-500 text-white rounded-lg hover:bg-orange-600">
            <Plus size={16} />
            <span>New Order</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by Order ID or Customer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full appearance-none pl-10 pr-8 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="preparing">Preparing</option>
            <option value="ready">Ready</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Table</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredOrders.map(order => (
              <tr key={order.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.table}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.customer}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.items.map(i => `${i.name} (${i.qty})`).join(', ')}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹{order.total}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  {order.status !== 'completed' && order.status !== 'cancelled' && (
                    <div className="relative group inline-block">
                      <button className="text-gray-600 hover:text-gray-900 transition-colors focus:outline-none">
                        <MoreVertical size={20} />
                      </button>
                      <div className="absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 hidden group-hover:block z-10">
                        <div className="py-1">
                          {order.status !== 'preparing' && (
                            <button
                              onClick={() => handleUpdateStatus(order.id, 'preparing')}
                              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              <Utensils size={14} className="inline-block mr-2" />
                              Set as Preparing
                            </button>
                          )}
                          {order.status !== 'ready' && (
                            <button
                              onClick={() => handleUpdateStatus(order.id, 'ready')}
                              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              <CheckCircle size={14} className="inline-block mr-2" />
                              Set as Ready
                            </button>
                          )}
                          <button
                              onClick={() => handleUpdateStatus(order.id, 'completed')}
                              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            <CheckCircle size={14} className="inline-block mr-2" />
                            Mark as Completed
                          </button>
                          <button
                              onClick={() => handleUpdateStatus(order.id, 'cancelled')}
                              className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                          >
                            <X size={14} className="inline-block mr-2" />
                            Cancel Order
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderManagement;