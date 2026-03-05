import React from 'react';
import PremiumLayout from '../components/PremiumLayout';
import './StepPage.css';

const ProblemPage = () => {
  return (
    <PremiumLayout 
      title="Problem Statement" 
      description="Define the core problem you're solving with AI Resume Builder"
    >
      <div className="step-page">
        <div className="step-content">
          <section className="content-section">
            <h3>What problem does this solve?</h3>
            <p>
              Job seekers struggle to create professional, ATS-friendly resumes that stand out. 
              Traditional resume builders are generic and don't leverage AI to optimize content 
              for specific roles.
            </p>
          </section>

          <section className="content-section">
            <h3>Target Users</h3>
            <ul className="feature-list">
              <li>Fresh graduates entering the job market</li>
              <li>Professionals switching careers</li>
              <li>Anyone wanting to optimize their resume for ATS systems</li>
            </ul>
          </section>

          <section className="content-section">
            <h3>Key Pain Points</h3>
            <div className="pain-points-grid">
              <div className="pain-point-card">
                <h4>Time-Consuming</h4>
                <p>Manual resume creation takes hours of work</p>
              </div>
              <div className="pain-point-card">
                <h4>Generic Templates</h4>
                <p>One-size-fits-all approach doesn't highlight unique strengths</p>
              </div>
              <div className="pain-point-card">
                <h4>ATS Rejection</h4>
                <p>90% of resumes rejected by Applicant Tracking Systems</p>
              </div>
            </div>
          </section>

          <div className="artifact-prompt">
            <strong>Your Task:</strong> Document the problem statement in detail. What specific 
            challenges do job seekers face? How big is this problem? Include user personas if possible.
          </div>
        </div>
      </div>
    </PremiumLayout>
  );
};

export default ProblemPage;
