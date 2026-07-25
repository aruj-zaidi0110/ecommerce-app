import axiosClient from "../api/axiosClient";
import type { Product } from "../types/product";
import type { CreateProduct } from "../types/createProduct";
import type { PagedResult } from "../types/pagedResult";

export const getProducts = async (pageNumber=1, pageSize=2, sortBy="",searchTerm=""): Promise<PagedResult<Product>>=>{
    const response = await axiosClient.get(`/products?pageNumber=${pageNumber}&pageSize=${pageSize}&sortBy=${sortBy}&searchTerm=${searchTerm}`);
    console.log(searchTerm,'search term');
    return response.data;
}

export const getProductById = async (id: number) =>{
    const response = await axiosClient.get(`/products/${id}`);
    return response.data;
}

export const createProduct = async(product:CreateProduct)=>{
   const response = await axiosClient.post("/products",product);
   return response.data;
}

export const updateProduct = async (
  id: number,
  product: CreateProduct
) => {

  const response =
    await axiosClient.put(
      `/products/${id}`,
      product
    );

  return response.data;
};

export const deleteProduct = async (
  id: number
) => {

  await axiosClient.delete(
    `/products/${id}`
  );
};