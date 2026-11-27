import React, { useCallback, useEffect, useState } from 'react'
import './Orders.css'
import axios from 'axios'
import { toast } from 'react-toastify'

const statuses = ['Food Processing', 'Out for delivery', 'Delivered']
const Orders = ({ url, adminToken }) => {
  const [orders, setOrders] = useState([]); const [loading, setLoading] = useState(true)
  const fetchOrders = useCallback(async () => { try { const response = await axios.get(`${url}/api/order/list`, { headers: { 'x-admin-token': adminToken } }); if (response.data.success) setOrders(response.data.data); } catch (error) { toast.error(error.response?.data?.message || 'Unable to load orders.') } finally { setLoading(false) } }, [url, adminToken])
  useEffect(() => { fetchOrders() }, [fetchOrders])
  const updateStatus = async (orderId, status) => { try { const response = await axios.post(`${url}/api/order/status`, { orderId, status }, { headers: { 'x-admin-token': adminToken } }); if (response.data.success) { toast.success(response.data.message); fetchOrders() } } catch (error) { toast.error(error.response?.data?.message || 'Unable to update order.') } }
  return <section className="orders-page"><h2>Orders</h2>{loading ? <p>Loading orders…</p> : orders.length === 0 ? <p>No paid orders yet.</p> : <div className="orders-list">{orders.map((order) => <article className="order-card" key={order._id}><div className="order-card-icon" aria-hidden="true">▤</div><div className="order-card-main"><strong>Order #{order._id.slice(-8).toUpperCase()}</strong><p>{order.items.map((item) => `${item.quantity} × ${item.name}`).join(', ')}</p><p>{[order.address?.firstName, order.address?.lastName, order.address?.street, order.address?.city, order.address?.zipcode, order.address?.phone].filter(Boolean).join(', ')}</p><small>{new Date(order.date).toLocaleString()}</small></div><strong>${Number(order.amount).toFixed(2)}</strong><label className="order-status">Status<select value={order.status} onChange={(event) => updateStatus(order._id, event.target.value)}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label></article>)}</div>}</section>
}
export default Orders
