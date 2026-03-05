import React from 'react';
import './Proof.css';

const Proof = () => {
  return (
    <div className="proof-page">
      <div className="proof-container">
        <h1>Proof</h1>
        <p className="proof-subtitle">Artifacts and documentation will be displayed here</p>
        
        <div className="proof-placeholder">
          <div className="placeholder-content">
            <svg 
              className="placeholder-icon"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
              />
            </svg>
            <h2>Coming Soon</h2>
            <p>This section is under construction. Check back later for project artifacts and documentation.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Proof;
