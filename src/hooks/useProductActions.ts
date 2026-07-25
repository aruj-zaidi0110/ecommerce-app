import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store/store";

import { addToCart } from "../features/cart/cartSlice";

import { deleteProduct } from "../services/productService";

import { fetchProducts } from "../features/products/productSlice";
import type { Product } from "../types/product";


export function useProductActions(
    pageNumber: number,
    pageSize: number,
    sortBy: string,
    searchTerm: string
) {

    const dispatch =
        useDispatch<AppDispatch>();

     const handleDelete = async(id:number)=>{
    const confirmed = window.confirm("Delete this product?");
    if(!confirmed){
       return;
    }
    try{
        await deleteProduct(id);
       dispatch(fetchProducts({pageNumber,pageSize,sortBy,searchTerm}));
    }catch(error){
    console.error(error);
    }
   };

    const handleAddToCart = (product:Product)=>{
              dispatch(addToCart({
                id:product.id,
                name:product.name,
                price:product.price
              }))
            }

    return {

        handleDelete,

        handleAddToCart

    };

}