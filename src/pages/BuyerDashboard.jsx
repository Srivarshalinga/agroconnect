// import React, { useContext, useState, useEffect } from "react";
// import { FaSearch, FaAppleAlt, FaCarrot, FaSeedling } from "react-icons/fa";
// import { AuthContext } from "../context/AuthContext";
// import "../styles/BuyerDashboard.css";

// const BuyerDashboard = () => {
//   const { buyer } = useContext(AuthContext);
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [searchQuery, setSearchQuery] = useState("");

//   // Initial data load from localStorage
//   useEffect(() => {
//     const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    
//     // If no products in localStorage, add some sample data
//     if (storedProducts.length === 0) {
//       // Sample data for testing
//       const sampleProducts = [
//         { id: 1, name: "Apples", price: 120, category: "fruits", image: "/images/apple.jpg" },
//         { id: 2, name: "Bananas", price: 60, category: "fruits", image: "/images/banana.jpg" },
//         { id: 3, name: "Tomatoes", price: 80, category: "vegetables", image: "/images/tomato.jpg" },
//         { id: 4, name: "Potatoes", price: 40, category: "vegetables", image: "/images/potato.jpg" },
//         { id: 5, name: "Rice", price: 150, category: "commodities", image: "/images/rice.jpg" },
//         { id: 6, name: "Wheat", price: 90, category: "commodities", image: "/images/wheat.jpg" },
//       ];
//       localStorage.setItem("products", JSON.stringify(sampleProducts));
//       setProducts(sampleProducts);
//       setFilteredProducts(sampleProducts);
//     } else {
//       setProducts(storedProducts);
//       setFilteredProducts(storedProducts);
//     }
    
//     console.log("Initial products loaded:", storedProducts); // Debug log
//   }, []);

//   // Filter products whenever search query or category changes
//   useEffect(() => {
//     console.log("Filtering with search:", searchQuery, "category:", selectedCategory);
//     console.log("Before filtering, total products:", products.length);
    
//     const filtered = products.filter(product => {
//       const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
//       const matchesSearch = !searchQuery || 
//         (product.name && product.name.toLowerCase().includes(searchQuery.toLowerCase()));
      
//       return matchesCategory && matchesSearch;
//     });
    
//     console.log("After filtering, products found:", filtered.length);
//     setFilteredProducts(filtered);
//   }, [searchQuery, selectedCategory, products]);

//   const handleCategoryClick = (category) => {
//     console.log("Category clicked:", category);
//     setSelectedCategory(category);
//   };

//   const handleSearchChange = (e) => {
//     const query = e.target.value;
//     console.log("Search query changed to:", query);
//     setSearchQuery(query);
//   };

//   const handleAddToCart = (product) => {
//     const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
//     existingCart.push(product);
//     localStorage.setItem("cart", JSON.stringify(existingCart));
//     alert(`${product.name} added to cart!`);
//   };

//   return (
//     <div className="buyer-dashboard">
//       {/* Search Bar */}
//       <div className="search-container">
//         <div className="search-bar">
//           <div className="search-icon-wrapper">
//             <FaSearch className="search-icon" />
//           </div>
//           <input
//             type="text"
//             placeholder="search bar"
//             value={searchQuery}
//             onChange={handleSearchChange}
//           />
//         </div>
//       </div>

//       {/* Category Cards */}
//       <div className="category-container">
//         <div 
//           className={`category-card ${selectedCategory === "fruits" ? "active" : ""}`} 
//           onClick={() => handleCategoryClick("fruits")}
//         >
//           <h3>fruits</h3>
//         </div>
        
//         <div 
//           className={`category-card ${selectedCategory === "vegetables" ? "active" : ""}`} 
//           onClick={() => handleCategoryClick("vegetables")}
//         >
//           <h3>vegetables</h3>
//         </div>
        
//         <div 
//           className={`category-card ${selectedCategory === "commodities" ? "active" : ""}`} 
//           onClick={() => handleCategoryClick("commodities")}
//         >
//           <h3>commodities<br/>and others</h3>
//         </div>
//       </div>

