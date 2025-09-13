import React, { useState, useEffect } from 'react';
import { Question, QuizState } from '../types/quiz';
import { Clock, ChevronLeft, ChevronRight, Flag } from 'lucide-react';

interface QuizInterfaceProps {
  questions: Question[];
  onComplete: (state: QuizState) => void;
  onBack: () => void;
}

export const QuizInterface: React.FC<QuizInterfaceProps> = ({ questions, onComplete, onBack }) => {
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    answers: {},
    timeRemaining: questions.length * 60, // 1.5 minutes per question
    isCompleted: false,
    score: 0,
    startTime: new Date()
  });

  const [flagged, setFlagged] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (quizState.timeRemaining > 0 && !quizState.isCompleted) {
      const timer = setTimeout(() => {
        setQuizState(prev => ({ ...prev, timeRemaining: prev.timeRemaining - 1 }));
      }, 1000);
      return () => clearTimeout(timer);
    } else if (quizState.timeRemaining === 0) {
      handleSubmit();
    }
  }, [quizState.timeRemaining, quizState.isCompleted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setQuizState(prev => ({
      ...prev,
      answers: { ...prev.answers, [prev.currentQuestion]: answerIndex }
    }));
  };

  const handleNext = () => {
    if (quizState.currentQuestion < questions.length - 1) {
      setQuizState(prev => ({ ...prev, currentQuestion: prev.currentQuestion + 1 }));
    }
  };

  const handlePrevious = () => {
    if (quizState.currentQuestion > 0) {
      setQuizState(prev => ({ ...prev, currentQuestion: prev.currentQuestion - 1 }));
    }
  };

  const handleSubmit = () => {
    const score = Object.entries(quizState.answers).reduce((total, [questionIndex, answer]) => {
      const question = questions[parseInt(questionIndex)];
      return total + (question.correctAnswer === answer ? 1 : 0);
    }, 0);

    const finalState = {
      ...quizState,
      isCompleted: true,
      score,
      timeRemaining: quizState.timeRemaining
    };

    onComplete(finalState);
  };

  const toggleFlag = () => {
    const newFlagged = new Set(flagged);
    if (newFlagged.has(quizState.currentQuestion)) {
      newFlagged.delete(quizState.currentQuestion);
    } else {
      newFlagged.add(quizState.currentQuestion);
    }
    setFlagged(newFlagged);
  };

  const currentQuestion = questions[quizState.currentQuestion];
  const answeredCount = Object.keys(quizState.answers).length;
  const progressPercentage = (answeredCount / questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Back to Categories
          </button>
          <div className="flex items-center text-red-600 font-mono text-lg">
            <Clock className="w-5 h-5 mr-2" />
            {formatTime(quizState.timeRemaining)}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Question {quizState.currentQuestion + 1} of {questions.length}
            </h2>
            <p className="text-gray-600">{answeredCount} answered</p>
          </div>
          <div className="w-48">
            <div className="bg-gray-200 rounded-full h-3">
              <div 
                className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            {currentQuestion.category.charAt(0).toUpperCase() + currentQuestion.category.slice(1)}
          </span>
          <button
            onClick={toggleFlag}
            className={`p-2 rounded-full transition-colors ${
              flagged.has(quizState.currentQuestion)
                ? 'text-orange-600 bg-orange-100'
                : 'text-gray-400 hover:text-orange-600 hover:bg-orange-100'
            }`}
          >
            <Flag className="w-5 h-5" />
          </button>
        </div>

        <h3 className="text-xl font-semibold text-gray-800 mb-6 leading-relaxed">
          {currentQuestion.question}
        </h3>

        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                quizState.answers[quizState.currentQuestion] === index
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-gray-100'
              }`}
            >
              <span className="font-medium mr-3">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white rounded-lg shadow-lg p-4">
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={quizState.currentQuestion === 0}
            className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Previous
          </button>

          <div className="flex space-x-2">
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setQuizState(prev => ({ ...prev, currentQuestion: index }))}
                className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                  index === quizState.currentQuestion
                    ? 'bg-blue-500 text-white'
                    : quizState.answers[index] !== undefined
                    ? 'bg-green-100 text-green-700 hover:bg-green-200'
                    : flagged.has(index)
                    ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {quizState.currentQuestion === questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Next
              <ChevronRight className="w-5 h-5 ml-2" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};