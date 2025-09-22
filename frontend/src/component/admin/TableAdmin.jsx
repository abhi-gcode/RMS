import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  Eye, 
  X, 
  Save,
  Users,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  Circle,
  Square,
  Grid3X3
} from 'lucide-react';

const TableAdmin = () => {
  const [tables, setTables] = useState([
    {
      id: 1,
      tableNumber: 'T001',
      capacity: 4,
      location: 'Main Hall',
      status: 'available',
      currentOrder: null,
      isActive: true,
      shape: 'round',
      notes: 'Near window with garden view',
      lastCleaned: '2024-01-20 14:30',
      reservations: [],
      position: { x: 100, y: 100 }
    },
    {
      id: 2,
      tableNumber: 'T002',
      capacity: 2,
      location: 'Corner Section',
      status: 'occupied',
      currentOrder: 'ORD001',
      isActive: true,
      shape: 'square',
      notes: 'Romantic corner table',
      lastCleaned: '2024-01-20 13:15',
      reservations: [],
      position: { x: 200, y: 150 }
    },
    {
      id: 3,
      tableNumber: 'T003',
      capacity: 6,
      location: 'Main Hall',
      status: 'reserved',
      currentOrder: null,
      isActive: true,
      shape: 'rectangular',
      notes: 'Large family table',
      lastCleaned: '2024-01-20 12:00',
      reservations: [{ time: '19:00', party: 'Johnson Family' }],
      position: { x: 300, y: 200 }
    },
    {
      id: 4,
      tableNumber: 'T004',
      capacity: 8,
      location: 'Private Room',
      status: 'maintenance',
      currentOrder: null,
      isActive: false,
      shape: 'rectangular',
      notes: 'VIP table with private dining',
      lastCleaned: '2024-01-19 18:00',
      reservations: [],
      position: { x: 400, y: 120 }
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');
  const [selectedTable, setSelectedTable] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [tableToDelete, setTableToDelete] = useState(null);

  const [formData, setFormData] = useState({
    tableNumber: '',
    capacity: '',
    location: '',
    shape: 'round',
    notes: '',
    isActive: true
  });

  const locations = ['Main Hall', 'Corner Section', 'Private Room', 'Terrace', 'Bar Area'];
  const shapes = ['round', 'square', 'rectangular'];
  const statuses = ['available', 'occupied', 'reserved', 'maintenance'];

  const filteredTables = tables.filter(table => {
    const matchesSearch = table.tableNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         table.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         table.notes.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || table.status === filterStatus;
    const matchesLocation = filterLocation === 'all' || table.location === filterLocation;
    return matchesSearch && matchesStatus && matchesLocation;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'available': return 'bg-green-100 text-green-800 border-green-200';
      case 'occupied': return 'bg-red-100 text-red-800 border-red-200';
      case 'reserved': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'maintenance': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'available': return <CheckCircle className="w-4 h-4" />;
      case 'occupied': return <Users className="w-4 h-4" />;
      case 'reserved': return <Clock className="w-4 h-4" />;
      case 'maintenance': return <AlertCircle className="w-4 h-4" />;
      default: return <Circle className="w-4 h-4" />;
    }
  };

  const getShapeIcon = (shape) => {
    switch(shape) {
      case 'round': return <Circle className="w-4 h-4" />;
      case 'square': return <Square className="w-4 h-4" />;
      case 'rectangular': return <Grid3X3 className="w-4 h-4" />;
      default: return <Circle className="w-4 h-4" />;
    }
  };

  const openModal = (type, table = null) => {
    setModalType(type);
    setSelectedTable(table);
    if (table) {
      setFormData({
        tableNumber: table.tableNumber,
        capacity: table.capacity,
        location: table.location,
        shape: table.shape,
        notes: table.notes,
        isActive: table.isActive
      });
    } else {
      setFormData({
        tableNumber: '',
        capacity: '',
        location: '',
        shape: 'round',
        notes: '',
        isActive: true
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedTable(null);
  };

  const handleSave = () => {
    if (modalType === 'add') {
      const newTable = {
        id: Date.now(),
        ...formData,
        capacity: parseInt(formData.capacity),
        status: 'available',
        currentOrder: null,
        lastCleaned: new Date().toISOString(),
        reservations: [],
        position: { x: Math.random() * 400 + 50, y: Math.random() * 300 + 50 }
      };
      setTables([...tables, newTable]);
    } else if (modalType === 'edit') {
      setTables(tables.map(table => 
        table.id === selectedTable.id 
          ? { ...table, ...formData, capacity: parseInt(formData.capacity) }
          : table
      ));
    }
    closeModal();
  };

  const handleDelete = (table) => {
    setTableToDelete(table);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setTables(tables.filter(table => table.id !== tableToDelete.id));
    setShowDeleteConfirm(false);
    setTableToDelete(null);
  };
  
  const cancelDelete = () => {
    setShowDeleteConfirm(false);
    setTableToDelete(null);
  }

  const updateTableStatus = (id, newStatus) => {
    setTables(tables.map(table =>
      table.id === id ? { ...table, status: newStatus } : table
    ));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Table Management</h1>
          <p className="text-gray-600 mt-1">Manage restaurant tables and seating arrangements</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1 rounded-md text-sm transition-colors ${
                viewMode === 'grid' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
              }`}
            >
              Grid View
            </button>
            <button
              onClick={() => setViewMode('layout')}
              className={`px-3 py-1 rounded-md text-sm transition-colors ${
                viewMode === 'layout' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
              }`}
            >
              Layout View
            </button>
          </div>
          <button
            onClick={() => openModal('add')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Table</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Tables</p>
              <p className="text-2xl font-bold text-gray-900">{tables.length}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Grid3X3 className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Available</p>
              <p className="text-2xl font-bold text-green-600">{tables.filter(t => t.status === 'available').length}</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Occupied</p>
              <p className="text-2xl font-bold text-red-600">{tables.filter(t => t.status === 'occupied').length}</p>
            </div>
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Capacity</p>
              <p className="text-2xl font-bold text-purple-600">{tables.reduce((sum, table) => sum + table.capacity, 0)}</p>
            </div>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search tables by number, location, or notes..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>
              ))}
            </select>
            <select
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
            >
              <option value="all">All Locations</option>
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTables.map((table) => (
            <div key={table.id} className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center border-2 ${getStatusColor(table.status)}`}>
                      {getStatusIcon(table.status)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{table.tableNumber}</h3>
                      <p className="text-sm text-gray-500">{table.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {getShapeIcon(table.shape)}
                    <span className="text-sm text-gray-500">{table.capacity} seats</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Status:</span>
                    <select
                      className={`text-xs px-2 py-1 rounded-full border-0 ${getStatusColor(table.status)}`}
                      value={table.status}
                      onChange={(e) => updateTableStatus(table.id, e.target.value)}
                    >
                      {statuses.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Shape:</span>
                    <span className="text-gray-900">{table.shape}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Last Cleaned:</span>
                    <span className="text-gray-900">{new Date(table.lastCleaned).toLocaleTimeString()}</span>
                  </div>
                </div>

                {table.notes && (
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">{table.notes}</p>
                  </div>
                )}

                {table.currentOrder && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">Current Order: {table.currentOrder}</p>
                  </div>
                )}

                {table.reservations.length > 0 && (
                  <div className="mb-4 p-3 bg-yellow-50 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      Reserved: {table.reservations[0].time} - {table.reservations[0].party}
                    </p>
                  </div>
                )}

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => openModal('view', table)}
                    className="flex-1 bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center space-x-1"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => openModal('edit', table)}
                    className="flex-1 bg-blue-100 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-200 transition-colors flex items-center justify-center space-x-1"
                  >
                    <Edit2 className="w-4 h-4" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(table)}
                    className="bg-red-100 text-red-700 px-3 py-2 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
              </div>
            </div>
          </div>
        ))}
        </div>
      )}

      {/* Layout View */}
      {viewMode === 'layout' && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Restaurant Floor Plan</h3>
          <div className="relative bg-gray-50 rounded-lg h-96 overflow-hidden">
            {filteredTables.map((table) => (
              <div
                key={table.id}
                className={`absolute w-16 h-16 rounded-lg border-2 flex items-center justify-center cursor-pointer transition-all hover:scale-110 ${getStatusColor(table.status)}`}
                style={{
                  left: `${table.position.x}px`,
                  top: `${table.position.y}px`,
                }}
                onClick={() => openModal('view', table)}
              >
                <div className="text-center">
                  <div className="text-xs font-bold">{table.tableNumber}</div>
                  <div className="text-xs">{table.capacity}p</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-100 border border-green-200 rounded"></div>
              <span className="text-sm text-gray-600">Available</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-100 border border-red-200 rounded"></div>
              <span className="text-sm text-gray-600">Occupied</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-100 border border-yellow-200 rounded"></div>
              <span className="text-sm text-gray-600">Reserved</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-100 border border-gray-200 rounded"></div>
              <span className="text-sm text-gray-600">Maintenance</span>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && modalType !== 'view' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">
                  {modalType === 'add' ? 'Add New Table' : 'Edit Table'}
                </h2>
                <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Table Number</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={formData.tableNumber}
                    onChange={(e) => setFormData({...formData, tableNumber: e.target.value})}
                    placeholder="e.g., T001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Capacity</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={formData.capacity}
                    onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  >
                    <option value="">Select Location</option>
                    {locations.map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Shape</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={formData.shape}
                    onChange={(e) => setFormData({...formData, shape: e.target.value})}
                  >
                    {shapes.map(shape => (
                      <option key={shape} value={shape}>{shape.charAt(0).toUpperCase() + shape.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="Any special notes about this table..."
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                />
                <span className="ml-2 text-sm text-gray-700">Table is active and available for use</span>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={closeModal}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {showModal && modalType === 'view' && selectedTable && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Table Details - {selectedTable.tableNumber}</h2>
                <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Table Information</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Table Number:</span>
                      <span className="font-medium">{selectedTable.tableNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Capacity:</span>
                      <span className="font-medium">{selectedTable.capacity} people</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location:</span>
                      <span className="font-medium">{selectedTable.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shape:</span>
                      <span className="font-medium">{selectedTable.shape}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Current Status</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(selectedTable.status)}`}>
                        {selectedTable.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Active:</span>
                      <span className="font-medium">{selectedTable.isActive ? 'Yes' : 'No'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Last Cleaned:</span>
                      <span className="font-medium">{new Date(selectedTable.lastCleaned).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {selectedTable.notes && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Notes</h4>
                  <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">{selectedTable.notes}</p>
                </div>
              )}

              {selectedTable.currentOrder && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Current Order</h4>
                  <p className="text-blue-600 bg-blue-50 p-3 rounded-lg">Order ID: {selectedTable.currentOrder}</p>
                </div>
              )}

              {selectedTable.reservations.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Reservations</h4>
                  <div className="space-y-2">
                    {selectedTable.reservations.map((reservation, index) => (
                      <div key={index} className="flex justify-between p-2 bg-yellow-50 rounded-lg">
                        <span className="text-sm text-yellow-800">{reservation.party}</span>
                        <span className="text-sm text-yellow-800 font-medium">{reservation.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal (NEWLY ADDED) */}
      {showDeleteConfirm && tableToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
              <Trash2 className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-gray-900">Delete Table?</h3>
            <p className="mt-2 text-sm text-gray-500">
              Are you sure you want to delete table **{tableToDelete.tableNumber}**? This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-center space-x-4">
              <button
                onClick={cancelDelete}
                className="flex-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 rounded-md border border-transparent bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TableAdmin;