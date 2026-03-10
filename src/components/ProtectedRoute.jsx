import React from 'react';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    // If not logged in, this will be handled by App.js to show login page
    return null;
  }

  return children;
};

export default ProtectedRoute;