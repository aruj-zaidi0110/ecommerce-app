import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import productReducer from "../features/products/productSlice";
import authReducer from "../features/auth/authSlice";
import { saveCartToStorage } from "../utils/cartStorage";


export const store = configureStore({
reducer:{
    cart: cartReducer,
     products: productReducer,
     auth: authReducer
},
});

store.subscribe(()=>{
    saveCartToStorage(store.getState().cart.items);   
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;