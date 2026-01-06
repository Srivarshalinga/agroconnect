import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/BuyerDashboard.css';

const ProductSearch = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Load products from localStorage on component mount
  useEffect(() => {
    const loadProducts = () => {
      try {
        const storedProducts = localStorage.getItem('farmerProducts');
        if (storedProducts) {
          const parsedProducts = JSON.parse(storedProducts);
          setProducts(parsedProducts);
          setFilteredProducts(parsedProducts);
        } else {
          // Demo data if no products exist
          const demoProducts = [
            { id: 1, name: 'Fresh Apples', producer: 'Green Valley Farms', image: '/placeholder.jpg', path: '/products/1' },
            { id: 2, name: 'Organic Bananas', producer: 'Sunrise Orchards', image: '/placeholder.jpg', path: '/products/2' },
            { id: 3, name: 'Tomatoes', producer: 'Harvest Fields', image: '/placeholder.jpg', path: '/products/3' },
          ];
          localStorage.setItem('farmerProducts', JSON.stringify(demoProducts));
          setProducts(demoProducts);
          setFilteredProducts(demoProducts);
        }
      } catch (error) {
        console.error('Error loading products from localStorage:', error);
      }
    };

    loadProducts();
  }, []);

  // Handle search input changes
  const handleSearchChange = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    
    const filtered = products.filter(product => 
      product.name.toLowerCase().includes(term) || 
      product.producer.toLowerCase().includes(term)
    );
    
    setFilteredProducts(filtered);
  };

  return (
    <div className="products-section container">      
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products by name or farmer..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input"
        />
      </div>
      
      <div className="section-title">
        <h2>All Products</h2>
        <div className="title-underline"></div>
      </div>
      
      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Link to={product.path} key={product.id} className="product-card">
              <div className="product-image">
                <span>250 × 180</span>
              </div>
              <div className="product-details">
                <h3>{product.name}</h3>
                <p>By {product.producer}</p>
              </div>
            </Link>
          ))
        ) : (
          <div className="no-results">No products found matching your search.</div>
        )}
      </div>
    </div>
  );
};

export default ProductSearch;