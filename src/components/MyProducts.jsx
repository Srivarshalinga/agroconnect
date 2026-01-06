
import React,{ useState} from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/myProducts.css";

const MyProducts = ({ products }) => {
    const navigate = useNavigate();
  return (
    <div className="my-products-container">
      <h2 className="title">All Products</h2>
      <div className="product-list">
        {products.length > 0 ? (
          products.map((product, index) => (
            <div key={index} className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
              <img src={product.image} alt={product.title} className="product-image" />
              <h3 className="product-title">{product.title}</h3>
              <p className="product-price">Price: Rs {product.price}</p>
            </div>
          ))
        ) : (
          <p>No products added yet.</p>
        )}
      </div>
    </div>
  );
};

export default MyProducts;
