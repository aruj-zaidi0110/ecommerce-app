import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/store";
import { increaseQuantity, decreaseQuantity,removeFromCart, clearCart } from "../features/cart/cartSlice";
import { placeOrder } from "../services/orderService";
import type { CreateOrderRequest } from "../types/order";
import {toast} from "react-toastify";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

function CartPage(){
    const items = useSelector((state:RootState)=> state.cart.items);
    const testData="";
    console.log("CartPage rendered",testData);
    console.log("Hello");
    const dispatch = useDispatch();
    const grandTotal = items.reduce((total,item)=> total + item.price * item.quantity,0);
    useDocumentTitle("Cart");
    const handlePlaceOrder = async()=>{
        try{
       const order:CreateOrderRequest = {
            items: items.map(item=>({
                productId: item.id,
                price:item.price,
                quantity: item.quantity
            }))
        };
        await placeOrder(order);
        dispatch(clearCart());
        toast.success("Order placed successfully");
        }catch(error){
            console.error(error);
            toast.error("Failed to place order");
        }
    };
    return(
        <div>
            <h2>Shopping Cart</h2>
            <h3> Grand Total: ₹ {grandTotal}</h3>
            {items.length === 0 ? (<p>Your cart is empty.</p>):(
             items.map(item=>(
                <div key={item.id}>
                    <h3>{item.name}</h3>
                  <p>  Price: ₹ {item.price}</p>
                  <p>
                   Quantity: {item.quantity} {" "}
                   <button onClick={()=> dispatch(decreaseQuantity(item.id))}>-</button>{" "}
                 <button onClick={()=> dispatch(increaseQuantity(item.id))}> + </button>{" "}
                 <button onClick={()=>dispatch(removeFromCart(item.id))}>Remove</button>{" "}
                  </p>
                  <p>Total: ₹ {item.price * item.quantity}</p>              
                  <hr/>
                </div>
             ))
            )}
            {items.length>0 &&(
<button onClick={handlePlaceOrder}>Place Order</button>
            )}
             
        </div>
    );
}

export default CartPage;
