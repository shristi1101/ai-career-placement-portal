import { useState } from 'react';
import {
  Search,
  MapPin,
  Briefcase,
  DollarSign,
  Clock,
  Building2,
  Filter,
  Bookmark,
  ExternalLink,
} from 'lucide-react';

interface Job {
  id: number;
  title: string;
  company: string;
  logo: string;
  location: string;
  type: 'Internship' | 'Full-time';
  salary: string;
  duration: string;
  posted: string;
  skills: string[];
  description: string;
  category: string;
}

const jobsData: Job[] = [
  {
    id: 1,
    title: 'Frontend Developer Intern',
    company: 'Tech Innovators',
    logo: '💻',
    location: 'Bangalore',
    type: 'Internship',
    salary: '₹15,000/month',
    duration: '6 months',
    posted: '2 days ago',
    skills: ['React', 'JavaScript', 'CSS', 'Tailwind'],
    description: 'Build modern web applications using React and Tailwind CSS',
    category: 'Development',
  },
  {
    id: 2,
    title: 'Data Analyst Intern',
    company: 'DataCorp Analytics',
    logo: '📊',
    location: 'Mumbai',
    type: 'Internship',
    salary: '₹12,000/month',
    duration: '3 months',
    posted: '1 day ago',
    skills: ['Python', 'SQL', 'Excel', 'Tableau'],
    description: 'Analyze data and create insightful visualizations',
    category: 'Analytics',
  },
  {
    id: 3,
    title: 'Java Developer Intern',
    company: 'Enterprise Solutions',
    logo: '☕',
    location: 'Pune',
    type: 'Internship',
    salary: '₹18,000/month',
    duration: '6 months',
    posted: '3 days ago',
    skills: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
    description: 'Develop enterprise-level applications using Java and Spring',
    category: 'Development',
  },
  {
    id: 4,
    title: 'Python Developer Intern',
    company: 'AI Ventures',
    logo: '🐍',
    location: 'Hyderabad',
    type: 'Internship',
    salary: '₹20,000/month',
    duration: '6 months',
    posted: '1 week ago',
    skills: ['Python', 'Django', 'Flask', 'PostgreSQL'],
    description: 'Build scalable backend systems with Python frameworks',
    category: 'Development',
  },
  {
    id: 5,
    title: 'Full Stack Developer',
    company: 'StartupHub',
    logo: '🚀',
    location: 'Delhi',
    type: 'Full-time',
    salary: '₹6-8 LPA',
    duration: 'Permanent',
    posted: '2 days ago',
    skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
    description: 'Join our dynamic team to build cutting-edge products',
    category: 'Development',
  },
  {
    id: 6,
    title: 'UI/UX Design Intern',
    company: 'Creative Studio',
    logo: '🎨',
    location: 'Remote',
    type: 'Internship',
    salary: '₹10,000/month',
    duration: '3 months',
    posted: '5 days ago',
    skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
    description: 'Design beautiful user interfaces and experiences',
    category: 'Design',
  },
  {
    id: 7,
    title: 'Machine Learning Intern',
    company: 'AI Labs',
    logo: '🤖',
    location: 'Bangalore',
    type: 'Internship',
    salary: '₹25,000/month',
    duration: '6 months',
    posted: '4 days ago',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'ML Algorithms'],
    description: 'Work on cutting-edge AI and ML projects',
    category: 'AI/ML',
  },
  {
    id: 8,
    title: 'DevOps Engineer',
    company: 'CloudTech',
    logo: '☁️',
    location: 'Pune',
    type: 'Full-time',
    salary: '₹7-10 LPA',
    duration: 'Permanent',
    posted: '1 day ago',
    skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'],
    description: 'Manage cloud infrastructure and deployment pipelines',
    category: 'DevOps',
  },
];

export default function JobPortal() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [savedJobs, setSavedJobs] = useState<number[]>([]);

  const locations = ['All', ...Array.from(new Set(jobsData.map((job) => job.location)))];
  const categories = ['All', ...Array.from(new Set(jobsData.map((job) => job.category)))];

  const filteredJobs = jobsData.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType = selectedType === 'All' || job.type === selectedType;
    const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;

    return matchesSearch && matchesType && matchesLocation && matchesCategory;
  });

  const toggleSaveJob = (jobId: number) => {
    setSavedJobs((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-sm font-medium mb-4">
            <Briefcase className="w-4 h-4 mr-2" />
            {filteredJobs.length} Opportunities Available
          </div>
          <h1 className="text-4xl font-bold mb-4 text-slate-800 dark:text-white">
            Internship & Job Portal
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            Find your perfect internship or full-time role
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by job title, company, or skills..."
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-lg transition-all duration-200"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-4">
            {/* Job Type Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-slate-500" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Type:</span>
              {['All', 'Internship', 'Full-time'].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    selectedType === type
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Location Filter */}
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-slate-500" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              >
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-slate-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Job Listings */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="group p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg hover:shadow-2xl hover:scale-102 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{job.logo}</div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">
                      {job.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 font-medium">{job.company}</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleSaveJob(job.id)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-200"
                >
                  <Bookmark
                    className={`w-5 h-5 ${
                      savedJobs.includes(job.id)
                        ? 'fill-purple-600 text-purple-600'
                        : 'text-slate-400'
                    }`}
                  />
                </button>
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">{job.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                  <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                  {job.location}
                </div>
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                  <Briefcase className="w-4 h-4 mr-2 text-slate-400" />
                  {job.type} • {job.duration}
                </div>
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                  <DollarSign className="w-4 h-4 mr-2 text-slate-400" />
                  {job.salary}
                </div>
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                  <Clock className="w-4 h-4 mr-2 text-slate-400" />
                  Posted {job.posted}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {job.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <button className="w-full px-4 py-3 rounded-xl text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 font-semibold transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center group">
                Apply Now
                <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
              No jobs found
            </h3>
            <p className="text-slate-600 dark:text-slate-300">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
