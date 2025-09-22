import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Calendar, 
  Download, 
  Filter, 
  RefreshCw,
  Star,
  Clock,
  Target,
  Award
} from 'lucide-react';

const ReportsAdmin = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('today');
  const [selectedReport, setSelectedReport] = useState('sales');

  const salesData = {
    today: { revenue: 12500, orders: 45, customers: 38 },
    week: { revenue: 87500, orders: 315, customers: 267 },
    month: { revenue: 350000, orders: 1260, customers: 1050 },
    year: { revenue: 4200000, orders: 15120, customers: 12600 }
  };

  const topMenuItems = [
    { name: 'Butter Chicken', orders: 145, revenue: 46400, rating: 4.8, profit: 23200 },
    { name: 'Biryani Special', orders: 132, revenue: 50160, rating: 4.9, profit: 25080 },
    { name: 'Paneer Tikka Masala', orders: 110, revenue: 35200, rating: 4.7, profit: 17600 },
    { name: 'Pizza Margherita', orders: 98, revenue: 29400, rating: 4.5, profit: 14700 },
    { name: 'Chocolate Lava Cake', orders: 85, revenue: 12750, rating: 5.0, profit: 6375 }
  ];

  const topWaiters = [
    { name: 'Ravi Sharma', id: 'W001', orders: 250, revenue: 85000, tips: 1500, rating: 4.9 },
    { name: 'Priya Verma', id: 'W002', orders: 220, revenue: 78000, tips: 1200, rating: 4.8 },
    { name: 'Amit Singh', id: 'W003', orders: 190, revenue: 65000, tips: 900, rating: 4.5 },
  ];

  const currentSalesData = salesData[selectedPeriod];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <div className="flex space-x-2">
          <button className="flex items-center space-x-1 px-4 py-2 text-sm font-medium bg-white rounded-lg border hover:bg-gray-50 transition-colors">
            <Download size={16} />
            <span>Export Report</span>
          </button>
          <button className="flex items-center space-x-1 px-4 py-2 text-sm font-medium bg-white rounded-lg border hover:bg-gray-50 transition-colors">
            <RefreshCw size={16} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Report Selection and Period */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          {/* Report Type */}
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <Filter size={20} className="text-gray-500" />
            <select
              value={selectedReport}
              onChange={(e) => setSelectedReport(e.target.value)}
              className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="sales">Sales & Revenue</option>
              <option value="menu">Menu Performance</option>
              <option value="waiter">Staff Performance</option>
            </select>
          </div>

          {/* Time Period */}
          <div className="flex space-x-2 text-sm font-medium text-gray-700 w-full sm:w-auto justify-end">
            {['today', 'week', 'month', 'year'].map(period => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-lg transition-colors ${selectedPeriod === period ? 'bg-orange-500 text-white shadow' : 'bg-gray-200 hover:bg-gray-300'}`}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Report Content */}
      {selectedReport === 'sales' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 text-center">
            <DollarSign className="w-12 h-12 text-green-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-500">Total Revenue</p>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-1">₹{currentSalesData.revenue.toLocaleString()}</h2>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 text-center">
            <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-500">Total Orders</p>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-1">{currentSalesData.orders}</h2>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 text-center">
            <Users className="w-12 h-12 text-purple-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-500">Total Customers</p>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-1">{currentSalesData.customers}</h2>
          </div>
        </div>
      )}

      {selectedReport === 'menu' && (
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Top Selling Menu Items</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Orders</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {topMenuItems.map((item, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">{item.orders}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-900">₹{item.revenue.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                        <span className="text-gray-900">{item.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedReport === 'waiter' && (
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Staff Performance</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Orders Handled</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue Generated</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Average Rating</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tips</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {topWaiters.map(waiter => (
                  <tr key={waiter.id}>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{waiter.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-900">{waiter.orders}</td>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">₹{waiter.revenue.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                        <span className="text-gray-900">{waiter.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-green-600">₹{waiter.tips.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        waiter.rating >= 4.8 ? 'bg-green-100 text-green-800' :
                        waiter.rating >= 4.5 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {waiter.rating >= 4.8 ? 'Excellent' :
                         waiter.rating >= 4.5 ? 'Good' : 'Needs Improvement'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsAdmin;