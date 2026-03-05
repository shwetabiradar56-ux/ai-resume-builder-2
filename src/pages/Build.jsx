import React from 'react';
import PremiumLayout from '../components/PremiumLayout';
import './StepPage.css';

const BuildPage = () => {
  return (
    <PremiumLayout 
      title="Build Phase" 
      description="Start building the AI Resume Builder application"
    >
      <div className="step-page">
        <div className="step-content">
          <section className="content-section">
            <h3>Development Setup</h3>
            <ol className="flow-steps">
              <li>Initialize React project with Vite</li>
              <li>Set up project structure and routing</li>
              <li>Install dependencies (React Router, UI libraries)</li>
              <li>Configure TailwindCSS or styled-components</li>
              <li>Set up state management (Context API / Redux)</li>
            </ol>
          </section>

          <section className="content-section">
            <h3>Core Features to Build</h3>
            <div className="feature-grid">
              <div className="feature-card">
                <h4>MVP Features</h4>
                <ul>
                  <li>User authentication</li>
                  <li>Resume editor interface</li>
                  <li>Template selection</li>
                  <li>Basic AI suggestions</li>
                  <li>PDF export</li>
                </ul>
              </div>
              <div className="feature-card">
                <h4>Advanced Features</h4>
                <ul>
                  <li>Real-time ATS scoring</li>
                  <li>Job description analyzer</li>
                  <li>Multiple template themes</li>
                  <li>Version history</li>
                  <li>Collaboration tools</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="content-section">
            <h3>Implementation Order</h3>
            <div className="priority-list">
              <div className="priority-item high">
                <span className="priority-badge">P0</span>
                <div>
                  <strong>Authentication & User Management</strong>
                  <p>Set up Firebase Auth or custom auth system</p>
                </div>
              </div>
              <div className="priority-item high">
                <span className="priority-badge">P0</span>
                <div>
                  <strong>Resume Editor Core</strong>
                  <p>Build the main editing interface with form inputs</p>
                </div>
              </div>
              <div className="priority-item medium">
                <span className="priority-badge">P1</span>
                <div>
                  <strong>AI Integration</strong>
                  <p>Connect OpenAI API for content optimization</p>
                </div>
              </div>
              <div className="priority-item medium">
                <span className="priority-badge">P1</span>
                <div>
                  <strong>PDF Generation</strong>
                  <p>Implement PDF export functionality</p>
                </div>
              </div>
            </div>
          </section>

          <div className="artifact-prompt">
            <strong>Your Task:</strong> Document your build process. What features are you 
            implementing? What's your development timeline? Include code snippets and progress updates.
          </div>
        </div>
      </div>
    </PremiumLayout>
  );
};

export default BuildPage;
