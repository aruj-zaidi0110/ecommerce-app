import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

function AccessDeniedPage() {

    useDocumentTitle("Access Denied");

    return (
        <div>
            <h2>403 - Access Denied</h2>

            <p>
                You do not have permission to access this page.
            </p>

            <Link to="/products">
                Go to Products
            </Link>
        </div>
    );
}

export default AccessDeniedPage;