//       {/* All Products Section */}
//       <div className="all-products-section">
//         <div className="section-header">
//           <h2>-----all products-----</h2>
//         </div>
        
//         {/* Debug information */}
//         <div className="debug-info" style={{ display: 'none' }}>
//           <p>Total products: {products.length}</p>
//           <p>Filtered products: {filteredProducts.length}</p>
//           <p>Search query: "{searchQuery}"</p>
//           <p>Selected category: {selectedCategory}</p>
//         </div>
        
//         {/* Product List */}
//         <div className="product-list">
//           {filteredProducts.length > 0 ? (
//             filteredProducts.map((product, index) => (
//               <div key={product.id || index} className="product-card">
//                 <img src={product.image || "/default-image.jpg"} alt={product.name || "Unnamed Product"} />
//                 <h3>{product.name || "No Name Available"}</h3>
//                 <p>Price: ₹{product.price || "Not Provided"}</p>
//                 <button className="add-to-cart-btn" onClick={() => handleAddToCart(product)}>
//                   Add to Cart
//                 </button>
//               </div>
//             ))
//           ) : (
//             <div className="no-products">
//               <p>No products found matching your criteria.</p>
//               <button 
//                 className="reset-filters-btn" 
//                 onClick={() => {
//                   setSearchQuery("");
//                   setSelectedCategory("all");
//                 }}
//               >
//                 Reset Filters
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BuyerDashboard;


// // //actual code
// // import React, { useContext, useState, useEffect } from "react";
// // import { FaSearch, FaAppleAlt, FaCarrot, FaSeedling } from "react-icons/fa";
// // import { AuthContext } from "../context/AuthContext";
// // import "../styles/BuyerDashboard.css";

// // const BuyerDashboard = () => {
// //   const { buyer } = useContext(AuthContext);
// //   const [products, setProducts] = useState([]);
// //   const [filteredProducts, setFilteredProducts] = useState([]);
// //   const [selectedCategory, setSelectedCategory] = useState("all");
// //   const [searchQuery, setSearchQuery] = useState("");

// //   useEffect(() => {
// //     const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
// //     setProducts(storedProducts);
// //     setFilteredProducts(storedProducts);
// //   }, []);

// //   useEffect(() => {
// //     const filtered = products.filter(
// //       (prod) =>
// //         (selectedCategory === "all" || prod.category === selectedCategory) &&
// //         (prod.name || "").toLowerCase().includes(searchQuery.toLowerCase())
// //     );
// //     setFilteredProducts(filtered);
// //   }, [searchQuery, selectedCategory, products]);

// //   const handleCategoryClick = (category) => {
// //     setSelectedCategory(category);
// //   };

// //   const handleAddToCart = (product) => {
// //     const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
// //     existingCart.push(product);
// //     localStorage.setItem("cart", JSON.stringify(existingCart));
// //     alert(`${product.name} added to cart!`);
// //   };

// //   return (
// //     <div className="buyer-dashboard">
// //       <div className="search-bar">
// //         <div className="search-input-wrapper">
// //           <div className="search-icon-wrapper">
// //             <FaSearch className="search-icon" />
// //           </div>
// //           <input
// //             type="text"
// //             placeholder="Search..."
// //             value={searchQuery}
// //             onChange={(e) => setSearchQuery(e.target.value)}
// //           />
// //         </div>
// //       </div>

// //       <div className="category-card-container">
// //         <div className="category-card" onClick={() => handleCategoryClick("fruits")}>
// //           <img src="/images/fruits.jpg" alt="Fruits" className="category-img" />
// //           <p>Fruits <FaAppleAlt className="category-icon" /></p>
// //         </div>
// //         <div className="category-card" onClick={() => handleCategoryClick("vegetables")}>
// //           <img src="/images/vegetables.jpg" alt="Vegetables" className="category-img" />
// //           <p>Vegetables <FaCarrot className="category-icon" /></p>
// //         </div>
// //         <div className="category-card" onClick={() => handleCategoryClick("crops")}>
// //           <img src="/images/crops.jpg" alt="Crops" className="category-img" />
// //           <p>Crops <FaSeedling className="category-icon" /></p>
// //         </div>
// //       </div>

