export interface CreateOrderItem{
    productId:number;
    price:number;
    quantity:number;
}

export interface CreateOrderRequest{
    items: CreateOrderItem[];
}