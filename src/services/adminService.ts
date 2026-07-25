import axiosClient from "../api/axiosClient";

export const getAllOrders = async()=>{
    const response = await axiosClient.get("/admin/orders");
    return  response.data;
}

export const updateOrderStatus = async(orderId:number, status:string)=>{
const response = await axiosClient.put(`/admin/orders/${orderId}/status`,
        {
            status: status
        }
);
return response.data;
}