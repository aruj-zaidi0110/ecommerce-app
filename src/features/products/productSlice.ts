import {createSlice,createAsyncThunk} from "@reduxjs/toolkit";
import {getProducts} from "../../services/productService";
import type { Product } from "../../types/product";
// Step 11.2
export const fetchProducts =
  createAsyncThunk(
    "products/fetchProducts",

    async ({pageNumber,pageSize,sortBy,searchTerm}:{pageNumber:number,pageSize:number,sortBy:string,searchTerm:string}) => {

      const products =
        await getProducts(pageNumber,pageSize,sortBy,searchTerm);

      return products;
    }
);
// Step 11.3
interface ProductState {

  products: Product[];

  loading: boolean;

  error: string | null;

  totalCount:number;

  pageSize:number;

  pageNumber:number;
}
const initialState: ProductState = {

  products: [],

  loading: false,

  error: null,

  totalCount:0,

  pageNumber:1,

  pageSize:2
};

// Step 11.4
const productSlice =
  createSlice({

    name: "products",

    initialState,

    reducers: {},

    extraReducers: (builder) => {

      builder

        .addCase(
          fetchProducts.pending,
          (state) => {

            state.loading = true;

            state.error = null;
          }
        )

        .addCase(
          fetchProducts.fulfilled,
          (state, action) => {

            state.loading = false;

            state.products =
              action.payload.items;

              state.totalCount =
              action.payload.totalCount;

              state.pageNumber =
              action.payload.pageNumber;

              state.pageSize =
              action.payload.pageSize;

              state.error=null;
          }
        )

        .addCase(
          fetchProducts.rejected,
          (state, action) => {

            state.loading = false;

            state.error =
              action.error.message ??
              "Error";
          }
        );
    }

  });


// Export Reducer
export default productSlice.reducer;