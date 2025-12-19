import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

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
  ingredients: { item: string; checked: boolean }[];
  instructions: {
    step: number;
    title: string;
    description: string;
    image?: string;
    timer: number;
  }[];
  created_at: string;
};

export type UserPreferences = {
  id: string;
  user_id: string;
  dietary_preference: 'vegan' | 'omnivore';
  preferred_units: 'metric' | 'imperial';
  allergies: string[];
  intolerances: string[];
  has_completed_setup: boolean;
  created_at: string;
  updated_at: string;
};

export type MealPlan = {
  id: string;
  user_id: string;
  recipe_id: string;
  planned_date: string;
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  created_at: string;
};
