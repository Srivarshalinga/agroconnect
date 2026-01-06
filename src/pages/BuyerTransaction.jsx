import React, { useState, useEffect } from "react";
import "../styles/Transactions.css";
import { getBuyerTransactions } from "../utils/transactionUtils";

const BuyerTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, completed, pending

  useEffect(() => {
    const loadTransactions = () => {
      setLoading(true);
      
      // Get the current user ID if available
      const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
      const userId = currentUser.id;
      
      // Get transactions for this user, or all if no user ID is available
      const userTransactions = getBuyerTransactions(userId);
      setTransactions(userTransactions);
      
      setLoading(false);
    };

    loadTransactions();
  }, []);

  const getFilteredTransactions = () => {
    if (filter === "all") return transactions;
    return transactions.filter(transaction => transaction.status === filter);
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "completed":
        return "status-badge completed";
      case "pending":
        return "status-badge pending";
      case "processing":
        return "status-badge processing";
      default:
        return "status-badge";
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="transactions-container">
      <h2 className="page-title">My Purchases</h2>
      
      <div className="filter-tabs">
        <button 
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button 
          className={`filter-btn ${filter === "completed" ? "active" : ""}`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
        <button 
          className={`filter-btn ${filter === "pending" ? "active" : ""}`}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
        <button 
          className={`filter-btn ${filter === "processing" ? "active" : ""}`}
          onClick={() => setFilter("processing")}
        >
          Processing
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading transactions...</div>
      ) : transactions.length === 0 ? (
        <div className="no-transactions">
          <div className="empty-state-icon">📋</div>
          <p>You haven't made any purchases yet.</p>
          <a href="/buyer/dashboard" className="shop-btn">Start Shopping</a>
        </div>
      ) : (
        <div className="transactions-list">
          {getFilteredTransactions().map((transaction) => (
            <div key={transaction.id} className="transaction-card">
              <div className="transaction-header">
                <div>
                  <span className="transaction-id">Order #{transaction.id.substring(0, 8)}</span>
                  <span className="transaction-date">{formatDate(transaction.date)}</span>
                </div>
                <span className={getStatusBadgeClass(transaction.status)}>
                  {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                </span>
              </div>
              
              <div className="transaction-items">
                {transaction.items.map((item, idx) => (
                  <div key={idx} className="transaction-item">
                    <div className="item-image">
                      <img src={item.image || "/default-image.jpg"} alt={item.name} />
                    </div>
                    <div className="item-details">
                      <h4>{item.name || item.title}</h4>
                      <div className="item-meta">
                        <span>Quantity: {item.quantity}</span>
                        <span>Price: ₹{item.price}</span>
                      </div>
                      <div className="farmer-info">
                        <span>Seller: {item.FarmerName}</span>
                      </div>
                    </div>
                    <div className="item-total">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="transaction-footer">
                <div className="transaction-summary">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>₹{transaction.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Delivery:</span>
                    <span>₹{transaction.deliveryFee.toFixed(2)}</span>
                  </div>
                  {transaction.discount > 0 && (
                    <div className="summary-row discount">
                      <span>Discount:</span>
                      <span>-₹{transaction.discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>₹{transaction.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BuyerTransactions;