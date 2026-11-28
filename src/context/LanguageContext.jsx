import { createContext, useContext, useState } from 'react';
import { getStorageItem, setStorageItem } from '../utils/storage';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() =>
    getStorageItem('kisansetu_lang', 'en')
  );

  const setLanguage = (lang) => {
    setLanguageState(lang);
    setStorageItem('kisansetu_lang', lang);
  };

  const value = {
    language,
    setLanguage,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
