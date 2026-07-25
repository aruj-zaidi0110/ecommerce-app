import { useDocumentTitle } from "../hooks/useDocumentTitle";

function NotFoundPage(){
    useDocumentTitle("Not Found");
    return <h2>404 - Not found page</h2>
}

export default NotFoundPage;