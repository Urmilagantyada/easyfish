import React from "react";
import { useNavigate } from "react-router-dom";
import "./checkout.css";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="checkmark-container">
          <span className="checkmark">✔</span>
        </div>
        <h2 className="success-title">Order Confirmed!</h2>
        <p className="success-message">
          Thank you for your purchase. Your order is being processed and will be delivered soon.
        </p>
        <button className="home-button" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;
