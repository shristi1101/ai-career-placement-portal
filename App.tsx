import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import EligibilityChecker from './components/EligibilityChecker';
import JobPortal from './components/JobPortal';
import ResumeBuilder from './components/ResumeBuilder';
import AptitudeTest from './components/AptitudeTest';
import SkillRoadmap from './components/SkillRoadmap';
import Login from './components/Login';
import Signup from './components/Signup';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <Router>
      <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300">
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/eligibility" element={<EligibilityChecker />} />
            <Route path="/jobs" element={<JobPortal />} />
            <Route path="/resume" element={<ResumeBuilder />} />
            <Route path="/test" element={<AptitudeTest />} />
            <Route path="/roadmap" element={<SkillRoadmap />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </Router>
  );
}
