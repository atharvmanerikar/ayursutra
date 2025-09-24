import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AppContext from '../context/AppContext';

export default function ProtectedRoute({ allow, children }) {
  const { userRole } = useContext(AppContext) || {};
  if (!userRole) {
    return <Navigate to="/login" replace />;
  }
  if (allow && !allow.includes(userRole)) {
    // Redirect authenticated users to their own dashboard
    const fallback = userRole === 'patient' ? '/patient' : userRole === 'doctor' ? '/doctor' : '/admin';
    return <Navigate to={fallback} replace />;
  }
  return children;
}
