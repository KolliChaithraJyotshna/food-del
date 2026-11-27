import React, { useContext, useEffect, useState } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const { cartItems, food_list, removeFromCart, addToCart, getTotalCartAmount, url, token } = useContext(StoreContext)
  const navigate = useNavigate(); const subtotal = getTotalCartAmount()
  return <div className='cart'><div className="cart-items"><div className="cart-items-title"><p>Items</p><p>Title</p><p>Price</p><p>Quantity</p><p>Total</p><p>Remove</p></div><br /><hr />
    {food_list.filter((item) => cartItems[item._id] > 0).map((item) => <div key={item._id}><div className='cart-items-title cart-items-item'><img src={`${url}/images/${item.image}`} alt={item.name} /><p>{item.name}</p><p>${Number(item.price).toFixed(2)}</p><div className="cart-quantity"><button type="button" onClick={() => removeFromCart(item._id)} aria-label={`Remove one ${item.name}`}>−</button><span>{cartItems[item._id]}</span><button type="button" onClick={() => addToCart(item._id)} aria-label={`Add one ${item.name}`}>+</button></div><p>${(item.price * cartItems[item._id]).toFixed(2)}</p><button className='cross' type="button" onClick={() => { for (let count = cartItems[item._id]; count > 0; count -= 1) removeFromCart(item._id); }} aria-label={`Remove ${item.name} from cart`}>×</button></div><hr /></div>)}
    {subtotal === 0 && <p>Your cart is empty. <button type="button" onClick={() => navigate('/')}>Browse menu</button></p>}
  </div><div className="cart-bottom"><div className="cart-total"><h2>Cart Totals</h2><div><div className="cart-total-details"><p>Subtotal</p><p>${subtotal.toFixed(2)}</p></div><hr /><div className="cart-total-details"><p>Delivery Fee</p><p>${subtotal === 0 ? "0.00" : "2.00"}</p></div><hr /><div className="cart-total-details"><b>Total</b><b>${(subtotal === 0 ? 0 : subtotal + 2).toFixed(2)}</b></div></div><button disabled={subtotal === 0} onClick={() => navigate('/order')}>PROCEED TO CHECKOUT</button>{!token && subtotal > 0 && <p>Sign in is required at checkout.</p>}</div></div></div>
}
export default Cart
