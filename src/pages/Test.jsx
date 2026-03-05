import React from 'react';
import PremiumLayout from '../components/PremiumLayout';
import './StepPage.css';

const TestPage = () => {
  return (
    <PremiumLayout 
      title="Testing Phase" 
      description="Test the AI Resume Builder thoroughly"
    >
      <div className="step-page">
        <div className="step-content">
          <section className="content-section">
            <h3>Testing Strategy</h3>
            <div className="testing-quadrants">
              <div className="test-quadrant">
                <h4>Unit Tests</h4>
                <p>Test individual components and functions</p>
                <ul>
                  <li>Component rendering tests</li>
                  <li>Utility function tests</li>
                  <li>API call mocking</li>
                </ul>
              </div>
              <div className="test-quadrant">
                <h4>Integration Tests</h4>
                <p>Test component interactions</p>
                <ul>
                  <li>User flow testing</li>
                  <li>API integration testing</li>
                  <li>Database operations</li>
                </ul>
              </div>
              <div className="test-quadrant">
                <h4>E2E Tests</h4>
                <p>Complete user journey testing</p>
                <ul>
                  <li>Full registration flow</li>
                  <li>Resume creation workflow</li>
                  <li>Export functionality</li>
                </ul>
              </div>
              <div className="test-quadrant">
                <h4>Manual Testing</h4>
                <p>Human verification</p>
                <ul>
                  <li>UI/UX review</li>
                  <li>Cross-browser testing</li>
                  <li>Mobile responsiveness</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="content-section">
            <h3>Test Cases</h3>
            <div className="test-cases">
              <div className="test-case">
                <strong>TC-001:</strong> User Registration
                <p>Verify users can create accounts with valid email/password</p>
              </div>
              <div className="test-case">
                <strong>TC-002:</strong> Resume Creation
                <p>Verify users can create new resume from template</p>
              </div>
              <div className="test-case">
                <strong>TC-003:</strong> AI Optimization
                <p>Verify AI suggestions are generated correctly</p>
              </div>
              <div className="test-case">
                <strong>TC-004:</strong> PDF Export
                <p>Verify resumes export to PDF with correct formatting</p>
              </div>
            </div>
          </section>

          <section className="content-section">
            <h3>Bug Tracking</h3>
            <p>Document any bugs found during testing with steps to reproduce, expected vs actual behavior, and severity level.</p>
          </section>

          <div className="artifact-prompt">
            <strong>Your Task:</strong> Create comprehensive test documentation including test cases, 
            test results, bug reports, and quality assurance checklist.
          </div>
        </div>
      </div>
    </PremiumLayout>
  );
};

export default TestPage;
