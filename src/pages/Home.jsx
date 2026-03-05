import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="home-container">
        <div className="home-content">
          <h1 className="home-headline">Build a Resume That Gets Read.</h1>
          <p className="home-subheadline">
            Create a professional, ATS-friendly resume in minutes with our 
            intelligent builder.
          </p>
          <Link to="/builder" className="home-cta">
            Start Building
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
