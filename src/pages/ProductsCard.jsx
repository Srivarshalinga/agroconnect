import React, { useState } from 'react';

function ProductCard({ product, onAddToCart }) {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product.id);
    setIsAdded(true);
    
    setTimeout(() => {
      setIsAdded(false);
    }, 1000);
  };

  return (
    <div className="product-card">
      <img 
        className="product-image" 
        src={product.image} 
        alt={product.name}
      />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-farmer">By {product.farmer}</p>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <button 
          className={`add-to-cart ${isAdded ? 'added' : ''}`} 
          onClick={handleAddToCart}
        >
          {isAdded ? "Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;