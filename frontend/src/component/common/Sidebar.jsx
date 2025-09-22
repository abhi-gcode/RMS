import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import {
  Home,
  ShoppingCart,
  Users,
  MenuSquare,
  BarChart3,
  Settings,
  CreditCard,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Coffee,
  LogOut,
  ChevronDown
} from 'lucide-react';

const Sidebar = ({ collapsed, setCollapsed }) => {
  const navigate = useNavigate(); // Initialize the hook
  const [activeTab, setActiveTab] = useState('dashboard');
  const [hoveredItem, setHoveredItem] = useState(null);

  const navigationItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: Home,
      path: '/admin/dashboard',
      allowedRoles: ['manager', 'admin'],
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: ShoppingCart,
      path: '/admin/orders',
      allowedRoles: ['manager', 'admin'],
      badge: '8',
    },
    {
      id: 'tables',
      label: 'Tables',
      icon: Users,
      path: '/admin/tables',
      allowedRoles: ['manager', 'admin'],
    },
    {
      id: 'menu',
      label: 'Menu',
      icon: MenuSquare,
      path: '/admin/menu',
      allowedRoles: ['manager', 'admin'],
    },
    {
      id: 'bookings',
      label: 'Bookings',
      icon: Calendar,
      path: '/admin/bookings',
      allowedRoles: ['manager', 'admin'],
    },
    {
      id: 'customer-menu',
      label: 'Customer Menu',
      icon: Coffee,
      path: '/menu',
      allowedRoles: ['customer'],
    },
    {
      id: 'customer-booking',
      label: 'Book a Table',
      icon: Calendar,
      path: '/booking',
      allowedRoles: ['customer'],
    },
  ];

  const bottomItems = [
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings', allowedRoles: ['admin', 'manager'] },
    { id: 'logout', label: 'Logout', icon: LogOut, path: '/login', allowedRoles: ['customer', 'manager', 'admin'] }
  ];

  const handleItemClick = (item) => {
    setActiveTab(item.id);
    navigate(item.path);
  };

  const userRole = localStorage.getItem('role') || 'customer';

  const filteredItems = navigationItems.filter(item => item.allowedRoles.includes(userRole));
  const filteredBottomItems = bottomItems.filter(item => item.allowedRoles.includes(userRole));

  const getItemClass = (itemId) => {
    const baseClass = "flex items-center w-full p-2 rounded-lg transition-colors duration-200";
    const activeClass = "bg-orange-100 text-orange-600 font-semibold";
    const inactiveClass = "text-gray-600 hover:bg-gray-100";
    return `${baseClass} ${activeTab === itemId ? activeClass : inactiveClass}`;
  };

  return (
    <aside className={`h-screen bg-white shadow-xl flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className="flex-1 overflow-y-auto p-4">
        {/* Logo or Title */}
        <div className="flex items-center justify-center p-2 mb-6">
          <Coffee className="w-8 h-8 text-orange-600" />
          {!collapsed && <span className="ml-3 text-2xl font-bold text-gray-800">Restaurant</span>}
        </div>

        {/* Navigation Items */}
        <nav>
          <ul className="space-y-2">
            {filteredItems.map(item => (
              <li key={item.id}>
                <button
                  onClick={() => handleItemClick(item)}
                  className={getItemClass(item.id)}
                >
                  <item.icon className={`w-5 h-5 ${collapsed ? 'mx-auto' : 'mr-3'}`} />
                  {!collapsed && <span className="flex-1 text-left">{item.label}</span>}
                  {item.badge && !collapsed && (
                    <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Collapsible toggle and bottom items */}
      <div className="border-t border-gray-200 p-4">
        {/* Bottom Items */}
        <ul className="space-y-2 mb-4">
          {filteredBottomItems.map(item => (
            <li key={item.id}>
              <button
                onClick={() => handleItemClick(item)}
                className={getItemClass(item.id)}
              >
                <item.icon className={`w-5 h-5 ${collapsed ? 'mx-auto' : 'mr-3'}`} />
                {!collapsed && <span className="flex-1 text-left">{item.label}</span>}
              </button>
            </li>
          ))}
        </ul>

        {/* Collapse Button */}
        <div className="flex justify-end">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
            title={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;