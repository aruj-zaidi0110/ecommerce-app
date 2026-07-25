import {
  useEffect,
  useState
} from "react";

import {
  getMyOrders
} from "../services/orderService";

import type {
  OrderResponse
} from "../types/orderResponse";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

function OrdersPage() {

  const [orders,
    setOrders] =
      useState<OrderResponse[]>([]);

  const [loading,
    setLoading] =
      useState(true);

  const[error,setError]= useState("");    

  useDocumentTitle("Order");

  useEffect(() => {

    const loadOrders =
      async () => {

      try {

        const data =
          await getMyOrders();

        setOrders(data);

      } catch (error) {

        console.error(error);
        setError("Failed to load orders");

      } finally {

        setLoading(false);

      }
    };

    loadOrders();

  }, []);

  if (loading) {
     return <Loader />;
  }

  return (
    <div>

      <h2>My Orders</h2>
      {error && (
        <ErrorMessage message={error}/>
      )}

      {orders.length === 0 ? (

        <p>
          No orders found.
        </p>

      ) : (

        orders.map(order => (

          <div key={order.id}>

            <h3>
              Order #{order.id}
            </h3>

            <p>
              Date:
              {" "}
              {
                new Date(
                  order.orderDate
                ).toLocaleDateString()
              }
            </p>

            <p>
              Total:
              ₹ {order.totalAmount}
            </p>

            <h4>Items</h4>

            {order.items.map(item => (

              <div
                key={
                  item.productId
                }
              >
                <p>
                  {item.productName}
                  {" "}
                  x
                  {" "}
                  {item.quantity}
                </p>
              </div>

            ))}

            <hr />

          </div>

        ))
      )}
    </div>
  );
}

export default OrdersPage;