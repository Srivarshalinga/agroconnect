// TransactionUtils.js
export const saveTransaction = (transaction) => {
    // Save transaction for buyer
    saveBuyerTransaction(transaction);
    
    // Also save for each farmer involved in the transaction
    saveFarmerTransactions(transaction);
    
    // For debugging
    console.log("Transaction saved:", transaction);
  };
  
  export const saveBuyerTransaction = (transaction) => {
    // Get existing transactions
    const existingTransactions = JSON.parse(localStorage.getItem("buyerTransactions")) || [];
    
    // Add status if not present (default to "processing")
    if (!transaction.status) {
      transaction.status = "processing";
    }
    
    // Add new transaction
    const updatedTransactions = [...existingTransactions, transaction];
    
    // Save back to localStorage
    localStorage.setItem("buyerTransactions", JSON.stringify(updatedTransactions));
    console.log("Buyer transaction saved successfully");
  };
  
  export const saveFarmerTransactions = (transaction) => {
    console.log("Starting to save farmer transactions", transaction);
    
    // Group items by farmer
    const itemsByFarmer = {};
    
    transaction.items.forEach(item => {
      // Check for farmer name in different case formats
      const farmerName = item.FarmerName || item.farmerName || item.farmername;
      
      console.log("Processing item for farmer:", farmerName, item);
      
      if (!farmerName) {
        console.log("No farmer name found for item:", item);
        return; // Skip if no farmer name
      }
      
      if (!itemsByFarmer[farmerName]) {
        itemsByFarmer[farmerName] = [];
      }
      
      itemsByFarmer[farmerName].push(item);
    });
    
    console.log("Items grouped by farmer:", itemsByFarmer);
    
    // For each farmer, create and save a farmer-specific transaction
    Object.keys(itemsByFarmer).forEach(farmerName => {
      const farmerItems = itemsByFarmer[farmerName];
      
      // Calculate farmer's subtotal for this transaction
      const farmerSubtotal = farmerItems.reduce(
        (sum, item) => sum + (Number(item.price) * item.quantity),
        0
      );
      
      // Create a farmer transaction record
      const farmerTransaction = {
        id: transaction.id, // Keep same ID to link buyer and farmer transactions
        date: transaction.date,
        items: farmerItems,
        status: transaction.status || "processing",
        farmerSubtotal: farmerSubtotal,
        buyerName: JSON.parse(localStorage.getItem("currentUser") || '{}').name || "Anonymous"
      };
      
      console.log(`Creating transaction for farmer ${farmerName}:`, farmerTransaction);
      
      // Get existing farmer transactions
      const existingTransactions = getFarmerTransactions(farmerName);
      
      // Add new transaction
      existingTransactions.push(farmerTransaction);
      
      // Save back to localStorage under a farmer-specific key
      const storageKey = `farmerTransactions_${farmerName}`;
      localStorage.setItem(storageKey, JSON.stringify(existingTransactions));
      console.log(`Saved transaction to ${storageKey}`);
    });
  };
  
  export const getBuyerTransactions = (userId) => {
    // Get all transactions (for now we don't filter by user ID in localStorage)
    const transactions = JSON.parse(localStorage.getItem("buyerTransactions")) || [];
    
    // Sort by date (newest first)
    return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
  };
  
  export const getFarmerTransactions = (farmerName) => {
    if (!farmerName) {
      console.log("No farmer name provided to getFarmerTransactions");
      return [];
    }
    
    // Get transactions for this specific farmer
    const storageKey = `farmerTransactions_${farmerName}`;
    console.log(`Getting farmer transactions from ${storageKey}`);
    
    const transactions = JSON.parse(localStorage.getItem(storageKey)) || [];
    console.log(`Found ${transactions.length} transactions for farmer ${farmerName}`);
    
    // Sort by date (newest first)
    return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
  };