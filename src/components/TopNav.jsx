import React from 'react';
import { Link } from 'react-router-dom';
import './TopNav.css';

const TopNav = () => {
  return (
    <nav className="topnav">
      <div className="topnav-container">
        <Link to="/" className="topnav-logo">
          AI Resume Builder
        </Link>
        <div className="topnav-links">
          <Link to="/builder" className="topnav-link">Builder</Link>
          <Link to="/preview" className="topnav-link">Preview</Link>
          <Link to="/proof" className="topnav-link">Proof</Link>
        </div>
      </div>
    </nav>
  );
};

export default TopNav;
