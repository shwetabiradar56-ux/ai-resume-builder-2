import React from 'react';
import TopBar from './TopBar';
import ContextHeader from './ContextHeader';
import BuildPanel from './BuildPanel';
import ProofFooter from './ProofFooter';
import { useArtifacts } from '../contexts/ArtifactContext';
import './PremiumLayout.css';

const PremiumLayout = ({ children, title, description }) => {
  const { 
    currentStepIndex, 
    STEPS, 
    saveArtifact, 
    goToNextStep, 
    canAccessStep,
    hasArtifact,
    getArtifact 
  } = useArtifacts();

  const currentStepNumber = currentStepIndex + 1;
  const hasNextStep = currentStepIndex < STEPS.length - 1;
  const artifact = getArtifact(currentStepNumber);
  const canProceed = !!artifact;

  const handleArtifactUpload = (artifactData) => {
    saveArtifact(currentStepNumber, artifactData);
  };

  return (
    <div className="premium-layout">
      <TopBar />
      <div className="layout-content">
        <ContextHeader title={title} description={description} />
        <div className="main-content-area">
          <div className="main-workspace">
            {children}
          </div>
          <div className="secondary-panel">
            <BuildPanel
              stepNumber={currentStepNumber}
              onArtifactUpload={handleArtifactUpload}
              onNext={goToNextStep}
              canProceed={canProceed && hasNextStep}
              currentArtifact={artifact}
            />
          </div>
        </div>
      </div>
      <ProofFooter />
    </div>
  );
};

export default PremiumLayout;
