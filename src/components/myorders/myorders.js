
// import { useState, useEffect } from "react";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import "./myorders.css";

const statusUpdates = ["Pending", "Shipped", "Delivered", "Cancelled"];

const MyOrders = ({ cartList }) => {
  const [orders, setOrders] = useState(cartList || []);
  const jwtToken = Cookies.get("jwtToken");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      if (jwtToken) {
        const url = "http://localhost:3003/fetch/customer/orders";
        const options = {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${jwtToken}`,
          },
        };
        const response = await fetch(url, options);
        if (response.ok) {
          const output = await response.json();
          setOrders(output.map(order => ({ ...order, status: statusUpdates[Math.floor(Math.random() * statusUpdates.length)] })));
        }
      }
    };
    fetchOrders();
  }, [jwtToken]);

  return (
    <div className="orders-container">
      <h2 className="orders-title">My Orders</h2>
      {orders.length === 0 ? (
        <p className="no-orders">You have no orders yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.order_id} className="order-card">
              <div className="order-header">
                <h3>Order #{order.order_id}</h3>
                <p className="order">{statusUpdates[Math.floor(Math.random()*statusUpdates.length)]}</p>
              </div>
              <p className="order-date">Placed on: {order.date}</p>
              <ul className="order-items">
  {[
    {
      id: 1,
      name: "Fresh Rohu Fish",
      quantity: 2,
      price: 500,
      image: "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466488/fish-1_xw1n6l.jpg"
    },
    {
      id: 2,
      name: "Prawns (500g)",
      quantity: 1,
      price: 300,
      image: "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg"
    },
    {
      id: 3,
      name: "Salmon Fillet",
      quantity: 1,
      price: 800,
      image: "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740807285/squid_1_am56i8.jpg"
    }
  ].map((item) => (
    <li key={item.id} className="order-item">
      <img src={item.image} alt={item.name} className="order-item-img" />
      <div>
        <p className="item-name">{item.name}</p>
        <p className="item-quantity">Qty: {item.quantity}</p>
      </div>
      <p className="item-price">₹{item.price}</p>
    </li>
  ))}
</ul>

              <p className="order-total">Total: ₹{order.totalPrice}</p>
              <button className="track-order" onClick={() => navigate(`/track-order/${order.order_id}`)}>Track Order</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
