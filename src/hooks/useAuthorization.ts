import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

export function useAuthorization() {

    const {
        role,
        isAuthenticated
    } = useSelector(
        (state: RootState) => state.auth
    );

    const hasRole = (requiredRole: string) => {
        return role === requiredRole;
    };

    const hasAnyRole = (roles: string[]) => {
        return role !== null && roles.includes(role);
    };

    const isAdmin = () => {
        return role === "Admin";
    };

    return {
        role,
        isAuthenticated,
        hasRole,
        hasAnyRole,
        isAdmin
    };
}