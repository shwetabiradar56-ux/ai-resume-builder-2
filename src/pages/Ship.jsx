import React from 'react';
import PremiumLayout from '../components/PremiumLayout';
import './StepPage.css';

const ShipPage = () => {
  return (
    <PremiumLayout 
      title="Ship Phase" 
      description="Deploy and launch the AI Resume Builder"
    >
      <div className="step-page">
        <div className="step-content">
          <section className="content-section">
            <h3>Deployment Checklist</h3>
            <div className="checklist">
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Production build optimized</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Environment variables configured</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Database migrations run</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>SSL certificates installed</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>CDN configured for static assets</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Monitoring and logging set up</span>
              </label>
            </div>
          </section>

          <section className="content-section">
            <h3>Deployment Options</h3>
            <div className="deploy-options">
              <div className="deploy-option">
                <h4>Vercel / Netlify</h4>
                <p>Best for frontend hosting with automatic deployments</p>
              </div>
              <div className="deploy-option">
                <h4>AWS / GCP / Azure</h4>
                <p>Full cloud infrastructure for scalable backend</p>
              </div>
              <div className="deploy-option">
                <h4>Railway / Render</h4>
                <p>Simplified deployment for full-stack apps</p>
              </div>
            </div>
          </section>

          <section className="content-section">
            <h3>Launch Plan</h3>
            <ol className="flow-steps">
              <li><strong>Soft Launch:</strong> Release to beta users for feedback</li>
              <li><strong>Gather Metrics:</strong> Monitor performance, errors, user behavior</li>
              <li><strong>Iterate:</strong> Fix critical issues, optimize based on feedback</li>
              <li><strong>Public Launch:</strong> Announce on social media, communities</li>
              <li><strong>Marketing:</strong> Content marketing, SEO, paid ads</li>
            </ol>
          </section>

          <section className="content-section">
            <h3>Post-Launch Monitoring</h3>
            <ul className="feature-list">
              <li>Track daily active users (DAU)</li>
              <li>Monitor server response times</li>
              <li>Watch error rates and crash reports</li>
              <li>Collect user feedback via surveys</li>
              <li>Analyze conversion funnel metrics</li>
            </ul>
          </section>

          <div className="artifact-prompt">
            <strong>Your Task:</strong> Document your deployment strategy, launch plan, 
            and post-launch monitoring approach. Include deployment links and screenshots.
          </div>
        </div>
      </div>
    </PremiumLayout>
  );
};

export default ShipPage;