// //       {/* <div className="product-list">
// //         {filteredProducts.map((product, index) => (
// //           <div key={product.id || index} className="product-card">
// //             <img src={product.image || "/default-image.jpg"} alt={product.name || "Unnamed Product"} />
// //             <h3>{product.name || product.title || "No Name Available"}</h3>
// //             <p>Price: ₹{product.price ? product.price : "Not Provided"}</p>
// //           </div>
// //         ))}
// //       </div> */}

// //       <div className="product-list">
// //         {filteredProducts.map((product, index) => (
// //           <div key={product.id || index} className="product-card">
// //             <img src={product.image || "/default-image.jpg"} alt={product.name || "Unnamed Product"} />
// //             <h3>{product.name || product.title || "No Name Available"}</h3>
// //             <p>Price: ₹{product.price ? product.price : "Not Provided"}</p>

// //             {/* Add to Cart Button */}
// //             <button className="add-to-cart-btn" onClick={() => handleAddToCart(product)}>
// //               Add to Cart
// //             </button>
// //           </div>
// //         ))}
// //       </div>

// //       {/* <p className="scroll-message">All products should be displayed when scrolling down</p> */}
// //     </div>
// //   );
// // };

// // export default BuyerDashboard;



// // // BuyerDashboard.jsx
// // import React, { useContext, useState, useEffect } from "react";
// // import { 
// //   FaSearch, 
// //   FaAppleAlt, 
// //   FaCarrot, 
// //   FaSeedling, 
// //   FaFilter,
// //   FaHeart,
// //   FaMapMarkerAlt
// // } from "react-icons/fa";
// // import { AuthContext } from "../context/AuthContext";
// // import "../styles/BuyerDashboard.css";

// // const BuyerDashboard = () => {
// //   const { buyer } = useContext(AuthContext);
// //   const [products, setProducts] = useState([]);
// //   const [filteredProducts, setFilteredProducts] = useState([]);
// //   const [selectedCategory, setSelectedCategory] = useState("all");
// //   const [searchQuery, setSearchQuery] = useState("");
// //   const [showFilters, setShowFilters] = useState(false);
// //   const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
// //   const [sortOption, setSortOption] = useState("featured");
// //   const [favorites, setFavorites] = useState([]);
// //   const [isLoading, setIsLoading] = useState(true);

// //   useEffect(() => {
// //     // Simulate loading data
// //     setIsLoading(true);
// //     setTimeout(() => {
// //       const storedProducts = JSON.parse(localStorage.getItem("products")) || getMockProducts();
// //       const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
      
// //       setProducts(storedProducts);
// //       setFilteredProducts(storedProducts);
// //       setFavorites(storedFavorites);
// //       setIsLoading(false);
// //     }, 800);
// //   }, []);

// //   useEffect(() => {
// //     let filtered = products.filter(
// //       (prod) =>
// //         (selectedCategory === "all" || prod.category === selectedCategory) &&
// //         (prod.name || "").toLowerCase().includes(searchQuery.toLowerCase()) &&
// //         prod.price >= priceRange.min && 
// //         prod.price <= priceRange.max
// //     );

// //     // Sort products
// //     switch(sortOption) {
// //       case "price-low":
// //         filtered = filtered.sort((a, b) => a.price - b.price);
// //         break;
// //       case "price-high":
// //         filtered = filtered.sort((a, b) => b.price - a.price);
// //         break;
// //       case "rating":
// //         filtered = filtered.sort((a, b) => b.rating - a.rating);
// //         break;
// //       default:
// //         // Featured - keep original order
// //         break;
// //     }

