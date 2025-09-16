
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Welcome: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
            <div className="flex justify-center items-center mb-4">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{t.welcomeTitle}</h2>
            <p className="text-gray-600 dark:text-gray-300">
                {t.welcomeMessage}
            </p>
        </div>
    );
};

export default Welcome;