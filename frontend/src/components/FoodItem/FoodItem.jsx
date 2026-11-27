import React, { useContext, useEffect, useState } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart, url } = useContext(StoreContext); const [imageError, setImageError] = useState(false)
  useEffect(() => setImageError(false), [image]); const imageUrl = image?.startsWith("http") ? image : `${url}/images/${image}`
  return <div className='food-item'><div className='food-item-img-container'><img className='food-item-image' src={imageError ? assets.food_1 : imageUrl} onError={() => setImageError(true)} alt={name} loading="lazy" />{!cartItems[id] ? <button type="button" className="food-add-button" onClick={() => addToCart(id)} aria-label={`Add ${name} to cart`}><img className='add' src={assets.add_icon_white} alt="" /></button> : <div className='food-item-counter'><button type="button" onClick={() => removeFromCart(id)} aria-label={`Remove one ${name}`}><img src={assets.remove_icon_red} alt="" /></button><p>{cartItems[id]}</p><button type="button" onClick={() => addToCart(id)} aria-label={`Add one ${name}`}><img src={assets.add_icon_green} alt="" /></button></div>}</div><div className='food-item-info'><div className='food-item-name-rating'><p>{name}</p><img src={assets.rating_starts} alt="Rated highly" /></div><p className='food-item-desc'>{description}</p><p className='food-item-price'>${Number(price).toFixed(2)}</p></div></div>
}
export default FoodItem
