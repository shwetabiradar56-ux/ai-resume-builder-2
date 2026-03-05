import React from 'react';
import './TopBar.css';

const TopBar = () => {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <h1 className="topbar-title">AI Resume Builder</h1>
      </div>
      
      <div className="topbar-right">
        <a href="/rb/proof" className="back-link">← Back to Build Track</a>
      </div>
    </div>
  );
};

export default TopBar;
