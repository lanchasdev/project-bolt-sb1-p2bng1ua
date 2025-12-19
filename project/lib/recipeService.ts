import recipesData from '../data/recipes.json';

export type Recipe = {
  id: string;
  name: string;
  description: string;
  image_url: string;
  cooking_time: number;
  difficulty: string;
  calories: number;
  rating: number;
  review_count: number;
  category: string;
  is_vegan: boolean;
  tags: string[];
  holiday_trivia?: string;
  festive_tip?: string;
  ingredients: string[];
  instructions: {
    step: number;
    title: string;
    description: string;
    image?: string;
    timer: number;
  }[];
};

const recipes: Recipe[] = recipesData.recipes;

export const getAllRecipes = (): Recipe[] => {
  return recipes;
};

export const getRecipeById = (id: string): Recipe | undefined => {
  return recipes.find((recipe) => recipe.id === id);
};

export const getRecipesByCategory = (category: string): Recipe[] => {
  if (category.toLowerCase() === 'all') return recipes;
  return recipes.filter((recipe) => recipe.category === category.toLowerCase());
};

export const searchRecipes = (query: string): Recipe[] => {
  const lowerQuery = query.toLowerCase();
  return recipes.filter(
    (recipe) =>
      recipe.name.toLowerCase().includes(lowerQuery) ||
      recipe.description.toLowerCase().includes(lowerQuery) ||
      recipe.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
};

export const filterRecipes = (filters: {
  category?: string;
  difficulty?: string;
  maxTime?: number;
  veganOnly?: boolean;
  searchQuery?: string;
}): Recipe[] => {
  let filtered = recipes;

  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (recipe) =>
        recipe.name.toLowerCase().includes(query) ||
        recipe.ingredients.some((ing) => ing.toLowerCase().includes(query))
    );
  }

  if (filters.category && filters.category !== 'All') {
    filtered = filtered.filter((recipe) => recipe.category === filters.category.toLowerCase());
  }

  if (filters.difficulty && filters.difficulty !== 'All') {
    filtered = filtered.filter(
      (recipe) => recipe.difficulty === filters.difficulty.toLowerCase()
    );
  }

  if (filters.maxTime && filters.maxTime > 0) {
    filtered = filtered.filter((recipe) => recipe.cooking_time <= filters.maxTime);
  }

  if (filters.veganOnly) {
    filtered = filtered.filter((recipe) => recipe.is_vegan);
  }

  return filtered;
};

export const getTrendingRecipes = (limit: number = 3): Recipe[] => {
  return [...recipes]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};

export const getFeaturedRecipes = (limit: number = 4): Recipe[] => {
  return recipes.slice(0, limit);
};
