import axiosClient from "../api/axiosClient";
import type { CreateOrderRequest } from "../types/order";
import type { OrderResponse } from "../types/orderResponse";

export const placeOrder = async(order: CreateOrderRequest)=>{
 const response = await axiosClient.post("/orders", order);
 return response.data;
}

export const getMyOrders = async():Promise<OrderResponse[]>=>{
    const response = await axiosClient.get("/orders/my-orders");
    return response.data;
}