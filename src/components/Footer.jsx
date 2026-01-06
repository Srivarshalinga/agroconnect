import React from "react";
import "../styles/Footer.css"; // Import CSS file

function Footer() {
  return (
    <div className="footer-container" id="contact">
      <div className="footer-content">
        {/* Left Side - Logo & Contact Info */}
        <div className="footer-left m-3">
          <h2 className="logo">AGROCONNECT</h2>
          <p className="footer-title">Contact Information</p>
          <p className="privacy">Privacy Policy</p>
        </div>

        {/* Middle Section - Payment Information */}
        <div className="footer-right m-3">
          <h3>Payment Information</h3>
          <p><strong>UPI:</strong> agroconnect@upi</p>
          <p><strong>Bank Transfer:</strong> Account No: 1234567890</p>
          <p><strong>PhonePe / GPay:</strong> +91 98765 43210</p>
        </div>

        {/* Newsletter Subscription */}
        <div className="footer-newsletter m-3   ">
          <input type="email" placeholder="Email address" />
          <button className="p-3">Subscribe</button>
          <div className="social-icons">
            <i className="bi bi-facebook"></i>
            <i className="bi bi-twitter"></i>
            <i className="bi bi-instagram"></i>
            <i className="bi bi-envelope"></i>
          </div>
        </div>
      </div>
      <p className="copyright">Copyright © Agroconnect 2025</p>
    </div>
  );
}

export default Footer;
