/**
 * A collection of utility functions for formatting data.
 */

/**
 * Formats a number as Indian currency (INR).
 * @param {number} amount - The number to format.
 * @returns {string} The formatted currency string, e.g., "₹1,250".
 */
export const formatCurrency = (amount) => {
  if (typeof amount !== 'number') return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

/**
 * Capitalizes the first letter of a string.
 * @param {string} str - The string to capitalize.
 * @returns {string} The capitalized string.
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Formats a date string into a readable format.
 * @param {string} dateString - The date string to format.
 * @returns {string} The formatted date string, e.g., "Feb 25, 2024".
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

/**
 * Formats a date and time string into a readable format.
 * @param {string} dateTimeString - The date and time string to format.
 * @returns {string} The formatted date and time string.
 */
export const formatDateTime = (dateTimeString) => {
  if (!dateTimeString) return 'N/A';
  const options = { year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric' };
  return new Date(dateTimeString).toLocaleDateString('en-US', options);
};

/**
 * Returns a Tailwind CSS class for a status badge.
 * @param {string} status - The status string (e.g., 'pending', 'confirmed').
 * @returns {string} The appropriate Tailwind class.
 */
export const getStatusColor = (status) => {
  switch(status) {
    case 'pending':
    case 'preparing':
      return 'bg-yellow-100 text-yellow-800';
    case 'confirmed':
    case 'completed':
    case 'delivered':
      return 'bg-green-100 text-green-800';
    case 'cancelled':
    case 'rejected':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};