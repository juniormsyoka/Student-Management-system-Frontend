/*import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
*/
// ProtectedRoute.jsx
/*import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  const isAuthenticated = sessionStorage.getItem('authToken'); // Check if the auth token exists

  return isAuthenticated ? <Outlet /> : <Navigate to="/LoginPage" replace />;
};

export default ProtectedRoute;
*/


// ProtectedRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ roles }) => {
  const isAuthenticated = sessionStorage.getItem('authToken');
  const userRole = sessionStorage.getItem('userRole'); // Assuming you store role after login

  if (!isAuthenticated) {
    return <Navigate to="/LoginPage" replace />;
  }

  if (roles && !roles.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />; // Create this route if needed
  }

  return <Outlet />;
};

export default ProtectedRoute;