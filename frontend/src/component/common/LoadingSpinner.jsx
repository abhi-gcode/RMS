import React from 'react';
import { Loader2, Coffee, ChefHat } from 'lucide-react';

const LoadingSpinner = ({ 
  size = 'md', 
  variant = 'default', 
  message = 'Loading...',
  fullScreen = false 
}) => {
  
  const getSizeClasses = () => {
    switch(size) {
      case 'sm': return 'w-4 h-4';
      case 'md': return 'w-6 h-6';
      case 'lg': return 'w-8 h-8';
      case 'xl': return 'w-12 h-12';
      default: return 'w-6 h-6';
    }
  };

  const getContainerClasses = () => {
    if (fullScreen) {
      return 'fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50';
    }
    return 'flex items-center justify-center p-4';
  };

  // Simple spinner
  if (variant === 'simple') {
    return (
      <div className={getContainerClasses()}>
        <Loader2 className={`${getSizeClasses()} animate-spin text-blue-600`} />
      </div>
    );
  }

  // Dots spinner
  if (variant === 'dots') {
    return (
      <div className={getContainerClasses()}>
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    );
  }

  // Pulse spinner
  if (variant === 'pulse') {
    return (
      <div className={getContainerClasses()}>
        <div className="relative">
          <div className="w-8 h-8 bg-blue-200 rounded-full animate-ping absolute"></div>
          <div className="w-8 h-8 bg-blue-600 rounded-full animate-pulse"></div>
        </div>
      </div>
    );
  }

  // Restaurant themed spinner
  if (variant === 'restaurant') {
    return (
      <div className={getContainerClasses()}>
        <div className="text-center">
          <div className="relative mb-4">
            <ChefHat className="w-12 h-12 text-blue-600 animate-bounce mx-auto" />
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
              <div className="flex space-x-1">
                <div className="w-1 h-1 bg-orange-500 rounded-full animate-pulse"></div>
                <div className="w-1 h-1 bg-orange-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                <div className="w-1 h-1 bg-orange-500 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-600 font-medium">{message}</p>
        </div>
      </div>
    );
  }

  // Card loading skeleton
  if (variant === 'skeleton') {
    return (
      <div className="space-y-4 p-4">
        <div className="animate-pulse">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="h-3 bg-gray-300 rounded w-1/2"></div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-300 rounded"></div>
            <div className="h-4 bg-gray-300 rounded w-5/6"></div>
            <div className="h-4 bg-gray-300 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    );
  }

  // Default spinner with message
  return (
    <div className={getContainerClasses()}>
      <div className="text-center">
        <div className="relative mb-4">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
          <Coffee className="w-6 h-6 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
        </div>
        {message && (
          <p className="text-sm text-gray-600 font-medium">{message}</p>
        )}
      </div>
    </div>
  );
};

// Page Loading Component
export const PageLoading = ({ message = 'Loading page...' }) => (
  <LoadingSpinner 
    variant="restaurant" 
    message={message} 
    fullScreen={true} 
  />
);

// Button Loading Component
export const ButtonLoading = ({ size = 'sm' }) => (
  <Loader2 className={`${size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} animate-spin`} />
);

// Table Loading Component
export const TableLoading = ({ rows = 5, cols = 4 }) => (
  <div className="space-y-3">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="animate-pulse flex space-x-4">
        {Array.from({ length: cols }).map((_, j) => (
          <div key={j} className="flex-1 h-4 bg-gray-300 rounded"></div>
        ))}
      </div>
    ))}
  </div>
);

// Card Loading Component
export const CardLoading = () => (
  <div className="bg-white p-6 rounded-lg shadow-sm border animate-pulse">
    <div className="flex items-center space-x-4 mb-4">
      <div className="w-10 h-10 bg-gray-300 rounded-lg"></div>
      <div className="flex-1">
        <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-300 rounded w-1/2"></div>
      </div>
    </div>
    <div className="space-y-2">
      <div className="h-3 bg-gray-300 rounded"></div>
      <div className="h-3 bg-gray-300 rounded w-5/6"></div>
    </div>
  </div>
);

export default LoadingSpinner;