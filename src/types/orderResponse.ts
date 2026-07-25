export interface OrderItemResponse{
    productId:number;
    productName:string;
    price:number;
    quantity:number;
};

export interface OrderResponse {
  id: number;
  orderDate: string;
  totalAmount: number;
  status: string;
  items: OrderItemResponse[];
}