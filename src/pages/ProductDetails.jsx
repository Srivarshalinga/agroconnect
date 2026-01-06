// import { useParams, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";

// const ProductDetails = () => {
//   const { id } = useParams(); // Get product ID from URL
//   const navigate = useNavigate();
//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     // Fetch products from localStorage
//     const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    
//     // Find the selected product
//     const selectedProduct = storedProducts.find((item) => item.id.toString() === id);

//     if (selectedProduct) {
//       setProduct(selectedProduct);
//     } else {
//       alert("Product not found!");
//       navigate("/products"); // Redirect if not found
//     }
//   }, [id, navigate]);

//   // Handle delete function
//   const handleDelete = () => {
//     if (window.confirm("Are you sure you want to delete this product?")) {
//       const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
//       const updatedProducts = storedProducts.filter((item) => item.id.toString() !== id);
//       localStorage.setItem("products", JSON.stringify(updatedProducts));
      
//       alert("Product deleted successfully!");
//       navigate("/products"); // Redirect back to product list
//     }
//   };

//   if (!product) return <h2>Loading...</h2>;

//   return (
//     <div className="product-details">
//       <img src={product.image} alt={product.name} style={{ width: "300px" }} />
//       <h2>{product.name}</h2>
//       <p><strong>Price:</strong> Rs. {product.price} per Kg</p>
//       <p><strong>Stock:</strong> {product.stock} Kgs</p>
//       <p><strong>Delivery:</strong> {product.delivery ? "Yes, Applicable" : "No"}</p>
      
//       <button className="btn btn-danger" onClick={handleDelete}>
//         Delete Product
//       </button>
//     </div>
//   );
// };

// export default ProductDetails;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/FarmerProducts.css";

const FarmerProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({});

  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    const found = storedProducts.find(p => p.id === parseInt(productId));
    if (found) {
      setProduct(found);
      setEditedData(found);
    }
  }, [productId]);

  const handleDelete = () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    const updated = storedProducts.filter(p => p.id !== parseInt(productId));
    localStorage.setItem("products", JSON.stringify(updated));
    navigate("/farmer/products");
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    const updated = storedProducts.map(p =>
      p.id === parseInt(productId) ? { ...p, ...editedData } : p
    );
    localStorage.setItem("products", JSON.stringify(updated));
    setProduct({ ...product, ...editedData });
    setIsEditing(false);
  };

  if (!product) return <p>Product not found</p>;

  return (
    <div>
      <button className="back-btn" onClick={() => navigate(-1)}>
  ← Back
</button>
    <div className="product-detail-container">
      <img src={product.image} alt={product.title} className="detail-image" />
      {isEditing ? (
        <div className="edit-form">
          <input name="title" value={editedData.title} onChange={handleChange} />
          <textarea name="description" value={editedData.description} onChange={handleChange} />
          <input name="price" type="number" value={editedData.price} onChange={handleChange} />
          <input name="stock" type="number" value={editedData.stock} onChange={handleChange} />
          <input name="expiryDate" type="date" value={editedData.expiryDate} onChange={handleChange} />
          <input name="image" type="text" value={editedData.image} onChange={handleChange} />
          <button onClick={handleSave} className="save-btn">Save</button>
        </div>
      
      ) : (
        <>
          <h2>{product.title}</h2>
          <p><strong>Description:</strong> {product.description}</p>
          <p><strong>Price:</strong> Rs. {product.price} per kg</p>
          <p><strong>Stock:</strong> {product.stock} kg</p>
          <p><strong>Expiry Date:</strong> {product.expiry}</p>
          {/* <p><strong>Farmer Name:</strong> {product.farmerName}</p> */}
          <div className="button-group">
            <button onClick={handleEditClick} className="edit-btn">Edit</button>
            <button onClick={handleDelete} className="delete-btn">Delete</button>
          </div>
        </>
      )}
    </div>
    </div>
  );
};

export default FarmerProductDetail;

