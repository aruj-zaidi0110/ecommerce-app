import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

type Props = {
children: React.ReactNode;
};

function PublicOnlyRoute({children}: Props){
    const isAuthenticated = useSelector((state: RootState)=> state.auth.isAuthenticated);
    if(isAuthenticated){
     return(
        <Navigate to="/products" replace/>
     );
    }
return <>{children}</>;
}

export default PublicOnlyRoute;