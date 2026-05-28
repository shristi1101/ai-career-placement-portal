import { useState } from 'react';
import { Building2, CheckCircle, XCircle, TrendingUp, Award, Target } from 'lucide-react';

interface Company {
  name: string;
  logo: string;
  criteria: {
    tenth: number;
    twelfth: number;
    cgpa: number;
  };
  package: string;
  type: string;
}

const companies: Company[] = [
  {
    name: 'Accenture',
    logo: '🔷',
    criteria: { tenth: 60, twelfth: 60, cgpa: 6.5 },
    package: '4.5 LPA',
    type: 'Service',
  },
  {
    name: 'Cognizant',
    logo: '🔵',
    criteria: { tenth: 60, twelfth: 60, cgpa: 6.5 },
    package: '4.0 LPA',
    type: 'Service',
  },
  {
    name: 'Capgemini',
    logo: '💠',
    criteria: { tenth: 60, twelfth: 60, cgpa: 6.5 },
    package: '3.8 LPA',
    type: 'Service',
  },
  {
    name: 'Deloitte',
    logo: '🟢',
    criteria: { tenth: 70, twelfth: 70, cgpa: 7.0 },
    package: '6.0 LPA',
    type: 'Consulting',
  },
  {
    name: 'TCS',
    logo: '🔷',
    criteria: { tenth: 60, twelfth: 60, cgpa: 6.0 },
    package: '3.6 LPA',
    type: 'Service',
  },
  {
    name: 'Wipro',
    logo: '🟡',
    criteria: { tenth: 60, twelfth: 60, cgpa: 6.5 },
    package: '3.5 LPA',
    type: 'Service',
  },
  {
    name: 'Infosys',
    logo: '🔵',
    criteria: { tenth: 60, twelfth: 60, cgpa: 6.5 },
    package: '3.6 LPA',
    type: 'Service',
  },
  {
    name: 'Tech Mahindra',
    logo: '🔴',
    criteria: { tenth: 60, twelfth: 60, cgpa: 6.0 },
    package: '3.5 LPA',
    type: 'Service',
  },
];

