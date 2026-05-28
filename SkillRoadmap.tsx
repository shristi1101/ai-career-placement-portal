import { useState } from 'react';
import { Code, Database, Palette, Brain, CheckCircle, Circle, TrendingUp } from 'lucide-react';

interface RoadmapStep {
  title: string;
  description: string;
  skills: string[];
  duration: string;
}

interface Roadmap {
  title: string;
  icon: typeof Code;
  color: string;
  gradient: string;
  steps: RoadmapStep[];
}

const roadmaps: { [key: string]: Roadmap } = {
  frontend: {
    title: 'Frontend Developer',
    icon: Code,
    color: 'blue',
    gradient: 'from-blue-500 to-cyan-500',
    steps: [
      {
        title: 'HTML & CSS Basics',
        description: 'Master the fundamentals of web development',
        skills: ['HTML5', 'CSS3', 'Flexbox', 'Grid', 'Responsive Design'],
        duration: '2-3 weeks',
      },
      {
        title: 'JavaScript Fundamentals',
        description: 'Learn core JavaScript concepts and ES6+',
        skills: ['Variables', 'Functions', 'Arrays', 'Objects', 'Async/Await', 'Promises'],
        duration: '4-6 weeks',
      },
      {
        title: 'React.js',
        description: 'Build modern web applications with React',
        skills: ['Components', 'Hooks', 'State Management', 'React Router', 'Context API'],
        duration: '6-8 weeks',
      },
      {
        title: 'Advanced Styling',
        description: 'Master modern CSS frameworks and tools',
        skills: ['Tailwind CSS', 'Styled Components', 'SASS', 'CSS Modules'],
        duration: '2-3 weeks',
      },
      {
        title: 'Build Tools & Version Control',
        description: 'Learn essential developer tools',
        skills: ['Git', 'GitHub', 'npm', 'Webpack', 'Vite'],
        duration: '2-3 weeks',
      },
      {
        title: 'Projects & Portfolio',
        description: 'Build real-world projects and showcase your skills',
        skills: ['Portfolio Website', 'E-commerce App', 'Social Media Clone', 'Dashboard'],
        duration: '4-6 weeks',
      },
    ],
  },
  dataAnalytics: {
    title: 'Data Analytics',
    icon: Database,
    color: 'purple',
    gradient: 'from-purple-500 to-pink-500',
    steps: [
      {
        title: 'Excel & Statistics',
        description: 'Master data analysis fundamentals',
        skills: ['Excel Functions', 'Pivot Tables', 'Statistical Analysis', 'Data Cleaning'],
        duration: '3-4 weeks',
      },
      {
        title: 'SQL & Databases',
        description: 'Learn to query and manage databases',
        skills: ['SQL Queries', 'Joins', 'Aggregations', 'Database Design'],
        duration: '4-5 weeks',
      },
      {
        title: 'Python for Data Analysis',
        description: 'Use Python libraries for data manipulation',
        skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
        duration: '5-6 weeks',
      },
      {
        title: 'Data Visualization',
        description: 'Create impactful visualizations',
        skills: ['Tableau', 'Power BI', 'Plotly', 'Dashboard Design'],
        duration: '3-4 weeks',
      },
      {
        title: 'Advanced Analytics',
        description: 'Master statistical and predictive analysis',
        skills: ['Regression', 'Classification', 'Time Series', 'A/B Testing'],
        duration: '4-5 weeks',
      },
      {
        title: 'Real-World Projects',
        description: 'Apply skills to business problems',
        skills: ['Sales Analysis', 'Customer Segmentation', 'Trend Forecasting', 'Reporting'],
        duration: '4-6 weeks',
      },
    ],
  },
  java: {
    title: 'Java Developer',
    icon: Code,
    color: 'red',
    gradient: 'from-red-500 to-orange-500',
    steps: [
      {
        title: 'Java Basics',
        description: 'Learn core Java programming',
        skills: ['Syntax', 'OOP Concepts', 'Data Structures', 'Exception Handling'],
        duration: '4-5 weeks',
      },
      {
        title: 'Advanced Java',
        description: 'Master advanced concepts',
        skills: ['Collections', 'Streams', 'Multithreading', 'JDBC'],
        duration: '4-5 weeks',
      },
      {
        title: 'Spring Framework',
        description: 'Build enterprise applications',
        skills: ['Spring Core', 'Spring Boot', 'Spring MVC', 'Spring Data'],
        duration: '6-7 weeks',
      },
      {
        title: 'REST APIs',
        description: 'Create and consume web services',
        skills: ['RESTful APIs', 'HTTP Methods', 'JSON', 'API Security'],
        duration: '3-4 weeks',
      },
      {
        title: 'Database Integration',
        description: 'Work with databases in Java',
        skills: ['MySQL', 'PostgreSQL', 'Hibernate', 'JPA'],
        duration: '3-4 weeks',
      },
      {
        title: 'Projects & Best Practices',
        description: 'Build production-ready applications',
        skills: ['Microservices', 'Testing', 'Deployment', 'Security'],
        duration: '5-6 weeks',
      },
    ],
  },
  python: {
    title: 'Python Developer',
    icon: Brain,
    color: 'green',
    gradient: 'from-green-500 to-emerald-500',
    steps: [
      {
        title: 'Python Fundamentals',
        description: 'Master Python basics',
        skills: ['Syntax', 'Data Types', 'Functions', 'Modules', 'File Handling'],
        duration: '3-4 weeks',
      },
      {
        title: 'OOP & Advanced Python',
        description: 'Learn object-oriented programming',
        skills: ['Classes', 'Inheritance', 'Decorators', 'Generators', 'Context Managers'],
        duration: '4-5 weeks',
      },
      {
        title: 'Web Frameworks',
        description: 'Build web applications',
        skills: ['Django', 'Flask', 'FastAPI', 'REST APIs'],
        duration: '6-7 weeks',
      },
      {
        title: 'Database & ORM',
        description: 'Work with databases',
        skills: ['SQLite', 'PostgreSQL', 'MongoDB', 'SQLAlchemy', 'Django ORM'],
        duration: '3-4 weeks',
      },
      {
        title: 'Testing & Deployment',
        description: 'Write tests and deploy apps',
        skills: ['Pytest', 'Unit Testing', 'Docker', 'CI/CD', 'AWS/Heroku'],
        duration: '3-4 weeks',
      },
      {
        title: 'Advanced Topics',
        description: 'Specialize in your area of interest',
        skills: [
          'Web Scraping',
          'Automation',
          'Data Science',
          'Machine Learning',
          'API Development',
        ],
        duration: '5-6 weeks',
      },
    ],
  },
};

