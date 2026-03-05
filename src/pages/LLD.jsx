import React from 'react';
import PremiumLayout from '../components/PremiumLayout';
import './StepPage.css';

const LLDPage = () => {
  return (
    <PremiumLayout 
      title="Low-Level Design" 
      description="Detailed design specifications for implementation"
    >
      <div className="step-page">
        <div className="step-content">
          <section className="content-section">
            <h3>Database Schema</h3>
            <div className="schema-section">
              <h4>Users Table</h4>
              <pre className="code-block">{`id | email | password_hash | created_at | subscription_tier`}</pre>
              
              <h4>Resumes Table</h4>
              <pre className="code-block">{`id | user_id | template_id | content_json | ats_score | created_at`}</pre>
              
              <h4>Templates Table</h4>
              <pre className="code-block">{`id | name | thumbnail_url | layout_config | is_premium`}</pre>
            </div>
          </section>

          <section className="content-section">
            <h3>API Endpoints</h3>
            <div className="api-list">
              <div className="api-endpoint">
                <span className="http-method post">POST</span>
                <code>/api/auth/register</code>
              </div>
              <div className="api-endpoint">
                <span className="http-method post">POST</span>
                <code>/api/auth/login</code>
              </div>
              <div className="api-endpoint">
                <span className="http-method get">GET</span>
                <code>/api/resumes</code>
              </div>
              <div className="api-endpoint">
                <span className="http-method post">POST</span>
                <code>/api/resumes/generate</code>
              </div>
              <div className="api-endpoint">
                <span className="http-method post">POST</span>
                <code>/api/ai/optimize</code>
              </div>
            </div>
          </section>

          <section className="content-section">
            <h3>Component Structure</h3>
            <ul className="feature-list">
              <li><code>&lt;ResumeEditor&gt;</code> - Main editing interface</li>
              <li><code>&lt;TemplateSelector&gt;</code> - Template browsing and selection</li>
              <li><code>&lt;AIOptimizer&gt;</code> - AI suggestions panel</li>
              <li><code>&lt;ATSScorer&gt;</code> - Real-time scoring display</li>
              <li><code>&lt;PDFExporter&gt;</code> - Export functionality</li>
            </ul>
          </section>

          <div className="artifact-prompt">
            <strong>Your Task:</strong> Create detailed low-level design documents including 
            class diagrams, database ERD, API specifications, and component hierarchies.
          </div>
        </div>
      </div>
    </PremiumLayout>
  );
};

export default LLDPage;