export default function EligibilityChecker() {
  const [formData, setFormData] = useState({
    tenth: '',
    twelfth: '',
    cgpa: '',
  });
  const [results, setResults] = useState<{
    eligible: Company[];
    ineligible: Company[];
  } | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const checkEligibility = (e: React.FormEvent) => {
    e.preventDefault();

    const tenth = parseFloat(formData.tenth);
    const twelfth = parseFloat(formData.twelfth);
    const cgpa = parseFloat(formData.cgpa);

    const eligible = companies.filter(
      (company) =>
        tenth >= company.criteria.tenth &&
        twelfth >= company.criteria.twelfth &&
        cgpa >= company.criteria.cgpa
    );

    const ineligible = companies.filter(
      (company) =>
        tenth < company.criteria.tenth ||
        twelfth < company.criteria.twelfth ||
        cgpa < company.criteria.cgpa
    );

    setResults({ eligible, ineligible });
    setShowResults(true);

    // Save to localStorage
    localStorage.setItem('eligibilityData', JSON.stringify(formData));
  };

  const resetForm = () => {
    setFormData({ tenth: '', twelfth: '', cgpa: '' });
    setResults(null);
    setShowResults(false);
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
            <Target className="w-4 h-4 mr-2" />
            Instant Eligibility Check
          </div>
          <h1 className="text-4xl font-bold mb-4 text-slate-800 dark:text-white">
            Company Eligibility Checker
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            Enter your academic scores to find companies you qualify for
          </p>
        </div>

        {/* Input Form */}
        <div className="max-w-2xl mx-auto mb-12">
          <form
            onSubmit={checkEligibility}
            className="p-8 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
          >
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  10th Percentage
                </label>
                <input
                  type="number"
                  name="tenth"
                  value={formData.tenth}
                  onChange={handleInputChange}
                  placeholder="Enter your 10th percentage"
                  step="0.01"
                  min="0"
                  max="100"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  12th Percentage
                </label>
                <input
                  type="number"
                  name="twelfth"
                  value={formData.twelfth}
                  onChange={handleInputChange}
                  placeholder="Enter your 12th percentage"
                  step="0.01"
                  min="0"
                  max="100"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Graduation CGPA
                </label>
                <input
                  type="number"
                  name="cgpa"
                  value={formData.cgpa}
                  onChange={handleInputChange}
                  placeholder="Enter your CGPA (out of 10)"
                  step="0.01"
                  min="0"
                  max="10"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 rounded-xl text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 font-semibold transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Check Eligibility
                </button>
                {showResults && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 rounded-xl text-slate-700 dark:text-slate-300 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 font-semibold transition-all duration-200"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Results */}
        {showResults && results && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Summary Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-xl hover:scale-105 transition-transform duration-300">
                <CheckCircle className="w-8 h-8 mb-3" />
                <div className="text-3xl font-bold mb-1">{results.eligible.length}</div>
                <div className="text-green-100">Eligible Companies</div>
              </div>
              <div className="p-6 rounded-2xl bg-gradient-to-br from-red-500 to-pink-600 text-white shadow-xl hover:scale-105 transition-transform duration-300">
                <XCircle className="w-8 h-8 mb-3" />
                <div className="text-3xl font-bold mb-1">{results.ineligible.length}</div>
                <div className="text-red-100">Not Eligible</div>
              </div>
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-xl hover:scale-105 transition-transform duration-300">
                <TrendingUp className="w-8 h-8 mb-3" />
                <div className="text-3xl font-bold mb-1">
                  {Math.round((results.eligible.length / companies.length) * 100)}%
                </div>
                <div className="text-blue-100">Success Rate</div>
              </div>
            </div>

            {/* Eligible Companies */}
            {results.eligible.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                  <CheckCircle className="w-6 h-6 mr-2 text-green-600" />
                  Eligible Companies ({results.eligible.length})
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.eligible.map((company, index) => (
                    <div
                      key={index}
                      className="group p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border-2 border-green-200 dark:border-green-800 shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center">
                          <div className="text-4xl mr-3">{company.logo}</div>
                          <div>
                            <h3 className="font-bold text-lg text-slate-800 dark:text-white">
                              {company.name}
                            </h3>
                            <span className="text-xs px-2 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                              {company.type}
                            </span>
                          </div>
                        </div>
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      </div>

                      <div className="mb-4">
                        <div className="flex items-center text-sm text-slate-600 dark:text-slate-300 mb-1">
                          <Award className="w-4 h-4 mr-2" />
                          <span className="font-semibold">Package:</span>
                          <span className="ml-2 text-blue-600 dark:text-blue-400 font-bold">
                            {company.package}
                          </span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                        <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                          <div className="flex justify-between">
                            <span>10th Required:</span>
                            <span className="font-semibold">{company.criteria.tenth}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>12th Required:</span>
                            <span className="font-semibold">{company.criteria.twelfth}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>CGPA Required:</span>
                            <span className="font-semibold">{company.criteria.cgpa}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Ineligible Companies */}
            {results.ineligible.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                  <XCircle className="w-6 h-6 mr-2 text-red-600" />
                  Not Eligible ({results.ineligible.length})
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.ineligible.map((company, index) => (
                    <div
                      key={index}
                      className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border-2 border-red-200 dark:border-red-800 shadow-lg opacity-75 hover:opacity-100 transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center">
                          <div className="text-4xl mr-3 grayscale">{company.logo}</div>
                          <div>
                            <h3 className="font-bold text-lg text-slate-800 dark:text-white">
                              {company.name}
                            </h3>
                            <span className="text-xs px-2 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                              {company.type}
                            </span>
                          </div>
                        </div>
                        <XCircle className="w-6 h-6 text-red-600" />
                      </div>

                      <div className="mb-4">
                        <div className="flex items-center text-sm text-slate-600 dark:text-slate-300 mb-1">
                          <Award className="w-4 h-4 mr-2" />
                          <span className="font-semibold">Package:</span>
                          <span className="ml-2 text-slate-500 dark:text-slate-400 font-bold">
                            {company.package}
                          </span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                        <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                          <div className="flex justify-between">
                            <span>10th Required:</span>
                            <span
                              className={`font-semibold ${
                                parseFloat(formData.tenth) < company.criteria.tenth
                                  ? 'text-red-600'
                                  : ''
                              }`}
                            >
                              {company.criteria.tenth}%
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>12th Required:</span>
                            <span
                              className={`font-semibold ${
                                parseFloat(formData.twelfth) < company.criteria.twelfth
                                  ? 'text-red-600'
                                  : ''
                              }`}
                            >
                              {company.criteria.twelfth}%
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>CGPA Required:</span>
                            <span
                              className={`font-semibold ${
                                parseFloat(formData.cgpa) < company.criteria.cgpa
                                  ? 'text-red-600'
                                  : ''
                              }`}
                            >
                              {company.criteria.cgpa}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
