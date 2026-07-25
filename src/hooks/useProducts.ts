import { useDispatch,useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import { useEffect } from "react";
import { fetchProducts } from "../features/products/productSlice";

export function useProducts(pageNumber:number,sortBy:string,searchTerm:string){
    const dispatch = useDispatch<AppDispatch>();
    const {products,loading,error,totalCount,pageSize} = useSelector((state:RootState)=> state.products);

    useEffect(() => {
  dispatch(
    fetchProducts({
      pageNumber,
      pageSize,
      sortBy,
      searchTerm
    })
  );
}, [dispatch,pageNumber,pageSize,sortBy,searchTerm]);

return {
    products,loading,error,totalCount,pageSize
};

}