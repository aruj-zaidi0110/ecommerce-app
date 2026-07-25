// import CartCounter from "../components/CartCounter";

import { useDocumentTitle } from "../hooks/useDocumentTitle";

function HomePage(){
    useDocumentTitle("Home");
    return(
        <div>
            <h2> Home Page</h2>
            {/* <CartCounter/> */}
        </div>
    ); 
}

export default HomePage;