import { useContext } from 'react';
import { AuthContext } from '../context/authcontext';

/**
 * Custom hook to access the authentication context.
 * This hook provides a convenient way for components to get the
 * current user, authentication state, and login/logout functions.
 * It ensures the hook is used within an AuthProvider to prevent errors.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  // If the context is null, it means the hook was called outside of the AuthProvider.
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  // Return the context value (e.g., { user, login, logout, isLoading })
  return context;
};
