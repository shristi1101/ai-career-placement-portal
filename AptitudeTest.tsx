import { useState, useEffect } from 'react';
import {
  Clock,
  CheckCircle,
  XCircle,
  Trophy,
  Brain,
  ArrowRight,
  RotateCcw,
  Award,
} from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
    correctAnswer: 1,
    category: 'Data Structures',
  },
  {
    id: 2,
    question: 'Which of the following is NOT a JavaScript data type?',
    options: ['String', 'Boolean', 'Float', 'Undefined'],
    correctAnswer: 2,
    category: 'Programming',
  },
  {
    id: 3,
    question: 'What does SQL stand for?',
    options: [
      'Structured Query Language',
      'Simple Question Language',
      'Structured Question Language',
      'Simple Query Language',
    ],
    correctAnswer: 0,
    category: 'Database',
  },
  {
    id: 4,
    question: 'If a train travels 120 km in 2 hours, what is its average speed?',
    options: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'],
    correctAnswer: 1,
    category: 'Quantitative',
  },
  {
    id: 5,
    question: 'Which HTTP method is used to update a resource?',
    options: ['GET', 'POST', 'PUT', 'DELETE'],
    correctAnswer: 2,
    category: 'Web Development',
  },
  {
    id: 6,
    question: 'What is the result of 15 + 25 * 2?',
    options: ['80', '65', '55', '70'],
    correctAnswer: 1,
    category: 'Quantitative',
  },
  {
    id: 7,
    question: 'Which of the following is a NoSQL database?',
    options: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle'],
    correctAnswer: 2,
    category: 'Database',
  },
  {
    id: 8,
    question: 'What does CSS stand for?',
    options: [
      'Computer Style Sheets',
      'Cascading Style Sheets',
      'Creative Style Sheets',
      'Colorful Style Sheets',
    ],
    correctAnswer: 1,
    category: 'Web Development',
  },
];

