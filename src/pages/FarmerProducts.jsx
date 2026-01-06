// import React, { useState, useEffect } from "react";
// import AddProduct from "../pages/AddProducts";
// import MyProducts from "../components/MyProducts";

// const FarmerProducts = () => {
//   const [products, setProducts] = useState([]);

//   // Load products from localStorage on mount and when it changes
//   useEffect(() => {
//     const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
//     setProducts(storedProducts);
//   }, []);

//   useEffect(() => {
//     // Listen for storage changes
//     const handleStorageChange = () => {
//       const updatedProducts = JSON.parse(localStorage.getItem("products")) || [];
//       setProducts(updatedProducts);
//     };

//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, []);

//   const handleAddProduct = (newProduct) => {
//     console.log("Received new product:", newProduct);  
//     const updatedProducts = [...products, newProduct];

//     setProducts(updatedProducts);
//     localStorage.setItem("products", JSON.stringify(updatedProducts));
//   };

//   return (
//     <div>
//       <h2>My Products</h2>
//       <AddProduct onAdd={handleAddProduct} />
//       <MyProducts products={products} />
//     </div>
//   );
// };

// export default FarmerProducts;


import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // ✅ Import Link
import AddProduct from "../pages/AddProducts";
import MyProducts from "../components/MyProducts";
import "../styles/FarmerProducts.css";
import Storage from "../utils/localStorageService"; 

const FarmerProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const storedProducts = Storage.get("products") || [];
    setProducts(storedProducts);
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      const updatedProducts = Storage.get("products") || [];
      setProducts(updatedProducts);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleAddProduct = (newProduct) => {
    console.log("Received new product:", newProduct);  
    const farmerName = localStorage.getItem("farmerName") || "Anonymous";
const updatedProducts = [...products,
   { ...newProduct, id: Date.now(), farmerName }];
 // ✅ Ensure each product has a unique id
    
    setProducts(updatedProducts);
    Storage.set("products", updatedProducts);
  };

  return (
    <div>
      <h2>My Products</h2>
      <AddProduct onAdd={handleAddProduct} />
      
      {/* ✅ Display products with links */}
      <div className="products-list">
  {products.map((product) => (
    <Link key={product.id} to={`/farmer/products/${product.id}`} style={{ textDecoration: "none", color: "black" }}>
      <div className="product-card">
        <img src={product.image} alt={product.title} className="farmer-products-image" />
        <h3>{product.title}</h3>
        <p>Price: Rs. {product.price} per Kg</p>
      </div>
    </Link>
  ))}
</div>

    </div>
  );
};

export default FarmerProducts;
