import React, { useContext, useState } from "react";
import "./LoginPopup.css";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";

const LoginPopup = ({ setShowLogin }) => {

    const { url, setToken } = useContext(StoreContext);

    const [currState, setCurrState] = useState("Login");

    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }));
    }

    const onLogin = async (event) => {

        event.preventDefault();

        let newUrl = url;

        if (currState === "Login") {
            newUrl += "/api/user/login";
        }
        else {
            newUrl += "/api/user/register";
        }

        const response = await axios.post(newUrl, data);

        if (response.data.success) {

            setToken(response.data.token);

            localStorage.setItem("token", response.data.token);

            setShowLogin(false);

        }
        else {
            alert(response.data.message);
        }

    }

    return (
        <div className="login-popup">

            <form className="login-popup-container" onSubmit={onLogin}>

                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <span onClick={() => setShowLogin(false)}>X</span>
                </div>

                <div className="login-popup-inputs">

                    {currState === "Sign Up" &&
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={data.name}
                            onChange={onChangeHandler}
                            required
                        />
                    }

                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={data.email}
                        onChange={onChangeHandler}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={data.password}
                        onChange={onChangeHandler}
                        required
                    />

                </div>

                <button>
                    {currState === "Sign Up" ? "Create Account" : "Login"}
                </button>

                {
                    currState === "Login"
                        ?
                        <p>
                            Create a new account?
                            <span onClick={() => setCurrState("Sign Up")}> Click Here</span>
                        </p>
                        :
                        <p>
                            Already have an account?
                            <span onClick={() => setCurrState("Login")}> Login Here</span>
                        </p>
                }

            </form>

        </div>
    )
}

export default LoginPopup;