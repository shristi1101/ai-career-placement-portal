import { Link } from 'react-router-dom';
import { Sparkles, TrendingUp, Target, Award, Users, Rocket, CheckCircle, Star } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 -top-48 -left-48 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute w-96 h-96 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-indigo-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles className="w-4 h-4 mr-2" />
            Powered by AI & Analytics
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Your Smart Career &
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
              Placement Companion
            </span>
          </h1>

          <p className="text-xl text-slate-600 dark:text-slate-300 mb-12 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            Navigate your career journey with AI-powered eligibility checking, personalized job recommendations,
            and comprehensive placement preparation tools.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <Link
              to="/eligibility"
              className="group inline-flex items-center justify-center px-8 py-4 rounded-xl text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              <Target className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              Check Eligibility
            </Link>
            <Link
              to="/jobs"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-lg font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 border border-slate-200 dark:border-slate-700"
            >
              <Rocket className="w-5 h-5 mr-2" />
              Explore Jobs
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
            {[
              { icon: Users, label: 'Active Students', value: '50K+' },
              { icon: Award, label: 'Companies', value: '500+' },
              { icon: TrendingUp, label: 'Placements', value: '10K+' },
              { icon: Star, label: 'Success Rate', value: '95%' },
            ].map((stat, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 hover:scale-105 transition-transform duration-300"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-blue-600 dark:text-blue-400" />
                <div className="text-3xl font-bold text-slate-800 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-slate-800 dark:text-white">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Comprehensive tools to accelerate your career journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Eligibility Checker',
                description: 'Instantly check which companies you qualify for based on your academics',
                icon: Target,
                color: 'from-blue-500 to-cyan-500',
              },
              {
                title: 'Job Portal',
                description: 'Browse thousands of internships and full-time opportunities',
                icon: Rocket,
                color: 'from-purple-500 to-pink-500',
              },
              {
                title: 'Resume Builder',
                description: 'Create professional resumes with our ATS-friendly templates',
                icon: Award,
                color: 'from-orange-500 to-red-500',
              },
              {
                title: 'Aptitude Tests',
                description: 'Practice with real-world placement questions and get instant feedback',
                icon: CheckCircle,
                color: 'from-green-500 to-emerald-500',
              },
              {
                title: 'Skill Roadmaps',
                description: 'Follow curated learning paths for your dream tech role',
                icon: TrendingUp,
                color: 'from-indigo-500 to-blue-500',
              },
              {
                title: 'Student Dashboard',
                description: 'Track your progress, applications, and placement status in one place',
                icon: Users,
                color: 'from-pink-500 to-rose-500',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 hover:scale-105 transition-all duration-300 hover:shadow-2xl"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-slate-800 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-slate-800 dark:text-white">
              Student Success Stories
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Join thousands of students who landed their dream jobs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                role: 'Software Engineer at Google',
                text: 'The eligibility checker saved me so much time! I focused only on companies I qualified for and landed my dream job.',
                avatar: '👩‍💻',
              },
              {
                name: 'Rahul Verma',
                role: 'Data Analyst at Microsoft',
                text: 'The skill roadmaps and mock tests were game-changers. I went from zero to hero in 6 months!',
                avatar: '👨‍💼',
              },
              {
                name: 'Ananya Patel',
                role: 'Frontend Developer at Amazon',
                text: 'Best placement prep platform ever! The resume builder helped me create an ATS-friendly CV that got me interviews.',
                avatar: '👩‍🎓',
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4">{testimonial.avatar}</div>
                  <div>
                    <div className="font-bold text-slate-800 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 shadow-2xl">
            <h2 className="text-4xl font-bold mb-4 text-white">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of students achieving their career goals today
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-lg font-semibold text-blue-600 bg-white hover:bg-blue-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Get Started Free
              <Sparkles className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
