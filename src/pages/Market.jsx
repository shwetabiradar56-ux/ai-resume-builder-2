import React from 'react';
import PremiumLayout from '../components/PremiumLayout';
import './StepPage.css';

const MarketPage = () => {
  return (
    <PremiumLayout 
      title="Market Analysis" 
      description="Research and analyze the market landscape for resume building tools"
    >
      <div className="step-page">
        <div className="step-content">
          <section className="content-section">
            <h3>Market Size</h3>
            <p>
              The global resume writing services market is valued at $2.5B+ and growing. 
              Online job application platforms process millions of resumes daily.
            </p>
          </section>

          <section className="content-section">
            <h3>Competitor Analysis</h3>
            <div className="competitor-grid">
              <div className="competitor-card">
                <h4>Resume.io</h4>
                <p><strong>Strengths:</strong> Easy to use, good templates</p>
                <p><strong>Weaknesses:</strong> Expensive subscription, limited AI</p>
              </div>
              <div className="competitor-card">
                <h4>Zety</h4>
                <p><strong>Strengths:</strong> Professional designs, ATS-friendly</p>
                <p><strong>Weaknesses:</strong> Generic content suggestions</p>
              </div>
              <div className="competitor-card">
                <h4>Canva</h4>
                <p><strong>Strengths:</strong> Beautiful designs, free tier</p>
                <p><strong>Weaknesses:</strong> Not ATS-optimized, manual work</p>
              </div>
            </div>
          </section>

          <section className="content-section">
            <h3>Our Competitive Advantage</h3>
            <ul className="feature-list">
              <li>AI-powered content optimization tailored to job descriptions</li>
              <li>Real-time ATS scoring and feedback</li>
              <li>Industry-specific keyword optimization</li>
              <li>Affordable pricing with freemium model</li>
            </ul>
          </section>

          <div className="artifact-prompt">
            <strong>Your Task:</strong> Create a comprehensive market analysis document. 
            Include competitor features, pricing models, target demographics, and market trends.
          </div>
        </div>
      </div>
    </PremiumLayout>
  );
};

export default MarketPage;
