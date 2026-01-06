import React, { useState, useEffect } from "react";
import "../styles/Transactions.css";
import { getFarmerTransactions } from "../utils/transactionUtils";

const FarmerTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, completed, pending
  const [stats, setStats] = useState({
    totalSales: 0,
    pendingAmount: 0,
    completedSales: 0
  });
  const [farmerName, setFarmerName] = useState("");

  useEffect(() => {
    const loadTransactions = () => {
      setLoading(true);
      
      // Get the current farmer name from multiple possible sources
      const currentFarmerName = 
        localStorage.getItem("currentFarmerName") || 
        JSON.parse(localStorage.getItem("currentFarmer") || '{}').name ||
        JSON.parse(localStorage.getItem("currentUser") || '{}').name ||
        "Test Farmer";
      
      console.log("Current farmer name:", currentFarmerName);
      setFarmerName(currentFarmerName);
      
      // Get transactions for this farmer
      const farmerTransactions = getFarmerTransactions(currentFarmerName);
      console.log("Retrieved transactions:", farmerTransactions);
      setTransactions(farmerTransactions);
      
      // Calculate statistics
      const totalSales = farmerTransactions.reduce(
        (sum, transaction) => sum + transaction.farmerSubtotal, 0
      );
      
      const pendingAmount = farmerTransactions
        .filter(t => t.status === "pending" || t.status === "processing")
        .reduce((sum, transaction) => sum + transaction.farmerSubtotal, 0);
      
      const completedSales = farmerTransactions
        .filter(t => t.status === "completed")
        .reduce((sum, transaction) => sum + transaction.farmerSubtotal, 0);
      
      setStats({
        totalSales,
        pendingAmount,
        completedSales
      });
      
      setLoading(false);
    };

    loadTransactions();
    
    // Add event listener for transaction updates (optional improvement)
    window.addEventListener('transactionSaved', loadTransactions);
    
    return () => {
      window.removeEventListener('transactionSaved', loadTransactions);
    };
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
      <h2 className="page-title">My Sales {farmerName ? `(${farmerName})` : ''}</h2>
      
      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-value">₹{stats.totalSales.toFixed(2)}</div>
          <div className="stat-label">Total Sales</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">₹{stats.completedSales.toFixed(2)}</div>
          <div className="stat-label">Completed Sales</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">₹{stats.pendingAmount.toFixed(2)}</div>
          <div className="stat-label">Pending</div>
        </div>
      </div>
      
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
        <div className="loading">Loading sales data...</div>
      ) : transactions.length === 0 ? (
        <div className="no-transactions">
          <div className="empty-state-icon">📊</div>
          <p>You haven't made any sales yet.</p>
          <p className="debug-info">Looking for transactions for: {farmerName}</p>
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
                      <img src={item.image || "/default-image.jpg"} alt={item.name || item.title} />
                    </div>
                    <div className="item-details">
                      <h4>{item.name || item.title}</h4>
                      <div className="item-meta">
                        <span>Quantity: {item.quantity}</span>
                        <span>Price: ₹{item.price}</span>
                      </div>
                      <div className="buyer-info">
                        <span>Buyer: {transaction.buyerName || "Anonymous"}</span>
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
                  <div className="summary-row total">
                    <span>Your Earnings:</span>
                    <span>₹{transaction.farmerSubtotal.toFixed(2)}</span>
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

export default FarmerTransactions;