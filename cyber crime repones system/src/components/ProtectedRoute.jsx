import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, adminOnly = false }) => {
    const { currentUser, userProfile, loading } = useAuth();

    if (loading) return <div>Loading...</div>;

    if (!currentUser) {
        return <Navigate to="/login" />;
    }

    if (adminOnly && userProfile?.role !== 'admin') {
        // If not admin, redirect to user dashboard or home
        return <Navigate to="/dashboard" />;
    }

    return children;
};

export default ProtectedRoute;
