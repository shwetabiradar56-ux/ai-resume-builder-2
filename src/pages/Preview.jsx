import React, { useContext } from 'react';
import { ResumeContext } from '../App';
import './Preview.css';

const Preview = () => {
  const { resumeData } = useContext(ResumeContext);

  return (
    <div className="preview-page">
      <div className="preview-container">
        <div className="resume-document">
          {/* Header */}
          {resumeData.personalInfo.name && (
            <header className="resume-header">
              <h1 className="resume-name">{resumeData.personalInfo.name}</h1>
              <div className="resume-contact">
                {resumeData.personalInfo.email && (
                  <span>{resumeData.personalInfo.email}</span>
                )}
                {resumeData.personalInfo.phone && (
                  <span>{resumeData.personalInfo.phone}</span>
                )}
                {resumeData.personalInfo.location && (
                  <span>{resumeData.personalInfo.location}</span>
                )}
                {resumeData.links.github && (
                  <span>{resumeData.links.github}</span>
                )}
                {resumeData.links.linkedin && (
                  <span>{resumeData.links.linkedin}</span>
                )}
              </div>
            </header>
          )}

          {/* Summary */}
          {resumeData.summary && (
            <section className="resume-section">
              <h2 className="resume-section-title">Summary</h2>
              <p className="resume-content">{resumeData.summary}</p>
            </section>
          )}

          {/* Experience */}
          {resumeData.experience.length > 0 && (
            <section className="resume-section">
              <h2 className="resume-section-title">Experience</h2>
              {resumeData.experience.map((exp) => (
                <div key={exp.id} className="resume-item">
                  <div className="resume-item-header">
                    <h3 className="resume-item-title">{exp.position}</h3>
                    <span className="resume-item-company">{exp.company}</span>
                  </div>
                  <div className="resume-item-dates">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </div>
                  {exp.description && (
                    <p className="resume-item-description">{exp.description}</p>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Education */}
          {resumeData.education.length > 0 && (
            <section className="resume-section">
              <h2 className="resume-section-title">Education</h2>
              {resumeData.education.map((edu) => (
                <div key={edu.id} className="resume-item">
                  <div className="resume-item-header">
                    <h3 className="resume-item-title">{edu.degree}</h3>
                    <span className="resume-item-school">{edu.school}</span>
                  </div>
                  <div className="resume-item-details">
                    {edu.field} | {edu.graduationDate}
                    {edu.gpa && ` | GPA: ${edu.gpa}`}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Projects */}
          {resumeData.projects.length > 0 && (
            <section className="resume-section">
              <h2 className="resume-section-title">Projects</h2>
              {resumeData.projects.map((proj) => (
                <div key={proj.id} className="resume-item">
                  <h3 className="resume-item-title">{proj.name}</h3>
                  {proj.description && (
                    <p className="resume-item-description">{proj.description}</p>
                  )}
                  {proj.technologies && (
                    <p className="resume-item-tech">Technologies: {proj.technologies}</p>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Skills */}
          {resumeData.skills.length > 0 && (
            <section className="resume-section">
              <h2 className="resume-section-title">Skills</h2>
              <div className="resume-skills">
                {resumeData.skills.map((skill, index) => (
                  <span key={index} className="resume-skill">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {!resumeData.personalInfo.name && !resumeData.summary && 
           resumeData.experience.length === 0 && resumeData.education.length === 0 && (
            <div className="resume-empty">
              <p>No resume data yet.</p>
              <p>Navigate to /builder to add your information.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Preview;
