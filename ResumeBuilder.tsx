import { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  Award,
  Code,
  Download,
  Eye,
  Plus,
  Trash2,
} from 'lucide-react';

interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
  };
  education: Array<{
    degree: string;
    institution: string;
    year: string;
    grade: string;
  }>;
  experience: Array<{
    title: string;
    company: string;
    duration: string;
    description: string;
  }>;
  projects: Array<{
    name: string;
    technologies: string;
    description: string;
  }>;
  skills: string[];
}

export default function ResumeBuilder() {
  const [showPreview, setShowPreview] = useState(false);
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+91 98765 43210',
      location: 'Bangalore, India',
    },
    education: [
      {
        degree: 'B.Tech in Computer Science',
        institution: 'XYZ University',
        year: '2020-2024',
        grade: '8.5 CGPA',
      },
    ],
    experience: [
      {
        title: 'Frontend Developer Intern',
        company: 'Tech Company',
        duration: 'Jun 2023 - Dec 2023',
        description: 'Developed responsive web applications using React and Tailwind CSS',
      },
    ],
    projects: [
      {
        name: 'E-Commerce Platform',
        technologies: 'React, Node.js, MongoDB',
        description: 'Built a full-stack e-commerce platform with payment integration',
      },
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'Git'],
  });

  const [newSkill, setNewSkill] = useState('');

  const updatePersonalInfo = (field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setResumeData((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()],
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (index: number) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  const downloadResume = () => {
    alert('Resume download feature - In a real app, this would generate a PDF!');
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm font-medium mb-4">
            <Award className="w-4 h-4 mr-2" />
            ATS-Friendly Templates
          </div>
          <h1 className="text-4xl font-bold mb-4 text-slate-800 dark:text-white">
            Professional Resume Builder
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            Create a standout resume that gets you interviews
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setShowPreview(false)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
              !showPreview
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600'
            }`}
          >
            Edit Resume
          </button>
          <button
            onClick={() => setShowPreview(true)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center ${
              showPreview
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600'
            }`}
          >
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Editor Section */}
          {!showPreview && (
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Information */}
              <div className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Personal Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={resumeData.personalInfo.name}
                      onChange={(e) => updatePersonalInfo('name', e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={resumeData.personalInfo.email}
                      onChange={(e) => updatePersonalInfo('email', e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={resumeData.personalInfo.phone}
                      onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={resumeData.personalInfo.location}
                      onChange={(e) => updatePersonalInfo('location', e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Skills Section */}
              <div className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                  <Code className="w-5 h-5 mr-2" />
                  Technical Skills
                </h3>
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    placeholder="Add a skill"
                    className="flex-1 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <button
                    onClick={addSkill}
                    className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors duration-200 flex items-center"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-center px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm font-medium"
                    >
                      {skill}
                      <button
                        onClick={() => removeSkill(index)}
                        className="ml-2 hover:text-red-600 transition-colors duration-200"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education, Experience, Projects sections would follow similar pattern */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white text-center cursor-pointer hover:scale-105 transition-transform duration-200">
                  <GraduationCap className="w-8 h-8 mx-auto mb-2" />
                  <div className="font-semibold">Education</div>
                  <div className="text-sm opacity-90">{resumeData.education.length} entries</div>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 text-white text-center cursor-pointer hover:scale-105 transition-transform duration-200">
                  <Briefcase className="w-8 h-8 mx-auto mb-2" />
                  <div className="font-semibold">Experience</div>
                  <div className="text-sm opacity-90">{resumeData.experience.length} entries</div>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-green-500 to-green-600 text-white text-center cursor-pointer hover:scale-105 transition-transform duration-200">
                  <Award className="w-8 h-8 mx-auto mb-2" />
                  <div className="font-semibold">Projects</div>
                  <div className="text-sm opacity-90">{resumeData.projects.length} entries</div>
                </div>
              </div>
            </div>
          )}

          {/* Preview Section */}
          {showPreview && (
            <div className="lg:col-span-2">
              <div className="p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xl">
                {/* Resume Preview */}
                <div className="max-w-4xl mx-auto">
                  {/* Header */}
                  <div className="text-center mb-6 pb-6 border-b-2 border-slate-200 dark:border-slate-700">
                    <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">
                      {resumeData.personalInfo.name}
                    </h1>
                    <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-600 dark:text-slate-300">
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-1" />
                        {resumeData.personalInfo.email}
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-1" />
                        {resumeData.personalInfo.phone}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {resumeData.personalInfo.location}
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-3 flex items-center">
                      <Code className="w-5 h-5 mr-2" />
                      TECHNICAL SKILLS
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {resumeData.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Education */}
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-3 flex items-center">
                      <GraduationCap className="w-5 h-5 mr-2" />
                      EDUCATION
                    </h2>
                    {resumeData.education.map((edu, index) => (
                      <div key={index} className="mb-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-slate-800 dark:text-white">
                              {edu.degree}
                            </h3>
                            <p className="text-slate-600 dark:text-slate-300">{edu.institution}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-slate-600 dark:text-slate-300">{edu.year}</p>
                            <p className="text-slate-600 dark:text-slate-300 font-semibold">
                              {edu.grade}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Experience */}
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-3 flex items-center">
                      <Briefcase className="w-5 h-5 mr-2" />
                      EXPERIENCE
                    </h2>
                    {resumeData.experience.map((exp, index) => (
                      <div key={index} className="mb-3">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-semibold text-slate-800 dark:text-white">
                            {exp.title}
                          </h3>
                          <p className="text-slate-600 dark:text-slate-300">{exp.duration}</p>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 mb-1">{exp.company}</p>
                        <p className="text-slate-600 dark:text-slate-300 text-sm">
                          {exp.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Projects */}
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-3 flex items-center">
                      <Award className="w-5 h-5 mr-2" />
                      PROJECTS
                    </h2>
                    {resumeData.projects.map((project, index) => (
                      <div key={index} className="mb-3">
                        <h3 className="font-semibold text-slate-800 dark:text-white">
                          {project.name}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-300 text-sm mb-1">
                          <span className="font-medium">Tech Stack:</span> {project.technologies}
                        </p>
                        <p className="text-slate-600 dark:text-slate-300 text-sm">
                          {project.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Download Button */}
                <div className="text-center mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                  <button
                    onClick={downloadResume}
                    className="px-8 py-4 rounded-xl text-white bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 font-semibold transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download Resume as PDF
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
