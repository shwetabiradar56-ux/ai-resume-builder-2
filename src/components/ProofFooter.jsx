import React from 'react';
import { useArtifacts } from '../contexts/ArtifactContext';
import './ProofFooter.css';

const ProofFooter = () => {
  const { STEPS, allStepsComplete, proofData } = useArtifacts();

  return (
    <div className="proof-footer">
      <div className="proof-header">
        <h3 className="proof-title">Final Submission</h3>
        <p className="proof-subtitle">
          {allStepsComplete() ? 'Ready to submit' : 'Complete all steps to submit'}
        </p>
      </div>

      <div className="steps-overview">
        {STEPS.map((step) => (
          <div 
            key={step.id}
            className={`step-status-badge ${allStepsComplete() && `complete`}`}
          >
            <span className="step-number">{step.number}</span>
            <span className="step-name">{step.name}</span>
          </div>
        ))}
      </div>

      <div className="submission-links">
        {proofData.lovableLink && (
          <a href={proofData.lovableLink} target="_blank" rel="noopener noreferrer" className="submission-link">
            🔗 Lovable Project
          </a>
        )}
        {proofData.githubLink && (
          <a href={proofData.githubLink} target="_blank" rel="noopener noreferrer" className="submission-link">
            📦 GitHub Repository
          </a>
        )}
        {proofData.deployLink && (
          <a href={proofData.deployLink} target="_blank" rel="noopener noreferrer" className="submission-link">
            🚀 Deployed App
          </a>
        )}
      </div>
    </div>
  );
};

export default ProofFooter;
