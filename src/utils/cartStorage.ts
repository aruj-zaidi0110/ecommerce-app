import type { CartItem } from "../types/cartItem";

const CART_Key = "cartItems";

export const saveCartToStorage = (items:CartItem[])=>{
localStorage.setItem(CART_Key,JSON.stringify(items));
};

export const loadCartFromStorage = ():CartItem[]=>{
    const data = localStorage.getItem(CART_Key);
if(!data){
return [];
}
return JSON.parse(data);
}