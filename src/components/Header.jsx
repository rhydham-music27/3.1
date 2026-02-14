import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="lib-header">
            <div className="header-content">
                <div className="logo-container">
                    <div className="logo-icon-wrapper">
                        <span className="logo-icon">📚</span>
                        <div className="sparkle sparkle-1">✨</div>
                        <div className="sparkle sparkle-2">✨</div>
                    </div>
                    <div className="logo-text-wrapper">
                        <h1>LibManager<span className="logo-dot">.</span></h1>
                        <p className="header-subtitle">Manage your collection with elegance</p>
                    </div>
                </div>
                
                <div className="header-stats">
                    <div className="stat-card">
                        <div className="stat-icon">📖</div>
                        <div className="stat-content">
                            <span className="stat-value">500+</span>
                            <span className="stat-label">Books</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">✍️</div>
                        <div className="stat-content">
                            <span className="stat-value">200+</span>
                            <span className="stat-label">Authors</span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
