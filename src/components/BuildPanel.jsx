import React from 'react';
import './BuildPanel.css';

const BuildPanel = ({ 
  stepNumber, 
  onArtifactUpload, 
  onNext, 
  canProceed,
  currentArtifact 
}) => {
  const [textareaValue, setTextareaValue] = React.useState('');
  const [screenshot, setScreenshot] = React.useState(null);
  const [status, setStatus] = React.useState(null); // null, 'success', 'error'

  const handleCopy = () => {
    navigator.clipboard.write(textareaValue);
  };

  const handleBuildInLovable = () => {
    // Open Lovable in new tab
    window.open('https://lovable.dev', '_blank');
  };

  const handleItWorked = () => {
    setStatus('success');
    if (textareaValue.trim()) {
      onArtifactUpload({
        prompt: textareaValue,
        screenshot: screenshot,
        timestamp: new Date().toISOString()
      });
    }
  };

  const handleError = () => {
    setStatus('error');
  };

  const handleAddScreenshot = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshot(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="build-panel">
      <div className="build-panel-header">
        <h3 className="build-panel-title">Build Instructions</h3>
      </div>

      <div className="build-panel-content">
        <div className="form-group">
          <label className="form-label">Copy This Into Lovable</label>
          <textarea
            className="form-textarea"
            placeholder="Paste your AI prompt here..."
            value={textareaValue}
            onChange={(e) => setTextareaValue(e.target.value)}
            rows={6}
          />
          <button 
            className="btn-copy" 
            onClick={handleCopy}
            disabled={!textareaValue.trim()}
          >
            📋 Copy
          </button>
        </div>

        <div className="build-actions">
          <button 
            className="btn-primary btn-build-lovable"
            onClick={handleBuildInLovable}
          >
            🚀 Build in Lovable
          </button>
        </div>

        {currentArtifact && (
          <div className="artifact-info">
            <p className="artifact-timestamp">
              Uploaded: {new Date(currentArtifact.timestamp).toLocaleString()}
            </p>
          </div>
        )}

        <div className="feedback-section">
          <p className="feedback-label">Did it work?</p>
          <div className="feedback-buttons">
            <button 
              className="btn-success"
              onClick={handleItWorked}
              disabled={!textareaValue.trim() || status === 'success'}
            >
              ✓ It Worked
            </button>
            <button 
              className="btn-error"
              onClick={handleError}
            >
              ✗ Error
            </button>
          </div>
          
          <div className="screenshot-upload">
            <label className="upload-label">
              <input
                type="file"
                accept="image/*"
                onChange={handleAddScreenshot}
                className="upload-input"
              />
              <span className="upload-text">
                {screenshot ? '✓ Screenshot Added' : '📷 Add Screenshot (Optional)'}
              </span>
            </label>
          </div>
        </div>

        <div className="panel-footer">
          <button
            className="btn-next"
            onClick={onNext}
            disabled={!canProceed}
          >
            Next Step →
          </button>
          {!canProceed && (
            <p className="next-disabled-hint">
              Complete artifact upload to proceed
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BuildPanel;