// //     setFilteredProducts(filtered);
// //   }, [searchQuery, selectedCategory, products, priceRange, sortOption]);

// //   const handleCategoryClick = (category) => {
// //     setSelectedCategory(category);
// //   };

// //   const handleAddToCart = (product) => {
// //     const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    
// //     // Check if product already in cart
// //     const productInCart = existingCart.find(item => item.id === product.id);
    
// //     if (productInCart) {
// //       productInCart.quantity = (productInCart.quantity || 1) + 1;
// //     } else {
// //       existingCart.push({...product, quantity: 1});
// //     }
    
// //     localStorage.setItem("cart", JSON.stringify(existingCart));
    
// //     // Show toast notification instead of alert
// //     showToast(`${product.name} added to cart!`);
// //   };

// //   const toggleFavorite = (product) => {
// //     const newFavorites = [...favorites];
// //     const index = newFavorites.findIndex(item => item.id === product.id);
    
// //     if (index >= 0) {
// //       newFavorites.splice(index, 1);
// //     } else {
// //       newFavorites.push(product);
// //     }
    
// //     setFavorites(newFavorites);
// //     localStorage.setItem("favorites", JSON.stringify(newFavorites));
// //   };

// //   const isFavorite = (productId) => {
// //     return favorites.some(item => item.id === productId);
// //   };

// //   const showToast = (message) => {
// //     const toast = document.createElement("div");
// //     toast.className = "toast-notification";
// //     toast.textContent = message;
// //     document.body.appendChild(toast);
    
// //     setTimeout(() => {
// //       toast.classList.add("show");
// //       setTimeout(() => {
// //         toast.classList.remove("show");
// //         setTimeout(() => {
// //           document.body.removeChild(toast);
// //         }, 300);
// //       }, 2000);
// //     }, 100);
// //   };

// //   // Get mock products for demo
// //   const getMockProducts = () => {
// //     return [
// //       {
// //         id: 1,
// //         name: "Fresh Apples",
// //         price: 80,
// //         category: "fruits",
// //         image: "/images/apple.jpg",
// //         farmer: "Ravi Kumar",
// //         location: "Himachal Pradesh",
// //         rating: 4.5,
// //         quantity: "1 kg",
// //         description: "Freshly harvested crisp and juicy apples from the hills of Himachal."
// //       },
// //       {
// //         id: 2,
// //         name: "Organic Tomatoes",
// //         price: 60,
// //         category: "vegetables",
// //         image: "/images/tomato.jpg",
// //         farmer: "Anita Desai",
// //         location: "Karnataka",
// //         rating: 4.2,
// //         quantity: "1 kg",
// //         description: "Pesticide-free, vine-ripened tomatoes perfect for salads and cooking."
// //       },
// //       {
// //         id: 3,
// //         name: "Premium Basmati Rice",
// //         price: 150,
// //         category: "crops",
// //         image: "/images/rice.jpg",
// //         farmer: "Sukhbir Singh",
// //         location: "Punjab",
// //         rating: 4.8,
// //         quantity: "5 kg",
// //         description: "Long-grain aromatic basmati rice, aged for perfect texture and flavor."
// //       },
// //       {
// //         id: 4,
// //         name: "Green Bananas",
// //         price: 40,
// //         category: "fruits",
// //         image: "/images/banana.jpg",
// //         farmer: "Manoj Verma",
// //         location: "Kerala",
// //         rating: 4.0,
// //         quantity: "12 pcs",
// //         description: "Farm fresh green bananas that will ripen perfectly within days."
// //       },
// //       {
// //         id: 5,
// //         name: "Fresh Carrots",
// //         price: 50,
// //         category: "vegetables",
// //         image: "/images/carrot.jpg",
// //         farmer: "Priya Sharma",
// //         location: "Haryana",
// //         rating: 4.3,
// //         quantity: "1 kg",
// //         description: "Sweet and crunchy carrots, perfect for salads or cooking."
// //       },
// //       {
// //         id: 6,
// //         name: "Organic Wheat",
// //         price: 120,
// //         category: "crops",
// //         image: "/images/wheat.jpg",
// //         farmer: "Rajesh Patel",
// //         location: "Madhya Pradesh",
// //         rating: 4.6,
// //         quantity: "10 kg",
// //         description: "Organically grown wheat, perfect for making rotis and breads."
// //       }
// //     ];
// //   };

