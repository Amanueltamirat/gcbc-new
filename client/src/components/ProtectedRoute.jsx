import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from './Spinner';

/**
 * <ProtectedRoute role="member">...</ProtectedRoute>  — signed-in member or admin
 * <ProtectedRoute role="admin">...</ProtectedRoute>   — admin only
 */
export default function ProtectedRoute({ role = 'member', children }) {
  const { isMember, isAdmin, loadingUser } = useAuth();
  const location = useLocation();

  if (loadingUser) {
    return (
      <div className="mx-auto max-w-content px-5 sm:px-8 py-24 flex justify-center">
        <Spinner size="md" />
      </div>
    );
  }

  const allowed = role === 'admin' ? isAdmin : isMember;

  if (!allowed) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }
  return children;
}