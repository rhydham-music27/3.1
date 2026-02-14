import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [searchOpen, setSearchOpen] = useState(false);
    const [cartCount] = useState(3); // Mock cart count

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <a href="/" className="navbar-logo-wrapper">
                    <span className="navbar-logo-icon">🛍️</span>
                    <span className="navbar-logo-text">ShopDemo<span className="logo-dot">.</span></span>
                </a>
                
                <ul className="navbar-menu">
                    <li className="navbar-item">
                        <a href="/" className="navbar-link">Home</a>
                    </li>
                    <li className="navbar-item">
                        <a href="#" className="navbar-link">Products</a>
                    </li>
                    <li className="navbar-item">
                        <a href="#" className="navbar-link">About</a>
                    </li>
                    <li className="navbar-item">
                        <a href="#" className="navbar-link">Contact</a>
                    </li>
                </ul>

                <div className="navbar-actions">
                    {/* Search */}
                    <div className={`search-wrapper ${searchOpen ? 'active' : ''}`}>
                        <button 
                            className="search-toggle"
                            onClick={() => setSearchOpen(!searchOpen)}
                            aria-label="Search"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                                <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                        </button>
                        <input 
                            type="text" 
                            className="search-input"
                            placeholder="Search products..."
                            onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
                        />
                    </div>

                    {/* Wishlist */}
                    <button className="navbar-icon-btn" aria-label="Wishlist">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>

                    {/* Cart */}
                    <button className="navbar-icon-btn cart-btn" aria-label="Shopping cart">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <circle cx="9" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
                            <circle cx="20" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
