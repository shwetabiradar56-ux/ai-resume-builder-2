import React from 'react';
import './ResumePreview.css';

const ResumePreview = ({ resumeData, template = 'minimal' }) => {
  if (!resumeData) return null;

  const { personalInfo, summary, experience, education, skills } = resumeData;

  return (
    <div className={`resume-preview template-${template}`}>
      <div className="preview-content">
        {/* Header */}
        <header className="preview-header">
          <h1 className="preview-name">{personalInfo.fullName || 'Your Name'}</h1>
          <div className="preview-contact">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
            {personalInfo.website && <span>{personalInfo.website}</span>}
          </div>
        </header>

        {/* Summary */}
        {summary && (
          <section className="preview-section">
            <h2 className="section-title">Professional Summary</h2>
            <p className="section-content">{summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="preview-section">
            <h2 className="section-title">Work Experience</h2>
            {experience.map((exp) => (
              <div key={exp.id} className="preview-item">
                <div className="item-header">
                  <h3 className="item-position">{exp.position}</h3>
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

        {/* Education */}
        {education.length > 0 && (
          <section className="preview-section">
            <h2 className="section-title">Education</h2>
            {education.map((edu) => (
              <div key={edu.id} className="preview-item">
                <div className="item-header">
                  <h3 className="item-degree">{edu.degree}</h3>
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
            <div className="skills-container">
              {skills.map((skill) => (
                <div key={skill.id} className="skill-tag">
                  {skill.name}
                  <span className="skill-level">({skill.level})</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ResumePreview;
