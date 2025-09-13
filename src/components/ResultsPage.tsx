import React from 'react';
import { Question, QuizState } from '../types/quiz';
import { CheckCircle, XCircle,  Trophy, RotateCcw, Home } from 'lucide-react';

interface ResultsPageProps {
  questions: Question[];
  quizState: QuizState;
  onRestart: () => void;
  onHome: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({ 
  questions, 
  quizState, 
  onRestart, 
  onHome 
}) => {
  const percentage = Math.round((quizState.score / questions.length) * 100);
  const timeTaken = Math.floor((Date.now() - quizState.startTime.getTime()) / 1000);
  
  const getGrade = (percentage: number) => {
    if (percentage >= 90) return { grade: 'A+', color: 'text-green-600', bg: 'bg-green-100' };
    if (percentage >= 80) return { grade: 'A', color: 'text-green-600', bg: 'bg-green-100' };
    if (percentage >= 70) return { grade: 'B+', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (percentage >= 60) return { grade: 'B', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (percentage >= 50) return { grade: 'C', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { grade: 'D', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const gradeInfo = getGrade(percentage);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Results Header */}
      <div className="bg-white rounded-lg shadow-lg p-8 mb-6 text-center">
        <div className="mb-6">
          <div className={`inline-flex items-center justify-center w-24 h-24 ${gradeInfo.bg} rounded-full mb-4`}>
            <Trophy className={`w-12 h-12 ${gradeInfo.color}`} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Quiz Completed!</h1>
          <p className="text-gray-600">Here are your results</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-600">{quizState.score}</div>
            <div className="text-sm text-gray-600">Correct Answers</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-600">{percentage}%</div>
            <div className="text-sm text-gray-600">Score</div>
          </div>
          <div className={`${gradeInfo.bg} rounded-lg p-4`}>
            <div className={`text-2xl font-bold ${gradeInfo.color}`}>{gradeInfo.grade}</div>
            <div className="text-sm text-gray-600">Grade</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-purple-600">{formatTime(timeTaken)}</div>
            <div className="text-sm text-gray-600">Time Taken</div>
          </div>
        </div>
      </div>

      {/* Detailed Results */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Question Review</h2>
        <div className="space-y-4">
          {questions.map((question, index) => {
            const userAnswer = quizState.answers[index];
            const isCorrect = userAnswer === question.correctAnswer;
            const wasAnswered = userAnswer !== undefined;
            
            return (
              <div
                key={question.id}
                className={`border rounded-lg p-4 ${
                  !wasAnswered ? 'border-gray-300 bg-gray-50' :
                  isCorrect ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-gray-800 flex-1">
                    Q{index + 1}. {question.question}
                  </h3>
                  <div className="ml-4">
                    {!wasAnswered ? (
                      <span className="text-gray-500 text-sm">Not Answered</span>
                    ) : isCorrect ? (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600" />
                    )}
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  {question.options.map((option, optionIndex) => (
                    <div
                      key={optionIndex}
                      className={`p-2 rounded text-sm ${
                        optionIndex === question.correctAnswer
                          ? 'bg-green-100 text-green-800 font-medium'
                          : optionIndex === userAnswer && !isCorrect
                          ? 'bg-red-100 text-red-800'
                          : 'text-gray-700'
                      }`}
                    >
                      <span className="font-medium mr-2">
                        {String.fromCharCode(65 + optionIndex)}.
                      </span>
                      {option}
                      {optionIndex === question.correctAnswer && (
                        <span className="ml-2 text-green-600 font-medium">(Correct)</span>
                      )}
                      {optionIndex === userAnswer && userAnswer !== question.correctAnswer && (
                        <span className="ml-2 text-red-600 font-medium">(Your Answer)</span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="text-sm text-gray-600 bg-blue-50 p-3 rounded">
                  <strong>Explanation:</strong> {question.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={onHome}
          className="flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Home className="w-5 h-5 mr-2" />
          Back to Categories
        </button>
        <button
          onClick={onRestart}
          className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Retake Quiz
        </button>
      </div>
    </div>
  );
};