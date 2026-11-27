import React, { useContext, useState } from "react";
import "./LoginPopup.css";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";

const LoginPopup = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext);
  const [currState, setCurrState] = useState("Login");
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const onChangeHandler = (event) => setData((current) => ({ ...current, [event.target.name]: event.target.value }));
  const onLogin = async (event) => {
    event.preventDefault(); setError(""); setSubmitting(true);
    try {
      const endpoint = currState === "Login" ? "/api/user/login" : "/api/user/register";
      const response = await axios.post(`${url}${endpoint}`, data);
      if (!response.data.success) return setError(response.data.message || "Unable to continue.");
      setToken(response.data.token); setShowLogin(false);
    } catch (requestError) { setError(requestError.response?.data?.message || "Could not reach the server. Please try again."); }
    finally { setSubmitting(false); }
  };
  return <div className="login-popup" onClick={() => setShowLogin(false)}><form className="login-popup-container" onSubmit={onLogin} onClick={(event) => event.stopPropagation()}>
    <div className="login-popup-title"><h2>{currState}</h2><button type="button" aria-label="Close" onClick={() => setShowLogin(false)}>×</button></div>
    <div className="login-popup-inputs">{currState === "Sign Up" && <input type="text" name="name" placeholder="Your name" value={data.name} onChange={onChangeHandler} required autoComplete="name" />}<input type="email" name="email" placeholder="Your email" value={data.email} onChange={onChangeHandler} required autoComplete="email" /><input type="password" name="password" placeholder="Password (at least 8 characters)" value={data.password} onChange={onChangeHandler} required minLength={8} autoComplete={currState === "Login" ? "current-password" : "new-password"} /></div>
    {error && <p role="alert" className="login-error">{error}</p>}<button type="submit" disabled={submitting}>{submitting ? "Please wait…" : currState === "Sign Up" ? "Create account" : "Login"}</button>
    <p>{currState === "Login" ? "Create a new account?" : "Already have an account?"}<span role="button" tabIndex={0} onClick={() => { setError(""); setCurrState(currState === "Login" ? "Sign Up" : "Login"); }}> {currState === "Login" ? "Sign up" : "Login"}</span></p>
  </form></div>;
};
export default LoginPopup;
