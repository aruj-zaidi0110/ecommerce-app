import {useState} from "react";
import { createProduct } from "../services/productService";
import { toast } from "react-toastify";

function AddProductPage(){
const[name,setName]= useState("");
const[price,setPrice]=useState(0);
const[description,setDescription]= useState("");

const handleSubmit = async( e: React.FormEvent<HTMLFormElement>)=>{
e.preventDefault();
try{
    await createProduct({name,price,description});
    toast.success("Product created",{
          toastId: "save-success"
    });
    setName("");
    setPrice(0);
    setDescription("");

}catch(error){
    console.error(error);
}
};
return(
    <div>
   <h2>Add Product</h2>
    <form onSubmit={handleSubmit}>
       <div>
        <label>Name</label>
        <br/>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
       </div>

       <br/>

       <div>
        <label>Price</label>
        <br/>
        <input type="number" value={price} onChange={(e)=>setPrice(Number(e.target.value))}/>
       </div>
         <br />

         <div>
            <label>Description</label>
            <br/>
            <textarea value={description} onChange={(e)=>setDescription(e.target.value)}/>
         </div>
          
         <br/>

         <button type="submit">Save Product</button>

    </form>

    </div>
);

}

export default AddProductPage;