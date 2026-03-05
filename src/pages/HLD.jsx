import React from 'react';
import PremiumLayout from '../components/PremiumLayout';
import './StepPage.css';

const HLDPage = () => {
  return (
    <PremiumLayout 
      title="High-Level Design" 
      description="Define the major system components and their interactions"
    >
      <div className="step-page">
        <div className="step-content">
          <section className="content-section">
            <h3>System Modules</h3>
            <div className="module-list">
              <div className="module-item">
                <h4>1. User Management</h4>
                <p>Authentication, profile management, subscription handling</p>
              </div>
              <div className="module-item">
                <h4>2. Resume Editor</h4>
                <p>Real-time editing, template selection, preview functionality</p>
              </div>
              <div className="module-item">
                <h4>3. AI Engine</h4>
                <p>Content optimization, keyword extraction, scoring algorithm</p>
              </div>
              <div className="module-item">
                <h4>4. Export Service</h4>
                <p>PDF generation, formatting, download management</p>
              </div>
            </div>
          </section>

          <section className="content-section">
            <h3>Data Flow</h3>
            <ol className="flow-steps">
              <li>User inputs job description or role</li>
              <li>AI analyzes requirements and extracts keywords</li>
              <li>System suggests optimized content</li>
              <li>User reviews and customizes suggestions</li>
              <li>Resume scored for ATS compatibility</li>
              <li>Final PDF generated and downloaded</li>
            </ol>
          </section>

          <div className="artifact-prompt">
            <strong>Your Task:</strong> Document the high-level design with module descriptions, 
            APIs needed, database schema overview, and integration points.
          </div>
        </div>
      </div>
    </PremiumLayout>
  );
};

export default HLDPage;
