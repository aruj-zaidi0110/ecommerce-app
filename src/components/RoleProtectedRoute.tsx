import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

interface RoleProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles: string[];
}

function RoleProtectedRoute({
    children,
    allowedRoles
}: RoleProtectedRouteProps) {

    const isAuthenticated = useSelector(
        (state: RootState) => state.auth.isAuthenticated
    );

    const role = useSelector(
        (state: RootState) => state.auth.role
    );

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (!role || !allowedRoles.includes(role)) {
        return <Navigate to="/access-denied" replace />;
    }

    return <>{children}</>;
}

export default RoleProtectedRoute;