import { useEffect, useState } from 'react';
import { getLanguage } from '@/lib/preferencesService';
import { getTranslations, LanguageCode, Translations } from '@/lib/translations';

// Ensure we always have a valid translations object
const getInitialTranslations = (): Translations => {
  try {
    return getTranslations('es');
  } catch (error) {
    console.error('Error loading initial translations:', error);
    // Return a minimal fallback object
    return {} as Translations;
  }
};

export const useTranslation = () => {
  const [language, setLanguage] = useState<LanguageCode>('es');
  const [translations, setTranslations] = useState<Translations>(getInitialTranslations());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    try {
      const savedLanguage = await getLanguage();
      if (savedLanguage) {
        const lang: LanguageCode = (savedLanguage as LanguageCode) || 'es';
        setLanguage(lang);
        const newTranslations = getTranslations(lang);
        setTranslations(newTranslations);
      } else {
        // Use default Spanish translations
        const defaultTranslations = getTranslations('es');
        setTranslations(defaultTranslations);
      }
    } catch (error) {
      console.error('Error loading language:', error);
      // Fallback to Spanish
      setLanguage('es');
      try {
        setTranslations(getTranslations('es'));
      } catch (fallbackError) {
        console.error('Error loading fallback translations:', fallbackError);
      }
    } finally {
      setLoading(false);
    }
  };

  const changeLanguage = async (newLanguage: LanguageCode) => {
    try {
      setLanguage(newLanguage);
      const newTranslations = getTranslations(newLanguage);
      setTranslations(newTranslations);
    } catch (error) {
      console.error('Error changing language:', error);
    }
  };

  return {
    t: translations,
    language,
    changeLanguage,
    loading,
  };
};

