import React, { useState, useContext } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const PlaceOrder = () => {
  const { getTotalCartAmount, cartItems, food_list, url, token } = useContext(StoreContext)
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [address, setAddress] = useState({ firstName: "", lastName: "", email: "", street: "", city: "", state: "", zipcode: "", country: "", phone: "" })
  const change = (event) => setAddress((current) => ({ ...current, [event.target.name]: event.target.value }))
  const subtotal = getTotalCartAmount()

  const submitOrder = async (event) => {
    event.preventDefault()
    if (!token) return navigate("/", { state: { showLogin: true } })
    const items = food_list.filter((food) => cartItems[food._id] > 0).map((food) => ({ _id: food._id, quantity: cartItems[food._id] }))
    if (!items.length) return setError("Your cart is empty. Add some food before checking out.")
    setSubmitting(true)
    setError("")
    try {
      const response = await axios.post(`${url}/api/order/place`, { items, amount: subtotal + 2, address }, { headers: { token } })
      if (response.data.success && response.data.session_url) window.location.assign(response.data.session_url)
      else setError(response.data.message || "Unable to start checkout.")
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to connect to the payment service.")
    } finally {
      setSubmitting(false)
    }
  }

  const field = (name, placeholder, type = "text") => <input name={name} type={type} placeholder={placeholder} value={address[name]} onChange={change} required />
  return <form className='place-order' onSubmit={submitOrder}>
    <div className="place-order-left">
      <p className='title'>Delivery Information</p>
      <div className="multi-fields">{field("firstName", "First name")}{field("lastName", "Last name")}</div>
      {field("email", "Email address", "email")}{field("street", "Street")}
      <div className="multi-fields">{field("city", "City")}{field("state", "State")}</div>
      <div className="multi-fields">{field("zipcode", "Zip code")}{field("country", "Country")}</div>
      {field("phone", "Phone", "tel")}
    </div>
    <div className="place-order-right"><div className="cart-total">
      <h2>Cart Totals</h2><div>
        <div className="cart-total-details"><p>Subtotal</p><p>${subtotal.toFixed(2)}</p></div><hr />
        <div className="cart-total-details"><p>Delivery Fee</p><p>${subtotal === 0 ? "0.00" : "2.00"}</p></div><hr />
        <div className="cart-total-details"><b>Total</b><b>${(subtotal === 0 ? 0 : subtotal + 2).toFixed(2)}</b></div>
      </div>
      {error && <p role="alert" className="checkout-error">{error}</p>}
      <button type='submit' disabled={submitting || subtotal === 0}>{submitting ? "REDIRECTING…" : "PROCEED TO PAYMENT"}</button>
      {!token && <p>Please sign in before placing your order.</p>}
    </div></div>
  </form>
}

export default PlaceOrder
