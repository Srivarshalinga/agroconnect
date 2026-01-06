import React, { useState, useEffect } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUser, FaChartLine, FaSignOutAlt, FaUserCircle, FaExchangeAlt } from "react-icons/fa";
import "../styles/BuyerDashboard.css";

const BuyerLayout = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // Load cart items from localStorage on page load and listen for updates
  useEffect(() => {
    // Initial load from localStorage
    const loadCartItems = () => {
      const storedCartItems = JSON.parse(localStorage.getItem('cart')) || [];
      setCartItems(storedCartItems);
    };

    // Load cart items initially
    loadCartItems();

    // Set up event listener for cart updates from other components
    const handleCartUpdate = (event) => {
      setCartItems(event.detail.cartItems);
    };

    // Add event listener
    window.addEventListener('cartUpdated', handleCartUpdate);

    // Clean up the event listener when component unmounts
    return () => {
      window.removeEventListener('cartUpdated', handleCartUpdate);
    };
  }, []);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleLogout = () => {
    navigate("/");
  };

  const handleProfile = () => {
    navigate("/buyer/profile");
  };

  return (
    <div>
      <nav className="navbar">
        <h2 className="agro-heading">AGROCONNECT</h2>
        <div className="nav-links">
          <a href="/buyer/dashboard">Home</a>
          <Link to="/buyer/cropPrices">
            <FaChartLine /> Price Predictions
          </Link>
          <Link to="/buyer/buyerTransaction" className="bottom-nav-item">
            <FaExchangeAlt /> Transactions 
          </Link>
          <Link to="/buyer/cart" className="nav-link" style={{ position: "relative" }}>
            <FaShoppingCart className="icon cart-icon" />
            {cartItems.length > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-10px",
                  right: "-10px",
                  backgroundColor: "#ff4d4f",
                  color: "white",
                  borderRadius: "50%",
                  padding: "0 6px",
                  fontSize: "12px",
                  fontWeight: "bold",
                  minWidth: "18px",
                  height: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                {cartItems.length}
              </span>
            )}
          </Link>

          {/* User icon with dropdown */}
          <div
            className="user-dropdown"
            style={{ position: "relative", display: "inline-block" }}
          >
            <div
              onClick={toggleDropdown}
              style={{ cursor: "pointer", display: "inline-block" }}
            >
              <FaUser className="icon user-icon" />
            </div>

            {/* Dropdown content */}
            {showDropdown && (
              <div
                style={{
                  position: "absolute",
                  right: "0",
                  top: "40px",
                  backgroundColor: "white",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
                  borderRadius: "4px",
                  width: "150px",
                  zIndex: "1000",
                  border: "1px solid #ddd",
                  color: "black",
                  fontSize: "22px"
                }}
              >
                <div
                  style={{
                    padding: "10px 15px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    cursor: "pointer"
                  }}
                  onClick={handleProfile}
                >
                  <FaUserCircle /> <span>Profile</span>
                </div>
                <div
                  style={{
                    padding: "10px 15px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    cursor: "pointer"
                  }}
                  onClick={handleLogout}
                >
                  <FaSignOutAlt /> <span>Logout</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      <Outlet />
    </div>
  );
};

export default BuyerLayout;



// import React from "react";
// import { Outlet, Link } from "react-router-dom";
// import { FaShoppingCart, FaUser, FaChartLine } from "react-icons/fa";
// import "../styles/BuyerDashboard.css"; // Make sure this contains navbar styling

// const BuyerLayout = () => {
//   return (
//     <div>
//       <nav className="navbar">
//         <h2 className="agro-heading">AGROCONNECT</h2>
//         <div className="nav-links">
//           <a href="/buyer/dashboard">Home</a>
//           <Link to="/buyer/cropPrices">
//             <FaChartLine />  Price Predictions
//           </Link>
//           <a href="/farmers">Farmers</a>
//           <Link to="/buyer/cart" className="nav-link"> <FaShoppingCart className="icon cart-icon" />  </Link>
//           <FaUser className="icon user-icon" />
//         </div>
//       </nav>

//       <Outlet />
//     </div>
//   );
// };

// export default BuyerLayout;
