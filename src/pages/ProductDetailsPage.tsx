import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../services/productService";
import type { Product } from "../types/product";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

function ProductDetailsPage() {

    const { id } = useParams();
    const[product,setProduct] = useState<Product|null>(null);
    const[loading,setLoading] = useState(true);
    useDocumentTitle("Product Details");

    useEffect(()=>{
        const loadProduct = async ()=>{
        try{
        const data = await getProductById(Number(id));
        setProduct(data);

        }catch(error){
            console.error(error);
        }finally{
            setLoading(false);
        }
    };
    loadProduct();
    },[id]);

    if(loading){
        return <h2>Loading....</h2>
    }
    if(!product){
  return <h2>Product not found.</h2>
    }

    return (
        <div>
            <h2>{product.name}</h2>
            <p>
               Price: ₹ {product.price}
            </p>

              <p>
                {product.description}
            </p>
            
        </div>
    );
}

export default ProductDetailsPage;