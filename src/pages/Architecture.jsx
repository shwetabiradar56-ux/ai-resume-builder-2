import React from 'react';
import PremiumLayout from '../components/PremiumLayout';
import './StepPage.css';

const ArchitecturePage = () => {
  return (
    <PremiumLayout 
      title="System Architecture" 
      description="Design the high-level architecture for AI Resume Builder"
    >
      <div className="step-page">
        <div className="step-content">
          <section className="content-section">
            <h3>Core Components</h3>
            <div className="architecture-diagram">
              <div className="arch-box">Frontend (React)</div>
              <div className="arch-arrow">↓</div>
              <div className="arch-box">API Gateway</div>
              <div className="arch-arrow">↓</div>
              <div className="arch-box">Backend Services</div>
              <div className="arch-arrow">↓</div>
              <div className="arch-box">Database + AI Services</div>
            </div>
          </section>

          <section className="content-section">
            <h3>Tech Stack</h3>
            <div className="tech-stack-grid">
              <div className="tech-card">
                <h4>Frontend</h4>
                <p>React, Vite, TailwindCSS</p>
              </div>
              <div className="tech-card">
                <h4>Backend</h4>
                <p>Node.js, Express / Python FastAPI</p>
              </div>
              <div className="tech-card">
                <h4>Database</h4>
                <p>PostgreSQL / MongoDB</p>
              </div>
              <div className="tech-card">
                <h4>AI/ML</h4>
                <p>OpenAI API, Custom NLP models</p>
              </div>
            </div>
          </section>

          <section className="content-section">
            <h3>Key Integrations</h3>
            <ul className="feature-list">
              <li>OpenAI GPT for content generation</li>
              <li>PDF generation libraries</li>
              <li>Cloud storage (AWS S3 / Firebase)</li>
              <li>Authentication (Firebase Auth / Auth0)</li>
            </ul>
          </section>

          <div className="artifact-prompt">
            <strong>Your Task:</strong> Create detailed system architecture diagrams. 
            Include data flow, component interactions, and infrastructure decisions.
          </div>
        </div>
      </div>
    </PremiumLayout>
  );
};

export default ArchitecturePage;
