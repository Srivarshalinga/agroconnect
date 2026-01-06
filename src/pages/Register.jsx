import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/register.css";

const Register = () => {
  const navigate = useNavigate();

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-heading">Choose Registration Type</h2>
        <div className="register-options">
          <div className="register-box" onClick={() => navigate("/register/farmer")}>
            <img src="/assets/farmer-login(new).jpg" alt="Farmer" />
            <h4>Farmer Registration</h4>
          </div>
          <div className="register-box" onClick={() => navigate("/register/buyer")}>
            <img src="/assets/buyer-registration.jpg" alt="Buyer" />
            <h4>Retailer Registration</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
