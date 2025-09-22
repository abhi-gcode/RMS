import React from 'react';
import { Heart, Coffee, Wifi, Phone, Mail, MapPin } from 'lucide-react';

const Footer = ({ variant = 'default' }) => {
  // Simple footer for app pages
  if (variant === 'simple') {
    return (
      <footer className="bg-white border-t border-gray-200 py-4">
        <div className="px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Coffee className="w-4 h-4 text-blue-600" />
              <span>© 2024 RestaurantPro. All rights reserved.</span>
            </div>
            <div className="flex items-center space-x-1 mt-2 sm:mt-0">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>for restaurants</span>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // Detailed footer for landing/info pages
  return (
    <footer className="bg-gray-900 text-white">
      <div className="px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                <Coffee className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">RestaurantPro</h3>
                <p className="text-sm text-gray-400">Management System</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm mb-6">
              Complete restaurant management solution designed to streamline operations, 
              enhance customer experience, and boost your business efficiency.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                <span className="text-sm font-bold">f</span>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                <span className="text-sm font-bold">t</span>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                <span className="text-sm font-bold">in</span>
              </div>
            </div>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Features</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="hover:text-white transition-colors cursor-pointer">Order Management</li>
              <li className="hover:text-white transition-colors cursor-pointer">Table Reservations</li>
              <li className="hover:text-white transition-colors cursor-pointer">Menu Management</li>
              <li className="hover:text-white transition-colors cursor-pointer">Payment Processing</li>
              <li className="hover:text-white transition-colors cursor-pointer">Staff Management</li>
              <li className="hover:text-white transition-colors cursor-pointer">Analytics & Reports</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Support</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="hover:text-white transition-colors cursor-pointer">Help Center</li>
              <li className="hover:text-white transition-colors cursor-pointer">Documentation</li>
              <li className="hover:text-white transition-colors cursor-pointer">Video Tutorials</li>
              <li className="hover:text-white transition-colors cursor-pointer">Community Forum</li>
              <li className="hover:text-white transition-colors cursor-pointer">Contact Support</li>
              <li className="hover:text-white transition-colors cursor-pointer">System Status</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <div className="space-y-4 text-sm text-gray-300">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>123 Restaurant St, Food City, FC 12345</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-green-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-red-400" />
                <span>support@restaurantpro.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Wifi className="w-4 h-4 text-purple-400" />
                <span>24/7 Online Support</span>
              </div>
            </div>

            {/* Status Indicators */}
            <div className="mt-6 p-4 bg-gray-800 rounded-lg">
              <h5 className="text-sm font-medium mb-3">System Status</h5>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Server Status</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-green-400">Online</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Database</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-green-400">Active</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Payment Gateway</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-green-400">Operational</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="px-6">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
            <div className="flex items-center space-x-6">
              <span>© 2024 RestaurantPro. All rights reserved.</span>
              <span className="hidden md:block">•</span>
              <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
              <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
            </div>
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;