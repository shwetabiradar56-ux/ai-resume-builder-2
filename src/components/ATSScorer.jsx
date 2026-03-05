import React, { useState, useEffect } from 'react';
import './ATSScorer.css';

const ATSScorer = ({ resumeData }) => {
  const [score, setScore] = useState(0);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    calculateScore();
  }, [resumeData]);

  const calculateScore = () => {
    let totalScore = 0;
    const suggestionsList = [];

    // +15 if summary length is 40–120 words
    const wordCount = resumeData.summary.trim().split(/\s+/).filter(w => w).length;
    if (wordCount >= 40 && wordCount <= 120) {
      totalScore += 15;
    } else if (wordCount > 0 && (wordCount < 40 || wordCount > 120)) {
      suggestionsList.push('Write a stronger summary (40–120 words).');
    }

    // +10 if at least 2 projects
    if (resumeData.projects.length >= 2) {
      totalScore += 10;
    } else if (resumeData.projects.length < 2) {
      suggestionsList.push('Add at least 2 projects.');
    }

    // +10 if at least 1 experience entry
    if (resumeData.experience.length >= 1) {
      totalScore += 10;
    }

    // +10 if skills list has ≥ 8 items
    if (resumeData.skills.length >= 8) {
      totalScore += 10;
    } else if (resumeData.skills.length > 0) {
      suggestionsList.push('Add more skills (target 8+).');
    }

    // +10 if GitHub or LinkedIn link exists
    if (resumeData.links.github || resumeData.links.linkedin) {
      totalScore += 10;
    }

    // +15 if any experience/project bullet contains a number (%, X, k, etc.)
    const hasNumbers = checkForNumbers(resumeData.experience, resumeData.projects);
    if (hasNumbers) {
      totalScore += 15;
    } else {
      suggestionsList.push('Add measurable impact (numbers) in bullets.');
    }

    // +10 if education section has complete fields
    const hasCompleteEducation = resumeData.education.some(edu => 
      edu.school && edu.degree && edu.field && edu.graduationDate
    );
    if (hasCompleteEducation) {
      totalScore += 10;
    }

    // Cap at 100
    const finalScore = Math.min(100, totalScore);
    setScore(finalScore);

    // Limit to max 3 suggestions
    setSuggestions(suggestionsList.slice(0, 3));
  };

  const checkForNumbers = (experience, projects) => {
    const numberPattern = /[\d]+%|[\d]+X|[\d]+k|\$[\d,]+|\b\d+\b/i;
    
    // Check experience descriptions
    for (const exp of experience) {
      if (exp.description && numberPattern.test(exp.description)) {
        return true;
      }
    }
    
    // Check project descriptions
    for (const proj of projects) {
      if (proj.description && numberPattern.test(proj.description)) {
        return true;
      }
    }
    
    return false;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#059669'; // Green
    if (score >= 60) return '#d97706'; // Amber
    if (score >= 40) return '#ea580c'; // Orange
    return '#dc2626'; // Red
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Improvement';
  };

  return (
    <div className="ats-scorer">
      <h3 className="ats-title">ATS Readiness Score</h3>
      
      <div className="score-meter">
        <div 
          className="score-circle"
          style={{ borderColor: getScoreColor(score) }}
        >
          <span 
            className="score-value"
            style={{ color: getScoreColor(score) }}
          >
            {score}
          </span>
        </div>
        <div className="score-label">{getScoreLabel(score)}</div>
      </div>

      {suggestions.length > 0 && (
        <div className="suggestions">
          <h4 className="suggestions-title">Suggestions:</h4>
          <ul className="suggestions-list">
            {suggestions.map((suggestion, index) => (
              <li key={index} className="suggestion-item">
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ATSScorer;
