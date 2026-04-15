import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    if (!user) {
        // User not logged in, redirect to login
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // User logged in but does not have the required role
        // Redirect to their appropriate dashboard or home to avoid infinite loops or unauthorized access

        // Simple strategy: Redirect to home or a "Not Authorized" page. 
        // For now, redirecting to "/" is safe.
        return <Navigate to="/" replace />;
    }

    // User is authorized
    return <Outlet />;
};

export default ProtectedRoute;
