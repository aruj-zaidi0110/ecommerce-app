import { useState, useEffect } from "react";
import { getAllOrders, updateOrderStatus } from "../services/adminService";
import type { OrderResponse } from "../types/orderResponse";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { toast } from "react-toastify";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

function AdminOrdersPage(){
    const[orders,setOrders] = useState<OrderResponse[]>([]);
    const[loading,setLoading] = useState(true);
    const[error,setError]= useState("");
    useDocumentTitle("Admin");

    const loadOrders = async()=>{
        try{
              const data = await getAllOrders();
            setOrders(data);
        }catch(error){
            console.error(error);
            setError("Failed to load orders");
        }finally{
            setLoading(false);
        }      
    };


    useEffect(()=>{
       const fetchOrders = async()=>{
        await loadOrders();
       }
       void fetchOrders();
    },[]);


    const handleUpdateOrderStatus = async (orderId: number, status: string)=>{
        try{
          //  const response = 
            await updateOrderStatus(orderId,status);
            await loadOrders();
           // alert(response);
        }catch(error){
            console.error(error);
            toast.error("Failed to update order status.");
        }
    };
  
     if(loading){
       return <Loader />;
     }
    
    return(
    <div style={{ padding: "20px" }}>

      <h2>Admin Orders Dashboard</h2>
      
      {
  error &&
  (
    <ErrorMessage
      message={error}
    />
  )
}

      {orders.length === 0 ? (

        <p>No orders found.</p>

      ) : (

        orders.map(order => (

          <div
            key={order.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "5px"
            }}
          >

            <h3>
              Order #{order.id}
            </h3>

            <p>
              <strong>Date:</strong>{" "}
              {
                new Date(
                  order.orderDate
                ).toLocaleDateString()
              }
            </p>

            <p>
              <strong>Total:</strong>{" "}
              ₹ {order.totalAmount}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {order.status}
            </p>

            <div>

              <label>
                Change Status:
              </label>

              {" "}

              <select
                value={order.status}
                onChange={(e) =>
                  handleUpdateOrderStatus(
                    order.id,
                    e.target.value
                  )
                }
              >
                <option value="Pending">
                  Pending
                </option>

                <option value="Processing">
                  Processing
                </option>

                <option value="Shipped">
                  Shipped
                </option>

                <option value="Delivered">
                  Delivered
                </option>
              </select>

            </div>

            <h4
              style={{
                marginTop: "15px"
              }}
            >
              Order Items
            </h4>

            {order.items.map(item => (

              <div
                key={item.productId}
                style={{
                  marginLeft: "20px"
                }}
              >

                <p>
                  <strong>
                    {item.productName}
                  </strong>
                </p>

                <p>
                  Quantity:
                  {" "}
                  {item.quantity}
                </p>

                <p>
                  Price:
                  {" "}
                  ₹ {item.price}
                </p>

                <hr />

              </div>

            ))}

          </div>

        ))

      )}

    </div>
  );

}

export default AdminOrdersPage;