import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFERENCES_KEY = '@recipe_app_preferences';
const LANGUAGE_KEY = '@recipe_app_language';
const HAS_COMPLETED_SETUP_KEY = '@recipe_app_has_completed_setup';
const FAVORITES_KEY = '@recipe_app_favorites'; // Importada para borrado completo

export interface UserPreferences {
  dietary_preference: 'vegan' | 'omnivore';
  preferred_units: 'metric' | 'imperial';
  allergies: string[];
  intolerances: string[];
}

export const savePreferences = async (preferences: UserPreferences): Promise<void> => {
  try {
    await AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
  } catch (error) {
    console.error('Error saving preferences:', error);
  }
};

export const getPreferences = async (): Promise<UserPreferences | null> => {
  try {
    const preferencesJson = await AsyncStorage.getItem(PREFERENCES_KEY);
    if (preferencesJson) {
      return JSON.parse(preferencesJson);
    }
    return null;
  } catch (error) {
    console.error('Error loading preferences:', error);
    return null;
  }
};

export const saveLanguage = async (languageCode: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(LANGUAGE_KEY, languageCode);
  } catch (error) {
    console.error('Error saving language:', error);
  }
};

export const getLanguage = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(LANGUAGE_KEY);
  } catch (error) {
    console.error('Error loading language:', error);
    return null;
  }
};

export const setHasCompletedSetup = async (completed: boolean): Promise<void> => {
  try {
    await AsyncStorage.setItem(HAS_COMPLETED_SETUP_KEY, JSON.stringify(completed));
  } catch (error) {
    console.error('Error saving setup status:', error);
  }
};

export const hasCompletedSetup = async (): Promise<boolean> => {
  try {
    const value = await AsyncStorage.getItem(HAS_COMPLETED_SETUP_KEY);
    // Retornar false si no existe, es null, o no es 'true'
    if (!value || value === 'null' || value === 'undefined') {
      return false;
    }
    // Intentar parsear si es un JSON boolean
    try {
      const parsed = JSON.parse(value);
      return parsed === true;
    } catch {
      // Si no es JSON, comparar directamente
      return value === 'true';
    }
  } catch (error) {
    console.error('Error checking setup status:', error);
    // En caso de error, asumir que NO está configurado (más seguro)
    return false;
  }
};

export const clearAllData = async (): Promise<void> => {
  try {
    // Borrar TODAS las claves relacionadas con la app para reiniciar completamente
    // Esto incluye: preferencias, idioma, estado de setup, y favoritos
    await AsyncStorage.multiRemove([
      PREFERENCES_KEY,
      LANGUAGE_KEY,
      HAS_COMPLETED_SETUP_KEY,
      FAVORITES_KEY,
    ]);
    
    // Verificar que realmente se borraron
    const keys = [
      PREFERENCES_KEY,
      LANGUAGE_KEY,
      HAS_COMPLETED_SETUP_KEY,
      FAVORITES_KEY,
    ];
    
    for (const key of keys) {
      const value = await AsyncStorage.getItem(key);
      if (value !== null) {
        // Si aún existe, intentar borrarlo individualmente
        await AsyncStorage.removeItem(key);
      }
    }
  } catch (error) {
    console.error('Error clearing all data:', error);
    // No lanzar el error, solo loggearlo para que la app pueda continuar
  }
};

