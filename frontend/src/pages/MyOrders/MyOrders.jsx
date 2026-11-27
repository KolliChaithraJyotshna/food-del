import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";

const MyOrders = () => {
  const { url, token } = useContext(StoreContext); const [orders, setOrders] = useState([]); const [error, setError] = useState("");
  useEffect(() => { let mounted = true; if (!token) { setError("Please sign in to view your orders."); return () => { mounted = false }; } axios.post(`${url}/api/order/userorders`, {}, { headers: { token } }).then(({ data }) => { if (mounted && data.success) setOrders(data.data); }).catch((requestError) => { if (mounted) setError(requestError.response?.data?.message || "Could not load your orders."); }); return () => { mounted = false }; }, [url, token]);
  return <main className="my-orders"><h1>My orders</h1>{error && <p role="alert">{error}</p>} {orders.length === 0 && !error && <p>You have no paid orders yet.</p>} {orders.map((order) => <article className="my-order-card" key={order._id}><div><strong>Order {order._id.slice(-8).toUpperCase()}</strong><p>{new Date(order.date).toLocaleString()}</p></div><div>{order.items.map((item) => <p key={item._id}>{item.quantity} × {item.name}</p>)}</div><strong>${Number(order.amount).toFixed(2)}</strong><span>{order.status}</span></article>)}</main>;
};
export default MyOrders;
