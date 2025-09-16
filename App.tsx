
import React, { useState, useCallback } from 'react';
import type { Recipe } from './types';
import { generateRecipes } from './services/geminiService';
import Header from './components/Header';
import IngredientInput from './components/IngredientInput';
import IngredientList from './components/IngredientList';
import RecipeCard from './components/RecipeCard';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import Welcome from './components/Welcome';
import Footer from './components/Footer';
import { useLanguage } from './contexts/LanguageContext';

const App: React.FC = () => {
  const { language, t } = useLanguage();
  const [ingredients, setIngredients] = useState<string[]>(['flour', 'sugar', 'eggs']);
  const [recipes, setRecipes] = useState<Recipe[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const addIngredient = useCallback((ingredient: string) => {
    const trimmedIngredient = ingredient.trim().toLowerCase();
    if (trimmedIngredient && !ingredients.includes(trimmedIngredient)) {
      setIngredients(prev => [...prev, trimmedIngredient]);
    }
  }, [ingredients]);

  const removeIngredient = useCallback((indexToRemove: number) => {
    setIngredients(prev => prev.filter((_, index) => index !== indexToRemove));
  }, []);

  const handleGenerateRecipes = async () => {
    if (ingredients.length === 0) {
      setError(t.errorMessageDefault);
      return;
    }
    setIsLoading(true);
    setError(null);
    setRecipes(null);
    try {
      const result = await generateRecipes(ingredients, language);
      if (result) {
        setRecipes(result);
      } else {
        setError("Could not generate recipes. The model might be unavailable or returned an unexpected format.");
      }
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 dark:text-gray-200">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Ingredients */}
          <div className="lg:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg h-fit">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t.ingredientsTitle}</h2>
            <IngredientInput onAddIngredient={addIngredient} />
            <IngredientList ingredients={ingredients} onRemoveIngredient={removeIngredient} />
            {ingredients.length > 0 && (
              <button
                onClick={handleGenerateRecipes}
                disabled={isLoading}
                className="w-full mt-6 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 dark:disabled:bg-blue-800 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center shadow-md disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader />
                    {t.generatingButton}
                  </>
                ) : (
                  t.generateButton
                )}
              </button>
            )}
          </div>

          {/* Right Column: Recipes */}
          <div className="lg:col-span-2">
            {isLoading && (
              <div className="flex justify-center items-center h-full">
                 <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                    <Loader size="lg" />
                    <p className="text-lg font-semibold mt-4 text-gray-700 dark:text-gray-300">{t.loaderMessage}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.loaderSubMessage}</p>
                </div>
              </div>
            )}
            {error && <ErrorMessage message={error} />}
            {!isLoading && !error && recipes && (
              <div className="space-y-6">
                {recipes.map((recipe, index) => (
                  <RecipeCard key={index} recipe={recipe} />
                ))}
              </div>
            )}
            {!isLoading && !error && !recipes && <Welcome />}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;