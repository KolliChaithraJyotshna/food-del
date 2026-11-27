import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);
const StoreContextProvider = ({ children }) => {
  const url = (import.meta.env.VITE_API_URL || "http://localhost:4000").replace(/\/$/, "");
  const [food_list, setFoodList] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [token, setTokenState] = useState(() => localStorage.getItem("token") || "");
  const fetchFoodList = useCallback(async () => {
    try { const response = await axios.get(`${url}/api/food/list`); if (response.data.success) setFoodList(response.data.data); }
    catch (error) { console.error("Unable to load menu:", error); }
  }, [url]);
  const loadCartData = useCallback(async (authToken = token) => {
    if (!authToken) return;
    try { const response = await axios.post(`${url}/api/cart/get`, {}, { headers: { token: authToken } }); if (response.data.success) setCartItems(response.data.cartData || {}); }
    catch (error) { console.error("Unable to load cart:", error); }
  }, [url, token]);
  useEffect(() => { fetchFoodList(); }, [fetchFoodList]);
  useEffect(() => { if (token) loadCartData(token); }, [token, loadCartData]);
  const setToken = (nextToken) => { setTokenState(nextToken || ""); if (nextToken) localStorage.setItem("token", nextToken); else localStorage.removeItem("token"); };
  const addToCart = async (itemId) => { setCartItems((previous) => ({ ...previous, [itemId]: Math.min((previous[itemId] || 0) + 1, 50) })); if (token) try { await axios.post(`${url}/api/cart/add`, { itemId }, { headers: { token } }); } catch (error) { console.error("Unable to sync cart:", error); } };
  const removeFromCart = async (itemId) => { setCartItems((previous) => { const quantity = Math.max((previous[itemId] || 0) - 1, 0); if (!quantity) { const next = { ...previous }; delete next[itemId]; return next; } return { ...previous, [itemId]: quantity }; }); if (token) try { await axios.post(`${url}/api/cart/remove`, { itemId }, { headers: { token } }); } catch (error) { console.error("Unable to sync cart:", error); } };
  const getTotalCartAmount = () => food_list.reduce((sum, food) => sum + food.price * (cartItems[food._id] || 0), 0);
  const contextValue = useMemo(() => ({ food_list, cartItems, setCartItems, addToCart, removeFromCart, getTotalCartAmount, url, token, setToken, loadCartData, fetchFoodList }), [food_list, cartItems, url, token, loadCartData, fetchFoodList]);
  return <StoreContext.Provider value={contextValue}>{children}</StoreContext.Provider>;
};
export default StoreContextProvider;
