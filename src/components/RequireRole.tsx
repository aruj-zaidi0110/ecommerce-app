import { useAuthorization } from "../hooks/useAuthorization";

interface RequireRoleProps {
    roles: string[];
    children: React.ReactNode;
}

function RequireRole({
    roles,
    children
}: RequireRoleProps) {

    const {
        hasAnyRole
    } = useAuthorization();

    if (!hasAnyRole(roles)) {
        return null;
    }

    return <>{children}</>;
}

export default RequireRole;