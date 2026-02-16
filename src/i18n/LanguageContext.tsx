/**
 * Language Context
 * 
 * React Context for managing language state throughout the app.
 */

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Language, translations, Translations, elementTranslations, animalNameTranslations, formatString } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  translateElement: (element: string) => string;
  translateAnimalName: (name: string) => string;
  formatText: (template: string, values: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const translateElement = useCallback((element: string): string => {
    return elementTranslations[language][element] || element;
  }, [language]);

  const translateAnimalName = useCallback((name: string): string => {
    return animalNameTranslations[language][name] || name;
  }, [language]);

  const formatText = useCallback((template: string, values: Record<string, string | number>): string => {
    return formatString(template, values);
  }, []);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
    translateElement,
    translateAnimalName,
    formatText,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export { Language };
