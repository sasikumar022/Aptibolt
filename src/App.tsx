import React, { useState } from 'react';
import { CategoryCard } from './components/CategoryCard';
import { QuizInterface } from './components/QuizInterface';
import { ResultsPage } from './components/ResultsPage';
import { categories, questions } from './data/questions';
import { QuizState } from './types/quiz';
import { BookOpen, Users, Award, Clock } from 'lucide-react';

type AppState = 'home' | 'quiz' | 'results';

function App() {
  const [currentState, setCurrentState] = useState<AppState>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [quizResults, setQuizResults] = useState<QuizState | null>(null);

  const filteredQuestions = questions.filter(q => q.category === selectedCategory);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentState('quiz');
  };

  const handleQuizComplete = (results: QuizState) => {
    setQuizResults(results);
    setCurrentState('results');
  };

  const handleBackToHome = () => {
    setCurrentState('home');
    setSelectedCategory('');
    setQuizResults(null);
  };

  const handleRestartQuiz = () => {
    setCurrentState('quiz');
    setQuizResults(null);
  };

  if (currentState === 'quiz' && filteredQuestions.length > 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <QuizInterface
          questions={filteredQuestions}
          onComplete={handleQuizComplete}
          onBack={handleBackToHome}
        />
      </div>
    );
  }

  if (currentState === 'results' && quizResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <ResultsPage
          questions={filteredQuestions}
          quizState={quizResults}
          onRestart={handleRestartQuiz}
          onHome={handleBackToHome}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-blue-600 p-3 rounded-lg mr-4">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Brain Bolt</h1>
                <p className="text-gray-600">Master your aptitude skills</p>
              </div>
            </div>
            <div className="hidden md:flex space-x-8 text-center">
              <div className="flex items-center text-gray-700">
                <Users className="w-5 h-5 mr-2 text-blue-600" />
                <span className="text-sm">100+ Users</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Award className="w-5 h-5 mr-2 text-blue-600" />
                <span className="text-sm">Expert Content</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Clock className="w-5 h-5 mr-2 text-blue-600" />
                <span className="text-sm">Timed Practice</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Ace Your Aptitude Tests
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Practice with comprehensive questions from quantitative aptitude, logical reasoning, 
            verbal ability, and general knowledge. Get detailed explanations and track your progress.
          </p>
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">60+</div>
                <div className="text-gray-600">Practice Questions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">6</div>
                <div className="text-gray-600">Categories</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
                <div className="text-gray-600">Detailed Solutions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">Real-time</div>
                <div className="text-gray-600">Timer & Scoring</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Choose Your Category
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onSelect={handleCategorySelect}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
           Confidence comes from preparation, Not luck.
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Timed Practice</h4>
              <p className="text-gray-600">
                Practice with real exam conditions. Timer helps you manage time effectively 
                and builds exam temperament.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Detailed Analysis</h4>
              <p className="text-gray-600">
                Get comprehensive explanations for every question. Learn from mistakes 
                and understand concepts thoroughly.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Expert Content</h4>
              <p className="text-gray-600">
                Questions curated by experts, covering all major topics asked in 
                competitive exams and placement tests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-blue-600 p-2 rounded-lg mr-3">
              <BookOpen className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold">Brain Bolt</span>
          </div>
          <p className="text-gray-400 mb-4">
            Your ultimate destination for aptitude test preparation
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <span>Practice Daily</span>
            <span>Track Progress</span>
            <span>Master Concepts</span>
            <span>Ace Your Tests</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;