import React, { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ image, name, price, stock }) => {
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [showQuickView, setShowQuickView] = useState(false);
    
    const isOutOfStock = stock === 0;
    const isLowStock = stock < 10 && stock > 0;
    const rating = 4.5; // Mock rating
    const reviews = 128; // Mock reviews

    const toggleWishlist = (e) => {
        e.stopPropagation();
        setIsWishlisted(!isWishlisted);
    };

    return (
        <div 
            className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}
            onMouseEnter={() => setShowQuickView(true)}
            onMouseLeave={() => setShowQuickView(false)}
        >
            <div className="image-container">
                <img src={image} alt={name} className="product-image" />
                
                {/* Badges */}
                <div className="badges-container">
                    {isOutOfStock && (
                        <span className="badge out-stock">
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M6 1L1 6L6 11M11 6L6 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                            Out of Stock
                        </span>
                    )}
                    {isLowStock && (
                        <span className="badge low-stock">
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M6 2V6M6 9V9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                            Only {stock} left
                        </span>
                    )}
                    {!isOutOfStock && (
                        <span className="badge free-shipping">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                <path d="M13 16V6C13 4.89543 13.8954 4 15 4H20L23 9V16M13 16H3M13 16H15M3 16C3 17.6569 4.34315 19 6 19C7.65685 19 9 17.6569 9 16M3 16C3 14.3431 4.34315 13 6 13C7.65685 13 9 14.3431 9 16M15 16C15 17.6569 16.3431 19 18 19C19.6569 19 21 17.6569 21 16M15 16C15 14.3431 16.3431 13 18 13C19.6569 13 21 14.3431 21 16M1 4H11V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            Free Ship
                        </span>
                    )}
                </div>

                {/* Wishlist Button */}
                <button 
                    className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
                    onClick={toggleWishlist}
                    aria-label="Add to wishlist"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill={isWishlisted ? "currentColor" : "none"}>
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>

                {/* Quick View Overlay */}
                {showQuickView && !isOutOfStock && (
                    <div className="quick-view-overlay">
                        <button className="quick-view-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            Quick View
                        </button>
                    </div>
                )}
            </div>

            <div className="card-content">
                {/* Rating */}
                <div className="rating-container">
                    <div className="stars">
                        {[...Array(5)].map((_, i) => (
                            <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < Math.floor(rating) ? "#fbbf24" : "none"}>
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        ))}
                    </div>
                    <span className="rating-text">{rating} ({reviews})</span>
                </div>

                <h3 className="product-name">{name}</h3>
                
                <div className="price-container">
                    <p className="product-price">${price.toFixed(2)}</p>
                    {!isOutOfStock && stock < 15 && (
                        <span className="stock-indicator">
                            <span className="stock-dot"></span>
                            In Stock
                        </span>
                    )}
                </div>

                <div className="card-actions">
                    <button
                        className="add-to-cart-btn"
                        disabled={isOutOfStock}
                    >
                        {isOutOfStock ? (
                            <>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                                    <path d="M15 9l-6 6M9 9l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                                </svg>
                                Unavailable
                            </>
                        ) : (
                            <>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                    <circle cx="9" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
                                    <circle cx="20" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                Add to Cart
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
