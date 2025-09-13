import React from 'react';
import { Category } from '../types/quiz';

interface CategoryCardProps {
  category: Category;
  onSelect: (categoryId: string) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onSelect }) => {
  return (
    <div 
      className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 border border-gray-100"
      onClick={() => onSelect(category.id)}
    >
      <div className="flex items-center mb-4">
        <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center text-2xl mr-4`}>
          {category.icon}
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">{category.name}</h3>
          <p className="text-sm text-gray-600">{category.totalQuestions} Questions</p>
        </div>
      </div>
      <p className="text-gray-600 mb-4">{category.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Duration: {Math.ceil(category.totalQuestions * 1.5)} min</span>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
          Start Quiz
        </button>
      </div>
    </div>
  );
};