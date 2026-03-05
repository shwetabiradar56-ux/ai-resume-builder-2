import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const ArtifactContext = createContext();

export const useArtifacts = () => {
  const context = useContext(ArtifactContext);
  if (!context) {
    throw new Error('useArtifacts must be used within ArtifactProvider');
  }
  return context;
};

const STEPS = [
  { id: '01-problem', number: 1, name: 'Problem' },
  { id: '02-market', number: 2, name: 'Market' },
  { id: '03-architecture', number: 3, name: 'Architecture' },
  { id: '04-hld', number: 4, name: 'HLD' },
  { id: '05-lld', number: 5, name: 'LLD' },
  { id: '06-build', number: 6, name: 'Build' },
  { id: '07-test', number: 7, name: 'Test' },
  { id: '08-ship', number: 8, name: 'Ship' },
];

export const ArtifactProvider = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // State for artifacts and proof data
  const [artifacts, setArtifacts] = useState(() => {
    const saved = localStorage.getItem('rb_artifacts');
    return saved ? JSON.parse(saved) : {};
  });

  const [proofData, setProofData] = useState(() => {
    const saved = localStorage.getItem('rb_proof_data');
    return saved ? JSON.parse(saved) : {
      lovableLink: '',
      githubLink: '',
      deployLink: ''
    };
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('rb_artifacts', JSON.stringify(artifacts));
  }, [artifacts]);

  useEffect(() => {
    localStorage.setItem('rb_proof_data', JSON.stringify(proofData));
  }, [proofData]);

  // Get current step from route
  const getCurrentStep = () => {
    const path = location.pathname;
    const match = path.match(/\/rb\/(\d{2}-\w+)/);
    if (match) {
      return STEPS.find(s => s.id === match[1]);
    }
    return null;
  };

  const currentStep = getCurrentStep();
  const currentStepIndex = currentStep ? STEPS.findIndex(s => s.id === currentStep.id) : -1;

  // Check if artifact exists for a step
  const hasArtifact = (stepId) => {
    return !!artifacts[`rb_step_${STEPS.find(s => s.id === stepId)?.number}_artifact`];
  };

  // Check if all previous steps are completed
  const canAccessStep = (stepNumber) => {
    if (stepNumber === 1) return true;
    for (let i = 1; i < stepNumber; i++) {
      if (!artifacts[`rb_step_${i}_artifact`]) {
        return false;
      }
    }
    return true;
  };

  // Navigate to next step
  const goToNextStep = () => {
    if (currentStepIndex < STEPS.length - 1) {
      const nextStep = STEPS[currentStepIndex + 1];
      navigate(`/rb/${nextStep.id}`);
    }
  };

  // Navigate to specific step
  const goToStep = (stepId) => {
    const step = STEPS.find(s => s.id === stepId);
    if (step && canAccessStep(step.number)) {
      navigate(`/rb/${stepId}`);
    }
  };

  // Save artifact
  const saveArtifact = (stepNumber, artifactData) => {
    setArtifacts(prev => ({
      ...prev,
      [`rb_step_${stepNumber}_artifact`]: artifactData
    }));
  };

  // Get artifact for a step
  const getArtifact = (stepNumber) => {
    return artifacts[`rb_step_${stepNumber}_artifact`] || null;
  };

  // Update proof data
  const updateProofData = (data) => {
    setProofData(prev => ({ ...prev, ...data }));
  };

  // Check if all steps are complete
  const allStepsComplete = () => {
    return STEPS.every(step => artifacts[`rb_step_${step.number}_artifact`]);
  };

  // Get step status
  const getStepStatus = (stepNumber) => {
    if (artifacts[`rb_step_${stepNumber}_artifact`]) {
      return 'complete';
    }
    if (stepNumber === currentStepIndex + 1) {
      return 'current';
    }
    if (canAccessStep(stepNumber)) {
      return 'available';
    }
    return 'locked';
  };

  const value = {
    STEPS,
    currentStep,
    currentStepIndex,
    artifacts,
    proofData,
    hasArtifact,
    canAccessStep,
    goToNextStep,
    goToStep,
    saveArtifact,
    getArtifact,
    updateProofData,
    allStepsComplete,
    getStepStatus
  };

  return (
    <ArtifactContext.Provider value={value}>
      {children}
    </ArtifactContext.Provider>
  );
};
