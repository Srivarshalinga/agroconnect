import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/BuyerDashboard.css';
import Storage from "../utils/localStorageService";

const CombinedProductsView = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [activeCategory, setActiveCategory] = useState('All');
    const [cart, setCart] = useState([]);
    const [notification, setNotification] = useState('');

    const categories = [
        { name: 'Fruits', image: '/assets/buyer-db-fruits.jpg' },
        { name: 'Vegetables', image: '/assets/buyer-db-vegetables.jpg' },
        { name: 'Commodities', image: '/assets/buyer-db-commodities.png', categoryKey: 'Commodities and Others' }
    ];

    useEffect(() => {
        const loadProducts = () => {
            try {
                const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
                const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
                if (storedProducts.length > 0) {
                    setProducts(storedProducts);
                    setFilteredProducts(storedProducts);
                } else {
                    const demoProducts = [
                        { id: 1, title: 'Fresh Apples', FarmerName: 'Green Valley Farms', image: '/placeholder.jpg', price: 100, stock: 10, expiry: '2025-05-01', category: 'Fruits' },
                        { id: 2, title: 'Organic Bananas', FarmerName: 'Sunrise Orchards', image: '/placeholder.jpg', price: 50, stock: 20, expiry: '2025-06-01', category: 'Fruits' },
                        { id: 3, title: 'Tomatoes', FarmerName: 'Harvest Fields', image: '/placeholder.jpg', price: 30, stock: 15, expiry: '2025-05-10', category: 'Vegetables' },
                        { id: 4, title: 'Wheat', FarmerName: 'Field Pro Farms', image: '/placeholder.jpg', price: 25, stock: 50, expiry: '2025-06-15', category: 'Commodities and Others' }
                    ];
                    setProducts(demoProducts);
                    setFilteredProducts(demoProducts);
                }
                setCart(storedCart);
            } catch (error) {
                console.error('Error loading products or cart:', error);
            }
        };

        loadProducts();
    }, []);

    useEffect(() => {
        // Update localStorage when cart changes
        localStorage.setItem("cart", JSON.stringify(cart));
        
        // Dispatch a custom event to notify other components about cart updates
        const cartUpdateEvent = new CustomEvent('cartUpdated', { 
            detail: { cartItems: cart }
        });
        window.dispatchEvent(cartUpdateEvent);
    }, [cart]);

    const handleSearchChange = (e) => {
        const term = e.target.value.toLowerCase();
        setSearchTerm(term);
        setActiveCategory('All');

        if (term.trim() === '') {
            setIsSearching(false);
            setFilteredProducts(products);
        } else {
            setIsSearching(true);
            const filtered = products.filter(product =>
                (product.title && product.title.toLowerCase().includes(term)) ||
                (product.FarmerName && product.FarmerName.toLowerCase().includes(term)) ||
                (product.description && product.description.toLowerCase().includes(term))
            );
            setFilteredProducts(filtered);
        }
    };

    const handleCategoryClick = (category) => {
        setActiveCategory(category);
        setIsSearching(false);

        if (category === 'All') {
            setFilteredProducts(products);
        } else {
            const filtered = products.filter(product => product.category?.toLowerCase() === category.toLowerCase());
            setFilteredProducts(filtered);
        }
    };

    const handleAddToCart = (product) => {
        // Add product to cart array
        const updatedCart = [...cart, product];
        setCart(updatedCart); // Update the cart state
        
        // Show the notification that the product was added to the cart
        setNotification(`Added ${product.title} to cart!`);
        
        // Hide the notification after 3 seconds
        setTimeout(() => {
            setNotification('');
        }, 3000);
    };

    // Styles
    const searchBarStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 0',
        borderRadius: '8px',
        marginBottom: '20px',
        width: '100%',
        gap: '15px'
    };

    const searchInputStyle = {
        flex: '1',
        padding: '12px 20px',
        fontSize: '16px',
        border: '2px solid #e0e0e0',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
        transition: 'all 0.3s ease',
        outline: 'none'
    };

    const allProductsButtonStyle = {
        padding: '12px 24px',
        fontSize: '16px',
        fontWeight: '600',
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        transition: 'all 0.3s ease'
    };

    const notificationStyle = {
        position: 'fixed',
        top: '80px',
        right: '20px',
        backgroundColor: '#4CAF50',
        color: 'white',
        padding: '12px 25px',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
        zIndex: '1000',
        animation: 'fadeIn 0.3s, fadeOut 0.3s 2.7s',
        maxWidth: '300px'
    };

    const productsGridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '25px',
        margin: '30px 0'
    };

    const productCardStyle = {
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'white',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        height: '100%',
        cursor: 'pointer',
        border: '1px solid #f0f0f0'
    };

    const productImageStyle = {
        width: '100%',
        height: '220px',
        objectFit: 'cover',
        borderTopLeftRadius: '12px',
        borderTopRightRadius: '12px'
    };

    const productDetailsStyle = {
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        justifyContent: 'space-between'
    };

    const productTitleStyle = {
        fontSize: '18px',
        fontWeight: '600',
        marginBottom: '10px',
        color: '#333'
    };

    const farmerNameStyle = {
        fontSize: '14px',
        color: '#666',
        marginBottom: '15px'
    };

    const priceStyle = {
        fontSize: '18px',
        fontWeight: '700',
        color: '#4CAF50',
        marginBottom: '10px'
    };

    const infoRowStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '8px',
        fontSize: '14px',
        color: '#555'
    };

    const addToCartButtonStyle = {
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        padding: '12px 0',
        fontWeight: '600',
        fontSize: '15px',
        cursor: 'pointer',
        marginTop: '15px',
        transition: 'background-color 0.2s ease',
        width: '100%',
        textAlign: 'center'
    };

    const badgeStyle = {
        display: 'inline-block',
        padding: '4px 10px',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: '500',
        textTransform: 'uppercase',
        backgroundColor: '#e8f5e9',
        color: '#4CAF50',
        marginBottom: '15px'
    };

    return (
        <div className="container">
            {notification && (
                <div style={notificationStyle}>
                    <p style={{ margin: 0, fontWeight: '500' }}>{notification}</p>
                </div>
            )}

            <div style={searchBarStyle}>
                <input
                    type="text"
                    placeholder="Search products by name or farmer..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    style={searchInputStyle}
                />
                <button 
                    onClick={() => handleCategoryClick('All')}
                    style={allProductsButtonStyle}
                >
                    All Products
                </button>
            </div>

            {!isSearching && (
                <div style={{
                    marginTop: '20px',
                    marginBottom: '40px'
                }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '20px'
                    }}>
                        {categories.map((category, index) => (
                            <div 
                                key={index} 
                                onClick={() => handleCategoryClick(category.name)}
                                style={{
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.08)',
                                    position: 'relative',
                                    cursor: 'pointer',
                                    transition: 'transform 0.3s ease',
                                    height: '180px',
                                    background: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.5)), url(${category.image})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <h3 style={{
                                    color: 'white',
                                    fontSize: '24px',
                                    fontWeight: '600',
                                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)',
                                    margin: 0
                                }}>{category.name}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div>
                <div style={{
                    marginBottom: '20px',
                    borderBottom: '2px solid #eaeaea',
                    paddingBottom: '10px'
                }}>
                    <h2 style={{
                        fontSize: '24px',
                        fontWeight: '600',
                        color: '#333',
                        margin: 0
                    }}>
                        {isSearching ? "Search Results" : `${activeCategory} Products`}
                    </h2>
                </div>

                <div style={productsGridStyle}>
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => (
                            <div 
                                key={product.id} 
                                style={productCardStyle}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.12)';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
                                }}
                            >
                                <div style={{
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}>
                                    <img 
                                        src={product.image || "/placeholder.jpg"} 
                                        alt={product.title} 
                                        style={productImageStyle}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        top: '15px',
                                        right: '15px',
                                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                        borderRadius: '50%',
                                        width: '40px',
                                        height: '40px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                                        cursor: 'pointer'
                                    }} onClick={(e) => {
                                        e.stopPropagation();
                                        handleAddToCart(product);
                                    }}>
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M9 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"></path>
                                            <path d="M20 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"></path>
                                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                                        </svg>
                                    </div>
                                </div>
                                
                                <div style={productDetailsStyle}>
                                    <div>
                                        <div style={badgeStyle}>{product.category}</div>
                                        <h3 style={productTitleStyle}>{product.title}</h3>
                                        <p style={farmerNameStyle}>by {product.FarmerName}</p>
                                        
                                        <div style={infoRowStyle}>
                                            <span>Stock:</span>
                                            <span>{product.stock} kg</span>
                                        </div>
                                        <div style={infoRowStyle}>
                                            <span>Expiry:</span>
                                            <span>{product.expiry}</span>
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <div style={priceStyle}>₹{product.price} / kg</div>
                                        <button 
                                            style={addToCartButtonStyle} 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleAddToCart(product);
                                            }}
                                            onMouseOver={(e) => {
                                                e.currentTarget.style.backgroundColor = '#3d8b40';
                                            }}
                                            onMouseOut={(e) => {
                                                e.currentTarget.style.backgroundColor = '#4CAF50';
                                            }}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{
                            textAlign: 'center',
                            padding: '50px 0',
                            gridColumn: '1 / -1'
                        }}>
                            <div style={{
                                fontSize: '24px',
                                color: '#888',
                                marginBottom: '15px'
                            }}>
                                No products found
                            </div>
                            <p style={{
                                color: '#666',
                                fontSize: '16px'
                            }}>
                                Try searching for different products or selecting another category
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CombinedProductsView;