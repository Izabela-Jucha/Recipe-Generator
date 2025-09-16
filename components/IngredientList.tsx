
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface IngredientListProps {
  ingredients: string[];
  onRemoveIngredient: (index: number) => void;
}

const IngredientList: React.FC<IngredientListProps> = ({ ingredients, onRemoveIngredient }) => {
  const { t } = useLanguage();
  if (ingredients.length === 0) {
    return <p className="text-center text-gray-500 dark:text-gray-400 py-4">{t.noIngredients}</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {ingredients.map((ingredient, index) => (
        <div
          key={index}
          className="flex items-center bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium px-3 py-1.5 rounded-full"
        >
          <span className="capitalize">{ingredient}</span>
          <button
            onClick={() => onRemoveIngredient(index)}
            className="ml-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors duration-200"
            aria-label={`Remove ${ingredient}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
};

export default IngredientList;