import React, { useState } from 'react';
import './PersonCard.css';

const PersonCard = ({ person }) => {
    const [showContact, setShowContact] = useState(false);
    
    // Check if methods exist, otherwise fallback to properties or default values
    const role = typeof person.getRole === 'function' ? person.getRole() : (person.role || 'Person');
    const intro = typeof person.introduce === 'function' ? person.introduce() : (person.intro || 'Hello!');
    
    // Safely access properties
    const name = person.name || 'Unknown';
    const age = person.age || '?';

    return (
        <div className={`person-card-enhanced ${role.toLowerCase()}`}>
            <div className="card-header-bg">
                <div className="role-badge-floating">{role}</div>
                <div className="header-pattern"></div>
            </div>
            
            <div className="card-content-wrapper">
                <div className="card-avatar-wrapper">
                    <div className="avatar-inner">
                        {role === 'Student' ? '🎓' : role === 'Teacher' ? '👨‍🏫' : '👤'}
                    </div>
                    <div className="avatar-status"></div>
                </div>

                <div className="card-title-section">
                    <h3>{name}</h3>
                    <span className="age">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                            <line x1="16" y1="2" x2="16" y2="6"/>
                            <line x1="8" y1="2" x2="8" y2="6"/>
                            <line x1="3" y1="10" x2="21" y2="10"/>
                        </svg>
                        {age} years old
                    </span>
                </div>

                <div className="details-grid">
                    {role === 'Student' && (
                        <>
                            <div className="detail-row">
                                <span className="detail-label">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                        <circle cx="8.5" cy="7" r="4"/>
                                        <polyline points="17 11 19 13 23 9"/>
                                    </svg>
                                    Student ID
                                </span>
                                <span className="detail-value">{person.studentId}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                                    </svg>
                                    Major
                                </span>
                                <span className="detail-value">{person.major}</span>
                            </div>
                        </>
                    )}

                    {role === 'Teacher' && (
                        <>
                            <div className="detail-row">
                                <span className="detail-label">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                                    </svg>
                                    Employee ID
                                </span>
                                <span className="detail-value">{person.employeeId}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                                    </svg>
                                    Subject
                                </span>
                                <span className="detail-value">{person.subject}</span>
                            </div>
                        </>
                    )}
                     
                    {role !== 'Student' && role !== 'Teacher' && (
                        <div className="detail-row">
                            <span className="detail-label">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10"/>
                                    <path d="M12 6v6l4 2"/>
                                </svg>
                                Status
                            </span>
                            <span className="detail-value">Active</span>
                        </div>
                    )}
                </div>

                <div className="intro-quote">
                    <svg className="quote-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                    </svg>
                    {intro}
                </div>

                <div className="contact-actions">
                    <button 
                        className="contact-btn"
                        onMouseEnter={() => setShowContact(true)}
                        onMouseLeave={() => setShowContact(false)}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                            <polyline points="22,6 12,13 2,6"/>
                        </svg>
                        Contact
                    </button>
                    {showContact && (
                        <div className="contact-tooltip">
                            {name.toLowerCase().replace(' ', '.')}@university.edu
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PersonCard;
