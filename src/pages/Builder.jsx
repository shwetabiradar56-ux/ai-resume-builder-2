import React, { useContext } from 'react';
import { ResumeContext } from '../App';
import LivePreview from '../components/LivePreview';
import ATSScorer from '../components/ATSScorer';
import './Builder.css';

const Builder = () => {
  const { resumeData, setResumeData } = useContext(ResumeContext);

  const loadSampleData = () => {
    const sampleData = {
      personalInfo: {
        name: 'John Doe',
        email: 'john.doe@email.com',
        phone: '(555) 123-4567',
        location: 'San Francisco, CA'
      },
      summary: 'Experienced software engineer with 5+ years of expertise in building scalable web applications. Passionate about clean code and user-centric design.',
      education: [
        {
          id: 1,
          school: 'University of California, Berkeley',
          degree: 'Bachelor of Science',
          field: 'Computer Science',
          graduationDate: 'May 2018',
          gpa: '3.8'
        }
      ],
      experience: [
        {
          id: 1,
          company: 'Tech Company Inc.',
          position: 'Senior Software Engineer',
          startDate: 'Jan 2021',
          endDate: 'Present',
          current: true,
          description: 'Led development of microservices architecture serving 1M+ users. Mentored junior developers and implemented best practices.'
        },
        {
          id: 2,
          company: 'StartupXYZ',
          position: 'Software Engineer',
          startDate: 'Jun 2018',
          endDate: 'Dec 2020',
          current: false,
          description: 'Built responsive web applications using React and Node.js. Collaborated with cross-functional teams to deliver features on time.'
        }
      ],
      projects: [
        {
          id: 1,
          name: 'E-commerce Platform',
          description: 'Full-stack e-commerce solution with payment integration',
          technologies: 'React, Node.js, MongoDB'
        }
      ],
      skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'PostgreSQL'],
      links: {
        github: 'github.com/johndoe',
        linkedin: 'linkedin.com/in/johndoe'
      }
    };
    setResumeData(sampleData);
  };

  const handlePersonalInfoChange = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const handleSummaryChange = (value) => {
    setResumeData(prev => ({ ...prev, summary: value }));
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, {
        id: Date.now(),
        school: '',
        degree: '',
        field: '',
        graduationDate: '',
        gpa: ''
      }]
    }));
  };

  const updateEducation = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const removeEducation = (id) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, {
        id: Date.now(),
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
      }]
    }));
  };

  const updateExperience = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => 
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const removeExperience = (id) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const addProject = () => {
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, {
        id: Date.now(),
        name: '',
        description: '',
        technologies: ''
      }]
    }));
  };

  const updateProject = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(proj => 
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    }));
  };

  const removeProject = (id) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(proj => proj.id !== id)
    }));
  };

  const handleSkillsChange = (value) => {
    const skillsArray = value.split(',').map(s => s.trim()).filter(s => s);
    setResumeData(prev => ({ ...prev, skills: skillsArray }));
  };

  const handleLinksChange = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      links: {
        ...prev.links,
        [field]: value
      }
    }));
  };

  return (
    <div className="builder">
      <div className="builder-container">
        <div className="builder-header">
          <h1>Build Your Resume</h1>
          <button onClick={loadSampleData} className="btn-sample">
            Load Sample Data
          </button>
        </div>

        <div className="builder-content">
          <div className="builder-form">
            {/* Personal Info */}
            <section className="form-section">
              <h2>Personal Information</h2>
              <div className="form-grid">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={resumeData.personalInfo.name}
                  onChange={(e) => handlePersonalInfoChange('name', e.target.value)}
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
              </div>
            </section>

            {/* Summary */}
            <section className="form-section">
              <h2>Professional Summary</h2>
              <textarea
                placeholder="Write a brief summary about yourself..."
                value={resumeData.summary}
                onChange={(e) => handleSummaryChange(e.target.value)}
                className="form-textarea"
                rows="4"
              />
            </section>

            {/* Education */}
            <section className="form-section">
              <div className="section-header">
                <h2>Education</h2>
                <button onClick={addEducation} className="btn-add">+ Add</button>
              </div>
              {resumeData.education.map((edu) => (
                <div key={edu.id} className="form-card">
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
                  <div className="form-row">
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
            </section>

            {/* Experience */}
            <section className="form-section">
              <div className="section-header">
                <h2>Work Experience</h2>
                <button onClick={addExperience} className="btn-add">+ Add</button>
              </div>
              {resumeData.experience.map((exp) => (
                <div key={exp.id} className="form-card">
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
                  <div className="form-row">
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
            </section>

            {/* Projects */}
            <section className="form-section">
              <div className="section-header">
                <h2>Projects</h2>
                <button onClick={addProject} className="btn-add">+ Add</button>
              </div>
              {resumeData.projects.map((proj) => (
                <div key={proj.id} className="form-card">
                  <input
                    type="text"
                    placeholder="Project Name"
                    value={proj.name}
                    onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                    className="form-input"
                  />
                  <textarea
                    placeholder="Project Description"
                    value={proj.description}
                    onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                    className="form-textarea"
                    rows="2"
                  />
                  <input
                    type="text"
                    placeholder="Technologies (comma-separated)"
                    value={proj.technologies}
                    onChange={(e) => updateProject(proj.id, 'technologies', e.target.value)}
                    className="form-input"
                  />
                  <button onClick={() => removeProject(proj.id)} className="btn-remove">Remove</button>
                </div>
              ))}
            </section>

            {/* Skills */}
            <section className="form-section">
              <h2>Skills</h2>
              <input
                type="text"
                placeholder="Enter skills separated by commas (e.g., JavaScript, Python, React)"
                value={resumeData.skills.join(', ')}
                onChange={(e) => handleSkillsChange(e.target.value)}
                className="form-input full-width"
              />
            </section>

            {/* Links */}
            <section className="form-section">
              <h2>Links</h2>
              <div className="form-grid">
                <input
                  type="text"
                  placeholder="GitHub URL"
                  value={resumeData.links.github}
                  onChange={(e) => handleLinksChange('github', e.target.value)}
                  className="form-input"
                />
                <input
                  type="text"
                  placeholder="LinkedIn URL"
                  value={resumeData.links.linkedin}
                  onChange={(e) => handleLinksChange('linkedin', e.target.value)}
                  className="form-input"
                />
              </div>
            </section>
          </div>

          {/* Right column - Live Preview Panel */}
          <div className="builder-preview">
            <LivePreview resumeData={resumeData} />
            <ATSScorer resumeData={resumeData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;