// //   return (
// //     <div className="buyer-dashboard">
// //       {/* Hero Section */}
// //       <div className="hero-section">
// //         <div className="hero-content">
// //           <h1>Farm-Fresh Products Directly From Farmers</h1>
// //           <p>Support local farmers and get the freshest organic produce delivered to your doorstep.</p>
// //           <div className="search-bar hero-search">
// //             <div className="search-input-wrapper">
// //               <div className="search-icon-wrapper">
// //                 <FaSearch className="search-icon" />
// //               </div>
// //               <input
// //                 type="text"
// //                 placeholder="Search for fruits, vegetables, crops..."
// //                 value={searchQuery}
// //                 onChange={(e) => setSearchQuery(e.target.value)}
// //               />
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="dashboard-content">
// //         {/* Category Section */}
// //         <div className="category-section">
// //           <h2>Browse by Category</h2>
// //           <div className="category-card-container">
// //             <div 
// //               className={`category-card ${selectedCategory === "all" ? "active" : ""}`} 
// //               onClick={() => handleCategoryClick("all")}
// //             >
// //               <div className="category-img-container">
// //                 <img src="/images/all-products.jpg" alt="All Products" className="category-img" />
// //               </div>
// //               <p>All Products</p>
// //             </div>
// //             <div 
// //               className={`category-card ${selectedCategory === "fruits" ? "active" : ""}`} 
// //               onClick={() => handleCategoryClick("fruits")}
// //             >
// //               <div className="category-img-container">
// //                 <img src="/images/fruits.jpg" alt="Fruits" className="category-img" />
// //               </div>
// //               <p>Fruits <FaAppleAlt className="category-icon" /></p>
// //             </div>
// //             <div 
// //               className={`category-card ${selectedCategory === "vegetables" ? "active" : ""}`}
// //               onClick={() => handleCategoryClick("vegetables")}
// //             >
// //               <div className="category-img-container">
// //                 <img src="/images/vegetables.jpg" alt="Vegetables" className="category-img" />
// //               </div>
// //               <p>Vegetables <FaCarrot className="category-icon" /></p>
// //             </div>
// //             <div 
// //               className={`category-card ${selectedCategory === "crops" ? "active" : ""}`}
// //               onClick={() => handleCategoryClick("crops")}
// //             >
// //               <div className="category-img-container">
// //                 <img src="/images/crops.jpg" alt="Crops" className="category-img" />
// //               </div>
// //               <p>Crops <FaSeedling className="category-icon" /></p>
// //             </div>
// //           </div>
// //         </div>
        
// //         {/* Products Section */}
// //         <div className="products-section">
// //           <div className="products-header">
// //             <h2>{selectedCategory === "all" ? "All Products" : 
// //                  selectedCategory === "fruits" ? "Fruits" :
// //                  selectedCategory === "vegetables" ? "Vegetables" : "Crops"}
// //             </h2>
// //             <div className="product-controls">
// //               <div className="sort-dropdown">
// //                 <select 
// //                   value={sortOption} 
// //                   onChange={(e) => setSortOption(e.target.value)}
// //                   className="sort-select"
// //                 >
// //                   <option value="featured">Featured</option>
// //                   <option value="price-low">Price: Low to High</option>
// //                   <option value="price-high">Price: High to Low</option>
// //                   <option value="rating">Rating</option>
// //                 </select>
// //               </div>
// //               <button 
// //                 className="filter-btn"
// //                 onClick={() => setShowFilters(!showFilters)}
// //               >
// //                 <FaFilter /> Filter
// //               </button>
// //             </div>
// //           </div>
          
