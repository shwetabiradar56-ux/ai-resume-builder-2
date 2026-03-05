import React from 'react';
import { useArtifacts } from '../contexts/ArtifactContext';
import './ContextHeader.css';

const ContextHeader = ({ title, description }) => {
  const { currentStep } = useArtifacts();

  return (
    <div className="context-header">
      <div className="context-breadcrumb">
        <span className="breadcrumb-project">Project 3</span>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-step">{currentStep?.id}</span>
      </div>
      <h2 className="context-title">{title}</h2>
      {description && <p className="context-description">{description}</p>}
    </div>
  );
};

export default ContextHeader;
