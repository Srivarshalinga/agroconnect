import React, { useEffect, useState } from "react";
import "../styles/Cart.css";
import { saveTransaction } from "../utils/transactionUtils";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [quantities, setQuantities] = useState({});
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [deliveryFee] = useState(40);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState("");
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  // Valid promo codes with discount percentages
  const promoCodes = {
    "AGRO25": 25,
    "WELCOME10": 10,
    "FIRSTBUY": 15
  };

  useEffect(() => {
    // Load cart items from localStorage
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
    
    // Initialize quantities
    const initialQuantities = {};
    storedCart.forEach((item, index) => {
      initialQuantities[index] = 1;
    });
    setQuantities(initialQuantities);
  }, []);

  useEffect(() => {
    // Calculate total price based on items and their quantities
    let subtotal = 0;
    cartItems.forEach((item, index) => {
      subtotal += Number(item.price || 0) * (quantities[index] || 1);
    });
    
    // Apply discount if a promo code is applied
    const discountAmount = subtotal * (discount / 100);
    const totalPrice = subtotal - discountAmount + (cartItems.length > 0 ? deliveryFee : 0);
    
    setTotal(totalPrice);
    
    // Dispatch a custom event to notify other components about cart updates
    const cartUpdateEvent = new CustomEvent('cartUpdated', { 
      detail: { cartItems: cartItems }
    });
    window.dispatchEvent(cartUpdateEvent);
    
  }, [cartItems, quantities, discount, deliveryFee]);

  const handleRemove = (indexToRemove) => {
    const updatedCart = cartItems.filter((_, index) => index !== indexToRemove);
    
    // Update quantities object by removing the deleted item
    const updatedQuantities = { ...quantities };
    delete updatedQuantities[indexToRemove];
    
    // Reindex the quantities object
    const reindexedQuantities = {};
    updatedCart.forEach((_, index) => {
      const oldIndex = Object.keys(updatedQuantities).find(key => 
        parseInt(key) > indexToRemove ? parseInt(key) - 1 : parseInt(key));
      reindexedQuantities[index] = updatedQuantities[oldIndex] || 1;
    });
    
    setCartItems(updatedCart);
    setQuantities(reindexedQuantities);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantities({
        ...quantities,
        [index]: newQuantity
      });
    }
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    
    // Calculate subtotal and discount amount
    const subtotal = cartItems.reduce(
      (acc, item, index) => acc + (Number(item.price || 0) * (quantities[index] || 1)), 
      0
    );
    
    const discountAmount = subtotal * (discount / 100);
    
    // Create transaction record with detailed information
    const transaction = {
      id: `TRX-${Date.now()}`,
      date: new Date().toISOString(),
      items: cartItems.map((item, index) => ({
        ...item,
        quantity: quantities[index] || 1,
        itemTotal: Number(item.price || 0) * (quantities[index] || 1)
      })),
      subtotal: subtotal,
      deliveryFee: deliveryFee,
      discount: discount,
      discountAmount: discountAmount,
      total: total,
      promoCodeUsed: appliedPromo || null
    };
    
    // Save transaction using our utility function
    saveTransaction(transaction);

    // Dispatch event to notify transaction components to refresh
  const transactionEvent = new CustomEvent('transactionSaved', { 
    detail: { transaction }
  });
  window.dispatchEvent(transactionEvent);
  
  // In a real app, you would redirect to a checkout page or process payment
  setTimeout(() => {
    setCheckoutComplete(true);
    setCartItems([]);
    setQuantities({});
    localStorage.setItem("cart", JSON.stringify([]));
    setIsCheckingOut(false);
    setDiscount(0);
    setAppliedPromo("");
    
    // Reset checkout complete message after a delay
    setTimeout(() => {
      setCheckoutComplete(false);
    }, 5000);
  }, 2000);
};
    
    // In a real app, you would redirect to a checkout page or process payment
  //   setTimeout(() => {
  //     setCheckoutComplete(true);
  //     setCartItems([]);
  //     setQuantities({});
  //     localStorage.setItem("cart", JSON.stringify([]));
  //     setIsCheckingOut(false);
  //     setDiscount(0);
  //     setAppliedPromo("");
      
  //     // Reset checkout complete message after a delay
  //     setTimeout(() => {
  //       setCheckoutComplete(false);
  //     }, 5000);
  //   }, 2000);
  // };

  const applyPromoCode = () => {
    if (promoCodes[promoCode]) {
      setDiscount(promoCodes[promoCode]);
      setAppliedPromo(promoCode);
      setPromoCode("");
    } else {
      alert("Invalid promo code!");
    }
  };

  const removePromoCode = () => {
    setDiscount(0);
    setAppliedPromo("");
  };

  // Calculate subtotal (before discount and delivery fee)
  const subtotal = cartItems.reduce(
    (acc, item, index) => acc + (Number(item.price || 0) * (quantities[index] || 1)), 
    0
  );
  
  // Calculate discount amount
  const discountAmount = subtotal * (discount / 100);

  return (
    <div className="cart-container" style={{
      maxWidth: "1000px",
      margin: "0 auto",
      padding: "20px",
      backgroundColor: "#f9f9f9",
      borderRadius: "8px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
    }}>
      <h2 style={{
        fontSize: "28px",
        fontWeight: "600",
        color: "#333",
        marginBottom: "20px",
        borderBottom: "2px solid #eaeaea",
        paddingBottom: "15px",
        display: "flex",
        alignItems: "center"
      }}>
        🛒 Your Shopping Cart
      </h2>

      {checkoutComplete ? (
        <div style={{
          textAlign: "center",
          padding: "40px 20px",
          backgroundColor: "#e8f5e9",
          borderRadius: "8px",
          marginBottom: "20px"
        }}>
          <div style={{ fontSize: "64px", marginBottom: "20px" }}>✅</div>
          <h3 style={{ fontSize: "24px", color: "#2E7D32", marginBottom: "15px" }}>Thank you for your purchase!</h3>
          <p style={{ fontSize: "16px", color: "#4CAF50", marginBottom: "25px" }}>
            Your transaction has been saved successfully.
          </p>
          <a href="/buyer/dashboard" style={{
            backgroundColor: "#4CAF50",
            color: "white",
            padding: "12px 25px",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "500",
            display: "inline-block"
          }}>Continue Shopping</a>
        </div>
      ) : cartItems.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "40px 20px"
        }}>
          <div style={{ fontSize: "64px", marginBottom: "20px" }}>🛒</div>
          <p style={{ fontSize: "18px", color: "#666", marginBottom: "25px" }}>Your cart is empty</p>
          <a href="/buyer/dashboard" style={{
            backgroundColor: "#4CAF50",
            color: "white",
            padding: "12px 25px",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "500",
            display: "inline-block"
          }}>Continue Shopping</a>
        </div>
      ) : (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
            <div style={{ flex: "1" }}>
              <div style={{
                backgroundColor: "white",
                borderRadius: "8px",
                boxShadow: "0 1px 5px rgba(0,0,0,0.05)",
                overflow: "hidden"
              }}>
                <div style={{
                  padding: "15px 20px",
                  backgroundColor: "#f0f0f0",
                  borderBottom: "1px solid #eaeaea",
                  fontWeight: "500",
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1fr 1fr 0.5fr",
                  gap: "10px",
                  alignItems: "center"
                }}>
                  <div>Product</div>
                  <div style={{ textAlign: "center" }}>Price</div>
                  <div style={{ textAlign: "center" }}>Quantity</div>
                  <div style={{ textAlign: "center" }}>Subtotal</div>
                  <div></div>
                </div>

                {cartItems.map((item, index) => (
                  <div key={index} style={{
                    padding: "20px",
                    borderBottom: "1px solid #eaeaea",
                    display: "grid",
                    gridTemplateColumns: "2fr 1fr 1fr 1fr 0.5fr",
                    gap: "10px",
                    alignItems: "center"
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                      <img 
                        src={item.image || "/default-image.jpg"} 
                        alt={item.name || item.title} 
                        style={{ width: "70px", height: "70px", objectFit: "cover", borderRadius: "5px" }}
                      />
                      <div>
                        <h4 style={{ margin: "0 0 5px 0", fontSize: "16px" }}>{item.name || item.title}</h4>
                        <p style={{ margin: "0", color: "#666", fontSize: "14px" }}>
                          {item.FarmerName && <span>Seller: {item.FarmerName}</span>}
                        </p>
                      </div>
                    </div>
                    
                    <div style={{ textAlign: "center" }}>₹{item.price}</div>
                    
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        overflow: "hidden"
                      }}>
                        <button 
                          onClick={() => updateQuantity(index, (quantities[index] || 1) - 1)}
                          disabled={(quantities[index] || 1) <= 1}
                          style={{
                            width: "30px",
                            height: "30px",
                            background: (quantities[index] || 1) <= 1 ? "#f0f0f0" : "#fff",
                            border: "none",
                            borderRight: "1px solid #ddd",
                            cursor: (quantities[index] || 1) <= 1 ? "not-allowed" : "pointer",
                            color: (quantities[index] || 1) <= 1 ? "#aaa" : "#333"
                          }}
                        >
                          -
                        </button>
                        <span style={{
                          width: "40px", 
                          textAlign: "center", 
                          lineHeight: "30px"
                        }}>
                          {quantities[index] || 1}
                        </span>
                        <button 
                          onClick={() => updateQuantity(index, (quantities[index] || 1) + 1)}
                          disabled={(quantities[index] || 1) >= 10}
                          style={{
                            width: "30px",
                            height: "30px",
                            background: (quantities[index] || 1) >= 10 ? "#f0f0f0" : "#fff",
                            border: "none",
                            borderLeft: "1px solid #ddd",
                            cursor: (quantities[index] || 1) >= 10 ? "not-allowed" : "pointer",
                            color: (quantities[index] || 1) >= 10 ? "#aaa" : "#333"
                          }}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    
                    <div style={{ textAlign: "center", fontWeight: "500" }}>
                      ₹{(item.price * (quantities[index] || 1)).toFixed(2)}
                    </div>
                    
                    <div style={{ textAlign: "center" }}>
                      <button 
                        onClick={() => handleRemove(index)}
                        style={{
                          background: "none",
                          border: "none",
                          color: "#ff4d4f",
                          cursor: "pointer",
                          fontSize: "18px"
                        }}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ flex: "0 0 350px" }}>
              <div style={{
                backgroundColor: "white",
                borderRadius: "8px",
                boxShadow: "0 1px 5px rgba(0,0,0,0.05)",
                padding: "20px"
              }}>
                <h3 style={{ margin: "0 0 20px 0", fontSize: "18px" }}>Order Summary</h3>
                
                <div style={{ marginBottom: "15px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", color: "#4CAF50" }}>
                      <span>Discount ({discount}%)</span>
                      <span>-₹{discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                </div>
                
                <div style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  padding: "15px 0", 
                  borderTop: "1px solid #eaeaea",
                  borderBottom: "1px solid #eaeaea", 
                  marginBottom: "20px",
                  fontWeight: "bold",
                  fontSize: "18px"
                }}>
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                
                {appliedPromo ? (
                  <div style={{ 
                    display: "flex", 
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 15px",
                    backgroundColor: "#e8f5e9",
                    borderRadius: "4px",
                    marginBottom: "20px",
                    fontSize: "14px"
                  }}>
                    <div>
                      <strong>Promo "{appliedPromo}" applied!</strong>
                      <div style={{ color: "#4CAF50" }}>{discount}% off</div>
                    </div>
                    <button 
                      onClick={removePromoCode}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#666",
                        cursor: "pointer",
                        fontSize: "14px"
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div style={{ 
                    display: "flex", 
                    gap: "10px", 
                    marginBottom: "20px"
                  }}>
                    <input 
                      type="text"
                      placeholder="Enter promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      style={{
                        flex: "1",
                        padding: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        fontSize: "14px"
                      }}
                    />
                    <button 
                      onClick={applyPromoCode}
                      style={{
                        padding: "10px 15px",
                        backgroundColor: "#f0f0f0",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "14px"
                      }}
                    >
                      Apply
                    </button>
                  </div>
                )}
                
                <button 
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  style={{
                    width: "100%",
                    padding: "14px",
                    backgroundColor: "#4CAF50",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "16px",
                    fontWeight: "500",
                    cursor: isCheckingOut ? "not-allowed" : "pointer",
                    opacity: isCheckingOut ? 0.7 : 1
                  }}
                >
                  {isCheckingOut ? "Processing..." : "Proceed to Checkout"}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;