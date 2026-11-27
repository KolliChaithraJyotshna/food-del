import { useContext, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";

const Verify = () => {
  const { url, token, setCartItems } = useContext(StoreContext);
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("Verifying your payment…");

  useEffect(() => {
    let active = true;
    const verify = async () => {
      if (!token) {
        setMessage("Please sign in to view your order.");
        return;
      }
      try {
        const cancelled = params.get("cancelled") === "true";
        const response = await axios.post(`${url}/api/order/verify`, {
          session_id: params.get("session_id"),
          cancelled,
          order_id: params.get("order_id"),
        }, { headers: { token } });
        if (!active) return;
        if (response.data.success) {
          setCartItems({});
          setMessage("Payment confirmed! Your order is being prepared.");
        } else {
          setMessage(response.data.message || "Payment was not completed.");
        }
      } catch (error) {
        if (active) setMessage(error.response?.data?.message || "We could not verify this payment. Please contact support if you were charged.");
      }
    };
    verify();
    return () => { active = false; };
  }, [url, token, params, setCartItems]);

  return <main className="verify-page"><h1>{message}</h1><button type="button" onClick={() => navigate("/")}>Continue browsing</button></main>;
};

export default Verify;
