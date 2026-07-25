import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById, updateProduct } from "../services/productService";
import {toast} from "react-toastify";
import { useDocumentTitle } from "../hooks/useDocumentTitle";


function EditProductPage(){
    const {id} = useParams();
    const navigate = useNavigate();

    const[name,setName]=useState("");
    const[price,setPrice]=useState(0);
    const[description,setDescription]=useState("");

  const[loading,setLoading]=useState(true);
  useDocumentTitle("Edit Product Page");

  useEffect(()=>{
    const loadProduct = async ()=>{
        try{
            const product = await getProductById(Number(id));
            setName(product.name);
            setPrice(product.price);
            setDescription(product.description);

        }catch(error){
            console.error(error);
        }finally{
            setLoading(false);
        }
    };
    loadProduct();
  },[id]);

  const handleSubmit = async( e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    try{
        await updateProduct(Number(id),{name,price,description});
        toast.success('Product Updated');
        navigate('/products');
    }catch(error){
        console.error(error);
    }
  };

  if(loading){
return <h2>Loading......</h2>
  }
  return(
    <div>
        <h2>Edit Product</h2>
        <form onSubmit={handleSubmit}>
           <input type="text" value={name} onChange={(e)=> setName(e.target.value)}/> <br/><br/>
           <input type="number" value={price} onChange={(e)=> setPrice(Number(e.target.value))}/> <br/><br/>
           <textarea value={description} onChange={(e)=> setDescription(e.target.value)}/> <br/><br/>
           <button type="submit">
            Update Product
           </button>
        </form>
    </div>
  );   

}

export default EditProductPage;