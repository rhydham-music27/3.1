import React from 'react';
import './BookList.css';

const BookList = ({ books, onRemoveBook }) => {
    // Function to get color theme based on book title (simple hashing)
    const getBookTheme = (title) => {
        const themes = [
            { bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#667eea' },
            { bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: '#f093fb' },
            { bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: '#4facfe' },
            { bg: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: '#43e97b' },
            { bg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', color: '#fa709a' },
            { bg: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)', color: '#30cfd0' },
            { bg: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', color: '#a8edea' },
            { bg: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)', color: '#ff9a9e' },
        ];
        
        const hash = title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        return themes[hash % themes.length];
    };

    if (books.length === 0) {
        return (
            <div className="no-books-enhanced">
                <div className="empty-icon">📚</div>
                <h3>Your library is empty</h3>
                <p>Start building your collection by adding some books!</p>
            </div>
        );
    }

    return (
        <div className="book-grid-enhanced">
            {books.map((book, index) => {
                const theme = getBookTheme(book.title);
                return (
                    <div 
                        key={book.id} 
                        className="book-card-enhanced"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div 
                            className="book-cover-enhanced" 
                            style={{ background: theme.bg }}
                        >
                            <div className="book-spine"></div>
                            <div className="book-icon">📖</div>
                            <div className="book-pages">
                                <div className="page"></div>
                                <div className="page"></div>
                                <div className="page"></div>
                            </div>
                        </div>
                        
                        <div className="book-info-enhanced">
                            <h3 className="book-title">{book.title}</h3>
                            <p className="book-author">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                    <circle cx="12" cy="7" r="4"/>
                                </svg>
                                {book.author}
                            </p>
                            
                            <div className="book-meta-enhanced">
                                <div className="meta-row">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="2" y="6" width="20" height="12" rx="2"/>
                                        <path d="M6 10h4M6 14h4M14 10h4M14 14h4"/>
                                    </svg>
                                    <span className="isbn-label">ISBN:</span>
                                    <span className="isbn-value">{book.isbn}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="book-actions-enhanced">
                            <button className="action-btn view-btn" aria-label="View book">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                    <circle cx="12" cy="12" r="3"/>
                                </svg>
                                View
                            </button>
                            <button 
                                className="action-btn remove-btn-enhanced"
                                onClick={() => onRemoveBook(book.id)}
                                aria-label="Remove book"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="3 6 5 6 21 6"/>
                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                                </svg>
                                Remove
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default BookList;