// //           {showFilters && (
// //             <div className="filter-panel">
// //               <div className="price-filter">
// //                 <h4>Price Range</h4>
// //                 <div className="price-inputs">
// //                   <div>
// //                     <label>Min (₹):</label>
// //                     <input 
// //                       type="number" 
// //                       min="0" 
// //                       value={priceRange.min}
// //                       onChange={(e) => setPriceRange({...priceRange, min: Number(e.target.value)})}
// //                     />
// //                   </div>
// //                   <div>
// //                     <label>Max (₹):</label>
// //                     <input 
// //                       type="number" 
// //                       min="0" 
// //                       value={priceRange.max}
// //                       onChange={(e) => setPriceRange({...priceRange, max: Number(e.target.value)})}
// //                     />
// //                   </div>
// //                 </div>
// //                 <input
// //                   type="range"
// //                   min="0"
// //                   max="1000"
// //                   value={priceRange.max}
// //                   onChange={(e) => setPriceRange({...priceRange, max: Number(e.target.value)})}
// //                   className="price-slider"
// //                 />
// //               </div>
// //               <button 
// //                 className="apply-filter-btn"
// //                 onClick={() => setShowFilters(false)}
// //               >
// //                 Apply Filters
// //               </button>
// //             </div>
// //           )}

// //           {isLoading ? (
// //             <div className="loading-spinner">
// //               <div className="spinner"></div>
// //               <p>Loading products...</p>
// //             </div>
// //           ) : filteredProducts.length === 0 ? (
// //             <div className="no-products-found">
// //               <h3>No products found</h3>
// //               <p>Try adjusting your search criteria or filter options</p>
// //             </div>
// //           ) : (
// //             <div className="product-list">
// //               {filteredProducts.map((product, index) => (
// //                 <div key={product.id || index} className="product-card">
// //                   <div className="product-image-container">
// //                     <img 
// //                       src={product.image || "/images/default-image.jpg"} 
// //                       alt={product.name || "Unnamed Product"} 
// //                       className="product-image"
// //                     />
// //                     <button 
// //                       className={`favorite-btn ${isFavorite(product.id) ? 'favorited' : ''}`}
// //                       onClick={() => toggleFavorite(product)}
// //                     >
// //                       <FaHeart />
// //                     </button>
// //                   </div>
// //                   <div className="product-details">
// //                     <h3>{product.name || product.title || "No Name Available"}</h3>
// //                     <div className="product-meta">
// //                       <p className="product-price">₹{product.price ? product.price : "Not Provided"}</p>
// //                       <p className="product-quantity">{product.quantity}</p>
// //                     </div>
// //                     <p className="product-farmer">
// //                       <span>Farmer:</span> {product.farmer}
// //                     </p>
// //                     <p className="product-location">
// //                       <FaMapMarkerAlt /> {product.location}
// //                     </p>
// //                     <div className="product-rating">
// //                       {Array(5).fill().map((_, i) => (
// //                         <span 
// //                           key={i} 
// //                           className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
// //                         >
// //                           ★
// //                         </span>
// //                       ))}
// //                       <span className="rating-value">{product.rating}</span>
// //                     </div>
// //                     <button 
// //                       className="add-to-cart-btn" 
// //                       onClick={() => handleAddToCart(product)}
// //                     >
// //                       Add to Cart
// //                     </button>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default BuyerDashboard;


import React from 'react';
import ProductCategories from '../pages/CategoryCard';
// import ProductListing from '../pages/ProductsSection';
// Import other components like Navbar if needed

const BuyerDashboard = () => {
  return (
    <div>
      {/* Your existing Navbar should be rendered here or in a layout component */}
      <div className="bg-gray-100 min-h-screen">
        <ProductCategories />
        {/* <ProductListing /> */}
        {/* Add more sections as needed */}
      </div>
    </div>
  );
};

export default BuyerDashboard;