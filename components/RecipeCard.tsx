
import React from 'react';
import type { Recipe } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  const { t } = useLanguage();
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-[1.02]">
      <div className="p-6">
        <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">{recipe.recipeName}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{recipe.description}</p>
        
        <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-700 dark:text-gray-200">
            <div className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.415L11 9.586V6z" clipRule="evenodd" /></svg><b>{t.recipePrep}:</b> {recipe.prepTime}</div>
            <div className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 2zM10 15a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 15zM10 7a3 3 0 100 6 3 3 0 000-6z" /><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-1.5 1.5a1 1 0 01-1.414-1.414l1.5-1.5a1 1 0 011.414 0zM5.293 3.293a1 1 0 011.414 0l1.5 1.5a1 1 0 01-1.414 1.414l-1.5-1.5a1 1 0 010-1.414zM14.707 14.707a1 1 0 01-1.414 0l-1.5-1.5a1 1 0 111.414-1.414l1.5 1.5a1 1 0 010 1.414zM3.293 12.707a1 1 0 010-1.414l1.5-1.5a1 1 0 111.414 1.414l-1.5 1.5a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg><b>{t.recipeCook}:</b> {recipe.cookTime}</div>
            <div className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" /></svg><b>{t.recipeServes}:</b> {recipe.servings}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white border-b-2 border-blue-200 dark:border-blue-800 pb-1">{t.recipeIngredients}</h4>
            <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-300">
              {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white border-b-2 border-blue-200 dark:border-blue-800 pb-1">{t.recipeInstructions}</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-300">
              {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;