export default function SkillRoadmap() {
  const [selectedRoadmap, setSelectedRoadmap] = useState<string>('frontend');

  const roadmap = roadmaps[selectedRoadmap];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-4">
            <TrendingUp className="w-4 h-4 mr-2" />
            Your Learning Path
          </div>
          <h1 className="text-4xl font-bold mb-4 text-slate-800 dark:text-white">
            Skill Roadmaps
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            Follow structured learning paths to master in-demand tech skills
          </p>
        </div>

        {/* Roadmap Selector */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {Object.entries(roadmaps).map(([key, data]) => {
            const Icon = data.icon;
            return (
              <button
                key={key}
                onClick={() => setSelectedRoadmap(key)}
                className={`p-6 rounded-2xl transition-all duration-300 ${
                  selectedRoadmap === key
                    ? `bg-gradient-to-br ${data.gradient} text-white shadow-2xl scale-105`
                    : 'bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 text-slate-800 dark:text-white hover:scale-105'
                }`}
              >
                <Icon className="w-8 h-8 mx-auto mb-3" />
                <div className="font-bold">{data.title}</div>
                <div
                  className={`text-sm mt-1 ${selectedRoadmap === key ? 'opacity-90' : 'text-slate-600 dark:text-slate-300'}`}
                >
                  {data.steps.length} Steps
                </div>
              </button>
            );
          })}
        </div>

        {/* Roadmap Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-slate-300 via-slate-400 to-slate-300 dark:from-slate-600 dark:via-slate-500 dark:to-slate-600"></div>

          <div className="space-y-8">
            {roadmap.steps.map((step, index) => (
              <div key={index} className="relative pl-20">
                {/* Timeline Node */}
                <div
                  className={`absolute left-0 w-16 h-16 rounded-full bg-gradient-to-br ${roadmap.gradient} flex items-center justify-center text-white font-bold shadow-lg`}
                >
                  {index + 1}
                </div>

                {/* Step Card */}
                <div className="group p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-102">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 mb-2">{step.description}</p>
                      <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                        <span className="font-medium">Duration:</span>
                        <span className="ml-2">{step.duration}</span>
                      </div>
                    </div>
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${roadmap.gradient} text-white`}
                    >
                      <CheckCircle className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
                    <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                      What You'll Learn:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {step.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className={`px-3 py-1 rounded-full text-sm font-medium bg-${roadmap.color}-100 dark:bg-${roadmap.color}-900/30 text-${roadmap.color}-600 dark:text-${roadmap.color}-400`}
                          style={{
                            backgroundColor:
                              roadmap.color === 'blue'
                                ? 'rgb(219 234 254 / 0.6)'
                                : roadmap.color === 'purple'
                                  ? 'rgb(243 232 255 / 0.6)'
                                  : roadmap.color === 'red'
                                    ? 'rgb(254 226 226 / 0.6)'
                                    : 'rgb(220 252 231 / 0.6)',
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-center shadow-2xl">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Your Journey?</h3>
          <p className="text-lg opacity-90 mb-6">
            Follow this roadmap, practice daily, and land your dream tech job!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-3 rounded-xl bg-white text-indigo-600 hover:bg-indigo-50 font-semibold transition-all duration-200 shadow-lg hover:shadow-xl">
              Download Roadmap PDF
            </button>
            <button className="px-8 py-3 rounded-xl bg-indigo-700 text-white hover:bg-indigo-800 font-semibold transition-all duration-200 border-2 border-white/20">
              Track My Progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
