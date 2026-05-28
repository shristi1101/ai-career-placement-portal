import { useState, useEffect } from 'react';
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  Briefcase,
  TrendingUp,
  Award,
  Bell,
  Calendar,
  CheckCircle,
  Clock,
  Target,
  BarChart3,
} from 'lucide-react';

export default function Dashboard() {
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('userData');
    return saved
      ? JSON.parse(saved)
      : {
          name: 'John Doe',
          email: 'john.doe@university.edu',
          phone: '+91 98765 43210',
          tenth: '85',
          twelfth: '88',
          cgpa: '8.5',
          branch: 'Computer Science',
          year: '3rd Year',
          skills: ['React', 'JavaScript', 'Python', 'Java', 'SQL'],
          appliedJobs: 12,
          interviewsScheduled: 3,
          offersReceived: 1,
        };
  });

  const notifications = [
    {
      id: 1,
      type: 'interview',
      title: 'Interview Scheduled',
      company: 'Tech Mahindra',
      time: 'Tomorrow, 2:00 PM',
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      id: 2,
      type: 'application',
      title: 'Application Accepted',
      company: 'Infosys',
      time: '2 hours ago',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
    },
    {
      id: 3,
      type: 'deadline',
      title: 'Application Deadline',
      company: 'Capgemini',
      time: 'In 3 days',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-900/30',
    },
  ];

  const skillProgress = [
    { skill: 'React', progress: 85, color: 'bg-blue-500' },
    { skill: 'JavaScript', progress: 90, color: 'bg-yellow-500' },
    { skill: 'Python', progress: 75, color: 'bg-green-500' },
    { skill: 'Java', progress: 70, color: 'bg-red-500' },
    { skill: 'SQL', progress: 80, color: 'bg-purple-500' },
  ];

  const placementStatus = [
    { stage: 'Profile Created', completed: true, date: 'Jan 15, 2024' },
    { stage: 'Resume Uploaded', completed: true, date: 'Jan 20, 2024' },
    { stage: 'Eligibility Checked', completed: true, date: 'Jan 25, 2024' },
    { stage: 'Applications Submitted', completed: true, date: 'Feb 1, 2024' },
    { stage: 'Interviews', completed: false, date: 'In Progress' },
    { stage: 'Offer Received', completed: false, date: 'Pending' },
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-2">
            Student Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-300">
            Track your placement journey and progress
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Profile & Stats */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <div className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                  {userData.name
                    .split(' ')
                    .map((n: string) => n[0])
                    .join('')}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                    {userData.name}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {userData.branch}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {userData.year}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <Mail className="w-4 h-4 mr-3 text-slate-500" />
                  <span className="text-slate-600 dark:text-slate-300">
                    {userData.email}
                  </span>
                </div>
                <div className="flex items-center text-sm">
                  <Phone className="w-4 h-4 mr-3 text-slate-500" />
                  <span className="text-slate-600 dark:text-slate-300">
                    {userData.phone}
                  </span>
                </div>
                <div className="flex items-center text-sm">
                  <GraduationCap className="w-4 h-4 mr-3 text-slate-500" />
                  <span className="text-slate-600 dark:text-slate-300">
                    CGPA: {userData.cgpa}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {userData.tenth}%
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      10th
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                      {userData.twelfth}%
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      12th
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {userData.cgpa}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      CGPA
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg hover:scale-105 transition-transform duration-300">
                <Briefcase className="w-6 h-6 mb-2" />
                <div className="text-2xl font-bold">{userData.appliedJobs}</div>
                <div className="text-sm opacity-90">Jobs Applied</div>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-lg hover:scale-105 transition-transform duration-300">
                <Calendar className="w-6 h-6 mb-2" />
                <div className="text-2xl font-bold">{userData.interviewsScheduled}</div>
                <div className="text-sm opacity-90">Interviews</div>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg hover:scale-105 transition-transform duration-300">
                <Award className="w-6 h-6 mb-2" />
                <div className="text-2xl font-bold">{userData.offersReceived}</div>
                <div className="text-sm opacity-90">Offers</div>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg hover:scale-105 transition-transform duration-300">
                <Target className="w-6 h-6 mb-2" />
                <div className="text-2xl font-bold">24</div>
                <div className="text-sm opacity-90">Eligible</div>
              </div>
            </div>
          </div>

          {/* Middle & Right Columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Skills Progress */}
            <div className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Skills Progress
                </h3>
              </div>
              <div className="space-y-4">
                {skillProgress.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {item.skill}
                      </span>
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {item.progress}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Placement Status Tracker */}
            <div className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Placement Journey
              </h3>
              <div className="space-y-4">
                {placementStatus.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex flex-col items-center mr-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          item.completed
                            ? 'bg-green-100 dark:bg-green-900/30'
                            : 'bg-slate-200 dark:bg-slate-700'
                        }`}
                      >
                        {item.completed ? (
                          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                        ) : (
                          <Clock className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                      {index < placementStatus.length - 1 && (
                        <div
                          className={`w-0.5 h-12 ${
                            item.completed
                              ? 'bg-green-300 dark:bg-green-700'
                              : 'bg-slate-300 dark:bg-slate-600'
                          }`}
                        ></div>
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <h4 className="font-semibold text-slate-800 dark:text-white">
                        {item.stage}
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {item.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notifications */}
            <div className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                <Bell className="w-5 h-5 mr-2" />
                Recent Notifications
              </h3>
              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="flex items-start p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:scale-102 transition-transform duration-200"
                  >
                    <div className={`p-2 rounded-lg ${notification.bgColor} mr-4`}>
                      <notification.icon className={`w-5 h-5 ${notification.color}`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-800 dark:text-white">
                        {notification.title}
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {notification.company}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {notification.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
