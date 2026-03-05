import React from 'react';
import './LivePreview.css';

const LivePreview = ({ resumeData }) => {
  const { personalInfo, summary, education, experience, projects, skills, links } = resumeData;

  // Check if there's any data to display
  const hasData = 
    personalInfo.name || 
    personalInfo.email || 
    personalInfo.phone || 
    personalInfo.location ||
    summary ||
    education.length > 0 ||
    experience.length > 0 ||
    projects.length > 0 ||
    skills.length > 0 ||
    links.github ||
    links.linkedin;

  if (!hasData) {
    return (
      <div className="live-preview-empty">
        <p>Start filling out your resume to see live preview</p>
      </div>
    );
  }

  return (
    <div className="live-preview">
      <h3 className="preview-title">Live Preview</h3>
      
      <div className="preview-content">
        {/* Header */}
        {personalInfo.name && (
          <header className="preview-header">
            <h1 className="preview-name">{personalInfo.name}</h1>
            <div className="preview-contact-info">
              {personalInfo.email && <span>{personalInfo.email}</span>}
              {personalInfo.phone && <span>{personalInfo.phone}</span>}
              {personalInfo.location && <span>{personalInfo.location}</span>}
              {links.github && <span>{links.github}</span>}
              {links.linkedin && <span>{links.linkedin}</span>}
            </div>
          </header>
        )}

        {/* Summary */}
        {summary && (
          <section className="preview-section">
            <h2 className="section-title">Summary</h2>
            <p className="section-content">{summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="preview-section">
            <h2 className="section-title">Experience</h2>
            {experience.map((exp) => (
              <div key={exp.id} className="preview-item">
                <div className="item-header">
                  <h3 className="item-title">{exp.position}</h3>
                  <span className="item-company">{exp.company}</span>
                </div>
                <div className="item-dates">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </div>
                {exp.description && (
                  <p className="item-description">{exp.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="preview-section">
            <h2 className="section-title">Projects</h2>
            {projects.map((proj) => (
              <div key={proj.id} className="preview-item">
                <h3 className="item-title">{proj.name}</h3>
                {proj.description && (
                  <p className="item-description">{proj.description}</p>
                )}
                {proj.technologies && (
                  <p className="item-tech">Technologies: {proj.technologies}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="preview-section">
            <h2 className="section-title">Education</h2>
            {education.map((edu) => (
              <div key={edu.id} className="preview-item">
                <div className="item-header">
                  <h3 className="item-title">{edu.degree}</h3>
                  <span className="item-school">{edu.school}</span>
                </div>
                <div className="item-details">
                  {edu.field} | {edu.graduationDate}
                  {edu.gpa && ` | GPA: ${edu.gpa}`}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="preview-section">
            <h2 className="section-title">Skills</h2>
            <div className="skills-list">
              {skills.map((skill, index) => (
                <span key={index} className="skill-tag">{skill}</span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default LivePreview;
