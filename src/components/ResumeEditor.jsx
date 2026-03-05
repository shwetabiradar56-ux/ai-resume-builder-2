import React, { useState } from 'react';
import './ResumeEditor.css';

const ResumeEditor = ({ onResumeChange }) => {
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: ''
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    projects: []
  });

  const handlePersonalInfoChange = (field, value) => {
    const updated = {
      ...resumeData,
      personalInfo: {
        ...resumeData.personalInfo,
        [field]: value
      }
    };
    setResumeData(updated);
    onResumeChange(updated);
  };

  const handleSummaryChange = (value) => {
    const updated = { ...resumeData, summary: value };
    setResumeData(updated);
    onResumeChange(updated);
  };

  const addExperience = () => {
    const updated = {
      ...resumeData,
      experience: [...resumeData.experience, {
        id: Date.now(),
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
      }]
    };
    setResumeData(updated);
    onResumeChange(updated);
  };

  const updateExperience = (id, field, value) => {
    const updated = {
      ...resumeData,
      experience: resumeData.experience.map(exp => 
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    };
    setResumeData(updated);
    onResumeChange(updated);
  };

  const removeExperience = (id) => {
    const updated = {
      ...resumeData,
      experience: resumeData.experience.filter(exp => exp.id !== id)
    };
    setResumeData(updated);
    onResumeChange(updated);
  };

  const addEducation = () => {
    const updated = {
      ...resumeData,
      education: [...resumeData.education, {
        id: Date.now(),
        school: '',
        degree: '',
        field: '',
        graduationDate: '',
        gpa: ''
      }]
    };
    setResumeData(updated);
    onResumeChange(updated);
  };

  const updateEducation = (id, field, value) => {
    const updated = {
      ...resumeData,
      education: resumeData.education.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    };
    setResumeData(updated);
    onResumeChange(updated);
  };

  const removeEducation = (id) => {
    const updated = {
      ...resumeData,
      education: resumeData.education.filter(edu => edu.id !== id)
    };
    setResumeData(updated);
    onResumeChange(updated);
  };

  const addSkill = () => {
    const updated = {
      ...resumeData,
      skills: [...resumeData.skills, { id: Date.now(), name: '', level: 'Intermediate' }]
    };
    setResumeData(updated);
    onResumeChange(updated);
  };

  const updateSkill = (id, field, value) => {
    const updated = {
      ...resumeData,
      skills: resumeData.skills.map(skill => 
        skill.id === id ? { ...skill, [field]: value } : skill
      )
    };
    setResumeData(updated);
    onResumeChange(updated);
  };

  const removeSkill = (id) => {
    const updated = {
      ...resumeData,
      skills: resumeData.skills.filter(skill => skill.id !== id)
    };
    setResumeData(updated);
    onResumeChange(updated);
  };

  return (
    <div className="resume-editor">
      <div className="editor-section">
        <h3>Personal Information</h3>
        <div className="form-grid">
          <input
            type="text"
            placeholder="Full Name"
            value={resumeData.personalInfo.fullName}
            onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
            className="form-input"
          />
          <input
            type="email"
            placeholder="Email"
            value={resumeData.personalInfo.email}
            onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
            className="form-input"
          />
          <input
            type="tel"
            placeholder="Phone"
            value={resumeData.personalInfo.phone}
            onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
            className="form-input"
          />
          <input
            type="text"
            placeholder="Location"
            value={resumeData.personalInfo.location}
            onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
            className="form-input"
          />
          <input
            type="text"
            placeholder="LinkedIn"
            value={resumeData.personalInfo.linkedin}
            onChange={(e) => handlePersonalInfoChange('linkedin', e.target.value)}
            className="form-input"
          />
          <input
            type="text"
            placeholder="Website"
            value={resumeData.personalInfo.website}
            onChange={(e) => handlePersonalInfoChange('website', e.target.value)}
            className="form-input"
          />
        </div>
      </div>

      <div className="editor-section">
        <h3>Professional Summary</h3>
        <textarea
          placeholder="Write a brief summary about yourself..."
          value={resumeData.summary}
          onChange={(e) => handleSummaryChange(e.target.value)}
          className="form-textarea"
          rows="4"
        />
      </div>

      <div className="editor-section">
        <div className="section-header">
          <h3>Work Experience</h3>
          <button onClick={addExperience} className="btn-add">+ Add</button>
        </div>
        {resumeData.experience.map((exp) => (
          <div key={exp.id} className="experience-item">
            <input
              type="text"
              placeholder="Company"
              value={exp.company}
              onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
              className="form-input"
            />
            <input
              type="text"
              placeholder="Position"
              value={exp.position}
              onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
              className="form-input"
            />
            <div className="date-row">
              <input
                type="text"
                placeholder="Start Date"
                value={exp.startDate}
                onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                className="form-input small"
              />
              <input
                type="text"
                placeholder="End Date"
                value={exp.endDate}
                onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                className="form-input small"
                disabled={exp.current}
              />
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                />
                Current
              </label>
            </div>
            <textarea
              placeholder="Describe your responsibilities and achievements..."
              value={exp.description}
              onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
              className="form-textarea"
              rows="3"
            />
            <button onClick={() => removeExperience(exp.id)} className="btn-remove">Remove</button>
          </div>
        ))}
      </div>

      <div className="editor-section">
        <div className="section-header">
          <h3>Education</h3>
          <button onClick={addEducation} className="btn-add">+ Add</button>
        </div>
        {resumeData.education.map((edu) => (
          <div key={edu.id} className="education-item">
            <input
              type="text"
              placeholder="School/University"
              value={edu.school}
              onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
              className="form-input"
            />
            <input
              type="text"
              placeholder="Degree"
              value={edu.degree}
              onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
              className="form-input"
            />
            <input
              type="text"
              placeholder="Field of Study"
              value={edu.field}
              onChange={(e) => updateEducation(edu.id, 'field', e.target.value)}
              className="form-input"
            />
            <div className="date-row">
              <input
                type="text"
                placeholder="Graduation Date"
                value={edu.graduationDate}
                onChange={(e) => updateEducation(edu.id, 'graduationDate', e.target.value)}
                className="form-input small"
              />
              <input
                type="text"
                placeholder="GPA"
                value={edu.gpa}
                onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                className="form-input small"
              />
            </div>
            <button onClick={() => removeEducation(edu.id)} className="btn-remove">Remove</button>
          </div>
        ))}
      </div>

      <div className="editor-section">
        <div className="section-header">
          <h3>Skills</h3>
          <button onClick={addSkill} className="btn-add">+ Add</button>
        </div>
        {resumeData.skills.map((skill) => (
          <div key={skill.id} className="skill-item">
            <input
              type="text"
              placeholder="Skill name"
              value={skill.name}
              onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
              className="form-input"
            />
            <select
              value={skill.level}
              onChange={(e) => updateSkill(skill.id, 'level', e.target.value)}
              className="form-select"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
            <button onClick={() => removeSkill(skill.id)} className="btn-remove">Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResumeEditor;
