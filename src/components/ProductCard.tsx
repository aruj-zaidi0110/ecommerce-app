import { Link } from "react-router-dom";
import type { Product } from "../types/product";

interface ProductCardProps{
    product:Product;
    role:string|null;
    onDelete: (id:number)=>void;
    onAddToCart:(product:Product)=>void;
}


function ProductCard({
product,
role,
onDelete,
onAddToCart
}:ProductCardProps){
    return(
        <div>
                             <h3>{product.name}</h3>
                            <p>Price: ₹ {product.price}</p>
                             <p>{product.description}</p>

                             <Link to={`/products/${product.id}`}>
                             View Details
                             </Link>

                             { role === "Admin" && (
                              <>
                              {" | "}
                             <Link to={`/products/edit/${product.id}`}>
                             Edit
                            </Link>
                              </>
                             )
                             }
                             { role === "Admin" &&  (
                              <>
                                {" | "}
                            <button onClick={()=>onDelete(product.id)}>Delete</button>
                              </>
                             )
                             }
                                {" | "}
                             <button onClick={() =>
                                          onAddToCart(product)
                                               }
                                >
                             Add To Cart
                             </button>
                          
                             <hr/>
                        
        </div>
    );
}


export default ProductCard;
