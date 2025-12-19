import AsyncStorage from '@react-native-async-storage/async-storage';
import { Recipe } from './recipeService';

const FAVORITES_KEY = '@recipe_app_favorites';

export const getFavorites = async (): Promise<string[]> => {
  try {
    const favoritesJson = await AsyncStorage.getItem(FAVORITES_KEY);
    if (favoritesJson) {
      return JSON.parse(favoritesJson);
    }
    return [];
  } catch (error) {
    console.error('Error loading favorites:', error);
    return [];
  }
};

export const addFavorite = async (recipeId: string): Promise<void> => {
  try {
    const favorites = await getFavorites();
    if (!favorites.includes(recipeId)) {
      favorites.push(recipeId);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  } catch (error) {
    console.error('Error adding favorite:', error);
  }
};

export const removeFavorite = async (recipeId: string): Promise<void> => {
  try {
    const favorites = await getFavorites();
    const updatedFavorites = favorites.filter((id) => id !== recipeId);
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
  } catch (error) {
    console.error('Error removing favorite:', error);
  }
};

export const isFavorite = async (recipeId: string): Promise<boolean> => {
  try {
    const favorites = await getFavorites();
    return favorites.includes(recipeId);
  } catch (error) {
    console.error('Error checking favorite:', error);
    return false;
  }
};

export const getFavoriteRecipes = async (allRecipes: Recipe[]): Promise<Recipe[]> => {
  try {
    const favoriteIds = await getFavorites();
    return allRecipes.filter((recipe) => favoriteIds.includes(recipe.id));
  } catch (error) {
    console.error('Error getting favorite recipes:', error);
    return [];
  }
};

export const clearAllFavorites = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(FAVORITES_KEY);
  } catch (error) {
    console.error('Error clearing favorites:', error);
  }
};

