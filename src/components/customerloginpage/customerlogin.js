/* Background with Fish Theme */
import { useState } from "react";
import "./customerlogin.css";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

export const CustomerLogin = ({ setIsSignup }) => {
  const [loginDetails, setLoginDetails] = useState({
    phone: "", // Changed from email to phone
    password: "",
  });

  const navigate = useNavigate();

  const onChangePhone = (e) => {
    setLoginDetails((prev) => ({ ...prev, phone: e.target.value }));
  };

  const onChangePassword = (e) => {
    setLoginDetails((prev) => ({ ...prev, password: e.target.value }));
  };

  const onSuccessfulLogin = (jwtToken) => {
    Cookies.set("jwtToken", jwtToken, { expires: 7 });
    navigate("/");
    setIsSignup(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = "http://127.0.0.1:5000/api/customer_login";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(loginDetails),
    };

    try {
      const response = await fetch(url, options);
      if (response.ok) {
        const output = await response.json();
        console.log(output, "abcssdf");
        onSuccessfulLogin(output.jwtToken);
      }
    } catch (e) {
      console.log(e.message);
    }
  };

  return (
    <div className="customerlogin-background">
      <div className="customerlogin-box">
        <h2 className="customerlogin-title">Customer Login</h2>
        <form onSubmit={handleSubmit}>
          <label className="customerlogin-label">
            Phone:
            <input
              type="tel" // Changed to phone input type
              value={loginDetails.phone}
              onChange={onChangePhone}
              required
              className="customerlogin-input"
            />
          </label>

          <label className="customerlogin-label">
            Password:
            <input
              type="password"
              value={loginDetails.password}
              onChange={onChangePassword}
              required
              className="customerlogin-input"
            />
          </label>

          <button type="submit" className="customerlogin-button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};