export default function AptitudeTest() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  );
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0 && !showResults) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleSubmit();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, showResults]);

  const startTest = () => {
    setIsActive(true);
  };

  const selectAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
    setIsActive(false);
  };

  const resetTest = () => {
    setCurrentQuestion(0);
    setSelectedAnswers(new Array(questions.length).fill(null));
    setShowResults(false);
    setTimeLeft(600);
    setIsActive(false);
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const score = calculateScore();
  const percentage = (score / questions.length) * 100;

  if (!isActive && !showResults) {
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
              <Brain className="w-4 h-4 mr-2" />
              Mock Placement Test
            </div>
            <h1 className="text-4xl font-bold mb-4 text-slate-800 dark:text-white">
              Aptitude Test
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Test your skills and prepare for placements
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-2xl">
            <div className="text-center mb-8">
              <div className="text-6xl mb-6">🎯</div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
                Ready to Start?
              </h2>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                <Clock className="w-5 h-5 text-blue-600 mr-3" />
                <div>
                  <div className="font-semibold text-slate-800 dark:text-white">
                    Duration: 10 minutes
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    Complete all questions before time runs out
                  </div>
                </div>
              </div>
              <div className="flex items-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                <Brain className="w-5 h-5 text-purple-600 mr-3" />
                <div>
                  <div className="font-semibold text-slate-800 dark:text-white">
                    Total Questions: {questions.length}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    Mixed topics from aptitude to technical
                  </div>
                </div>
              </div>
              <div className="flex items-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                <Trophy className="w-5 h-5 text-yellow-600 mr-3" />
                <div>
                  <div className="font-semibold text-slate-800 dark:text-white">
                    Instant Results
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    Get detailed feedback on your performance
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={startTest}
              className="w-full px-8 py-4 rounded-xl text-white bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 font-semibold transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center text-lg"
            >
              Start Test
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-slate-800 dark:text-white">
              Test Results
            </h1>
          </div>

          {/* Score Card */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-2xl mb-8">
            <div className="text-center">
              <Trophy className="w-16 h-16 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-2">Your Score</h2>
              <div className="text-6xl font-bold mb-4">
                {score}/{questions.length}
              </div>
              <div className="text-2xl mb-4">{percentage.toFixed(1)}%</div>
              <div className="text-xl opacity-90">
                {percentage >= 80
                  ? '🎉 Excellent! Outstanding performance!'
                  : percentage >= 60
                    ? '👏 Good job! Keep practicing!'
                    : percentage >= 40
                      ? '📚 Not bad! Room for improvement.'
                      : '💪 Keep learning! Practice more.'}
              </div>
            </div>
          </div>

          {/* Question Review */}
          <div className="space-y-4 mb-8">
            {questions.map((question, index) => {
              const isCorrect = selectedAnswers[index] === question.correctAnswer;
              const wasAnswered = selectedAnswers[index] !== null;

              return (
                <div
                  key={question.id}
                  className={`p-6 rounded-2xl backdrop-blur-xl border shadow-lg ${
                    isCorrect
                      ? 'bg-green-50/60 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                      : wasAnswered
                        ? 'bg-red-50/60 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                        : 'bg-slate-50/60 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <span className="text-sm font-semibold px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 mr-2">
                          Q{index + 1}
                        </span>
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                          {question.category}
                        </span>
                      </div>
                      <h3 className="font-semibold text-slate-800 dark:text-white mb-3">
                        {question.question}
                      </h3>
                      <div className="space-y-2">
                        {question.options.map((option, optionIndex) => {
                          const isUserAnswer = selectedAnswers[index] === optionIndex;
                          const isCorrectAnswer = question.correctAnswer === optionIndex;

                          return (
                            <div
                              key={optionIndex}
                              className={`p-3 rounded-lg ${
                                isCorrectAnswer
                                  ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-semibold'
                                  : isUserAnswer
                                    ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              {option}
                              {isCorrectAnswer && ' ✓'}
                              {isUserAnswer && !isCorrectAnswer && ' ✗'}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="ml-4">
                      {isCorrect ? (
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      ) : wasAnswered ? (
                        <XCircle className="w-8 h-8 text-red-600" />
                      ) : (
                        <span className="text-2xl">⚪</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-4">
            <button
              onClick={resetTest}
              className="flex-1 px-6 py-4 rounded-xl text-white bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 font-semibold transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Retake Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Timer and Progress */}
        <div className="mb-8 p-4 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <Clock
                className={`w-5 h-5 mr-2 ${timeLeft < 60 ? 'text-red-600 animate-pulse' : 'text-blue-600'}`}
              />
              <span
                className={`text-2xl font-bold ${timeLeft < 60 ? 'text-red-600' : 'text-slate-800 dark:text-white'}`}
              >
                {formatTime(timeLeft)}
              </span>
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-300">
              Question {currentQuestion + 1} of {questions.length}
            </div>
          </div>
          <div className="mt-4 w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="p-8 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-xl mb-8">
          <div className="flex items-center justify-between mb-6">
            <span className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-sm font-medium">
              {questions[currentQuestion].category}
            </span>
            <span className="text-sm text-slate-600 dark:text-slate-300">
              {selectedAnswers.filter((a) => a !== null).length} answered
            </span>
          </div>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-8">
            {questions[currentQuestion].question}
          </h2>

          <div className="space-y-4 mb-8">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => selectAnswer(index)}
                className={`w-full p-4 rounded-xl text-left transition-all duration-200 ${
                  selectedAnswers[currentQuestion] === index
                    ? 'bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-600 text-blue-800 dark:text-blue-400 font-semibold'
                    : 'bg-slate-50 dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-blue-400 dark:hover:border-blue-500'
                }`}
              >
                <div className="flex items-center">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                      selectedAnswers[currentQuestion] === index
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </div>
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            <button
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
              className="px-6 py-3 rounded-xl text-slate-700 dark:text-slate-300 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            {currentQuestion < questions.length - 1 ? (
              <button
                onClick={nextQuestion}
                className="flex-1 px-6 py-3 rounded-xl text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 px-6 py-3 rounded-xl text-white bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 font-semibold transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
              >
                <Award className="w-5 h-5 mr-2" />
                Submit Test
              </button>
            )}
          </div>
        </div>

        {/* Question Navigator */}
        <div className="p-6 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4">Quick Navigation</h3>
          <div className="grid grid-cols-8 gap-2">
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`aspect-square rounded-lg font-semibold transition-all duration-200 ${
                  currentQuestion === index
                    ? 'bg-blue-600 text-white'
                    : selectedAnswers[index] !== null
                      ? 'bg-green-200 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
