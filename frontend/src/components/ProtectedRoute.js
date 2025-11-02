import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ user, children, roles }) => {
  if (!user) {
    return <Navigate to="/prisijungti" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/prisijungti" replace />;
  }

  return children;
};

export default ProtectedRoute;
