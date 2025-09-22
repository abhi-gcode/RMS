import React, { useState } from 'react';
import {
  Search,
  Filter,
  CheckCircle,
  Users,
  Plus,
  Edit2,
  Trash2,
  RefreshCw
} from 'lucide-react';

const TableStatus = () => {
  const [tables, setTables] = useState([
    { id: 1, tableNumber: 'T01', capacity: 4, status: 'occupied' },
    { id: 2, tableNumber: 'T02', capacity: 2, status: 'available' },
    { id: 3, tableNumber: 'T03', capacity: 6, status: 'booked' },
    { id: 4, tableNumber: 'T04', capacity: 8, status: 'occupied' },
    { id: 5, tableNumber: 'T05', capacity: 4, status: 'available' },
    { id: 6, tableNumber: 'T06', capacity: 2, status: 'available' },
  ]);

  const [filter, setFilter] = useState('all');

  const getStatusClass = (status) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'booked': return 'bg-yellow-100 text-yellow-800';
      case 'occupied': return 'bg-red-100 text-red-800';
      case 'dirty': return 'bg-gray-200 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleUpdateStatus = (tableId, newStatus) => {
    setTables(tables.map(table => table.id === tableId ? { ...table, status: newStatus } : table));
  };

  const filteredTables = tables.filter(table => {
    return filter === 'all' || table.status === filter;
  });

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Table Status</h2>
        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-1 px-4 py-2 text-sm font-medium bg-gray-100 rounded-lg hover:bg-gray-200">
            <RefreshCw size={16} />
            <span>Refresh</span>
          </button>
          <button className="flex items-center space-x-1 px-4 py-2 text-sm font-medium bg-orange-500 text-white rounded-lg hover:bg-orange-600">
            <Plus size={16} />
            <span>Add Table</span>
          </button>
        </div>
      </div>

      <div className="flex space-x-4 mb-6">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full sm:w-auto pl-4 pr-8 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="all">All Statuses</option>
          <option value="available">Available</option>
          <option value="booked">Booked</option>
          <option value="occupied">Occupied</option>
          <option value="dirty">Dirty</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredTables.map(table => (
          <div key={table.id} className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-800">Table {table.tableNumber}</h3>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusClass(table.status)}`}>
                {table.status}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-600 flex items-center">
              <Users size={16} className="mr-2" />
              Capacity: {table.capacity}
            </p>
            <div className="mt-4 flex space-x-2">
              <button
                onClick={() => handleUpdateStatus(table.id, 'available')}
                className={`flex-1 px-2 py-1 text-xs rounded-full border ${table.status === 'available' ? 'bg-green-500 text-white' : 'bg-white text-green-600 hover:bg-green-100'}`}
              >
                Available
              </button>
              <button
                onClick={() => handleUpdateStatus(table.id, 'occupied')}
                className={`flex-1 px-2 py-1 text-xs rounded-full border ${table.status === 'occupied' ? 'bg-red-500 text-white' : 'bg-white text-red-600 hover:bg-red-100'}`}
              >
                Occupied
              </button>
            </div>
            <div className="flex space-x-2 mt-2">
              <button
                onClick={() => handleUpdateStatus(table.id, 'booked')}
                className={`flex-1 px-2 py-1 text-xs rounded-full border ${table.status === 'booked' ? 'bg-yellow-500 text-white' : 'bg-white text-yellow-600 hover:bg-yellow-100'}`}
              >
                Booked
              </button>
              <button
                onClick={() => handleUpdateStatus(table.id, 'dirty')}
                className={`flex-1 px-2 py-1 text-xs rounded-full border ${table.status === 'dirty' ? 'bg-gray-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
              >
                Dirty
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TableStatus;