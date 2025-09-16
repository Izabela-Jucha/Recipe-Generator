
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'pl' : 'en');
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500 mr-3" viewBox="0 0 20 20" fill="currentColor">
            <path d="M11 17a1 1 0 001.447.894l4-2A1 1 0 0017 15V5a1 1 0 00-1.447-.894l-4 2A1 1 0 0011 7v10zM4 17a1 1 0 001.447.894l4-2A1 1 0 0010 15V5a1 1 0 00-1.447-.894l-4 2A1 1 0 004 7v10z" />
            </svg>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            {t.headerTitle}<span className="text-blue-500">{t.headerTitleSpan}</span>
            </h1>
        </div>

        <div className="flex items-center">
          <span className={`px-2 font-semibold ${language === 'en' ? 'text-blue-500' : 'text-gray-500 dark:text-gray-400'}`}>EN</span>
            <label htmlFor="language-toggle" className="relative inline-flex items-center cursor-pointer mx-1">
                <input type="checkbox" id="language-toggle" className="sr-only peer" checked={language === 'pl'} onChange={toggleLanguage} />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          <span className={`px-2 font-semibold ${language === 'pl' ? 'text-blue-500' : 'text-gray-500 dark:text-gray-400'}`}>PL</span>
        </div>

      </div>
    </header>
  );
};

export default Header;