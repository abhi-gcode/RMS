import React, { useEffect } from 'react';
import { X, AlertTriangle, CheckCircle, Info, AlertCircle } from 'lucide-react';

const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  size = 'md',
  variant = 'default',
  showCloseButton = true,
  closeOnOverlayClick = true,
  actions
}) => {
  
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getSizeClasses = () => {
    switch(size) {
      case 'sm': return 'max-w-md';
      case 'md': return 'max-w-lg';
      case 'lg': return 'max-w-2xl';
      case 'xl': return 'max-w-4xl';
      case 'full': return 'max-w-full mx-4';
      default: return 'max-w-lg';
    }
  };

  const getVariantStyles = () => {
    switch(variant) {
      case 'success':
        return {
          headerBg: 'bg-green-50',
          headerText: 'text-green-800',
          icon: CheckCircle,
          iconColor: 'text-green-600'
        };
      case 'warning':
        return {
          headerBg: 'bg-yellow-50',
          headerText: 'text-yellow-800',
          icon: AlertTriangle,
          iconColor: 'text-yellow-600'
        };
      case 'error':
        return {
          headerBg: 'bg-red-50',
          headerText: 'text-red-800',
          icon: AlertCircle,
          iconColor: 'text-red-600'
        };
      case 'info':
        return {
          headerBg: 'bg-blue-50',
          headerText: 'text-blue-800',
          icon: Info,
          iconColor: 'text-blue-600'
        };
      default:
        return {
          headerBg: 'bg-white',
          headerText: 'text-gray-900',
          icon: null,
          iconColor: ''
        };
    }
  };

  const variantStyles = getVariantStyles();
  const Icon = variantStyles.icon;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && closeOnOverlayClick) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div 
        className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0"
        onClick={handleOverlayClick}
      >
        {/* Overlay */}
        <div className="fixed inset-0 transition-opacity bg-black bg-opacity-50"></div>

        {/* Modal */}
        <div className={`
          inline-block w-full ${getSizeClasses()} my-8 overflow-hidden text-left align-middle 
          transition-all transform bg-white shadow-xl rounded-2xl
        `}>
          {/* Header */}
          {(title || showCloseButton) && (
            <div className={`px-6 py-4 border-b border-gray-200 ${variantStyles.headerBg}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {Icon && (
                    <Icon className={`w-6 h-6 ${variantStyles.iconColor}`} />
                  )}
                  <h3 className={`text-lg font-semibold ${variantStyles.headerText}`}>
                    {title}
                  </h3>
                </div>
                {showCloseButton && (
                  <button
                    onClick={onClose}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Content */}
          <div className="px-6 py-4">
            {children}
          </div>

          {/* Actions */}
          {actions && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end space-x-3">
              {actions}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Confirmation Modal
export const ConfirmModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'warning'
}) => {
  const actions = (
    <>
      <button
        onClick={onClose}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
      >
        {cancelText}
      </button>
      <button
        onClick={() => {
          onConfirm();
          onClose();
        }}
        className={`px-4 py-2 text-sm font-medium text-white rounded-lg focus:outline-none focus:ring-2 ${
          variant === 'error' 
            ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500' 
            : 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500'
        }`}
      >
        {confirmText}
      </button>
    </>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      variant={variant}
      size="sm"
      actions={actions}
    >
      <p className="text-gray-600">{message}</p>
    </Modal>
  );
};

// Alert Modal
export const AlertModal = ({
  isOpen,
  onClose,
  title,
  message,
  variant = 'info',
  buttonText = 'OK'
}) => {
  const actions = (
    <button
      onClick={onClose}
      className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {buttonText}
    </button>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      variant={variant}
      size="sm"
      actions={actions}
    >
      <p className="text-gray-600">{message}</p>
    </Modal>
  );
};

// Loading Modal
export const LoadingModal = ({
  isOpen,
  title = 'Processing...',
  message = 'Please wait while we process your request.'
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {}} // Cannot close loading modal
      title={title}
      showCloseButton={false}
      closeOnOverlayClick={false}
      size="sm"
    >
      <div className="flex items-center space-x-4">
        <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="text-gray-600">{message}</p>
      </div>
    </Modal>
  );
};

export default Modal;