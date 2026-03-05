import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Preview from './pages/Preview';
import Proof from './pages/Proof';
import TopNav from './components/TopNav';
import './App.css';

const ResumeContext = React.createContext();

const defaultResumeData = {
  personalInfo: {
    name: '',
    email: '',
    phone: '',
    location: ''
  },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skills: [],
  links: {
    github: '',
    linkedin: ''
  }
};

function App() {
  const [resumeData, setResumeData] = useState(() => {
    // Load from localStorage on initial render
    const saved = localStorage.getItem('resumeBuilderData');
    return saved ? JSON.parse(saved) : defaultResumeData;
  });

  // Auto-save to localStorage whenever resumeData changes
  useEffect(() => {
    localStorage.setItem('resumeBuilderData', JSON.stringify(resumeData));
  }, [resumeData]);

  return (
    <Router>
      <ResumeContext.Provider value={{ resumeData, setResumeData }}>
        <div className="app">
          <TopNav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/builder" element={<Builder />} />
            <Route path="/preview" element={<Preview />} />
            <Route path="/proof" element={<Proof />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </ResumeContext.Provider>
    </Router>
  );
}

export { ResumeContext };
export default App;
