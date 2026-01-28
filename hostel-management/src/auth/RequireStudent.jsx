import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

const RequireStudent = ({ children }) => {
    const { user, isStudent } = useAuth();
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login/student" state={{ from: location }} replace />;
    }

    if (!isStudent) {
        return <Navigate to="/unauthorized" replace />;
    }

    return children;
};

export default RequireStudent;
