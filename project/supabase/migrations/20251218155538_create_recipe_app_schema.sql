/*
  # Holiday Recipe App Schema

  ## Overview
  This migration creates the complete database schema for a Christmas-themed recipe mobile app.

  ## New Tables
  
  ### `user_preferences`
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, foreign key) - References auth.users
  - `dietary_preference` (text) - 'vegan' or 'omnivore'
  - `preferred_units` (text) - 'metric' or 'imperial'
  - `allergies` (text[]) - Array of allergen names
  - `intolerances` (text[]) - Array of intolerance names
  - `has_completed_setup` (boolean) - Tracks if user completed initial configuration
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `recipes`
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Recipe name
  - `description` (text) - Recipe description
  - `image_url` (text) - URL to recipe image
  - `cooking_time` (integer) - Time in minutes
  - `difficulty` (text) - 'easy', 'medium', 'hard'
  - `calories` (integer) - Calorie count
  - `rating` (decimal) - Average rating (0-5)
  - `review_count` (integer) - Number of reviews
  - `category` (text) - Recipe category
  - `is_vegan` (boolean) - Whether recipe is vegan
  - `tags` (text[]) - Array of tags
  - `holiday_trivia` (text) - Holiday-related trivia
  - `festive_tip` (text) - Festive cooking tip
  - `ingredients` (jsonb) - Array of ingredient objects
  - `instructions` (jsonb) - Array of instruction steps
  - `created_at` (timestamptz) - Creation timestamp

  ### `user_favorites`
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, foreign key) - References auth.users
  - `recipe_id` (uuid, foreign key) - References recipes
  - `created_at` (timestamptz) - Creation timestamp

  ### `meal_plans`
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, foreign key) - References auth.users
  - `recipe_id` (uuid, foreign key) - References recipes
  - `planned_date` (date) - Date for the meal
  - `meal_type` (text) - 'breakfast', 'lunch', 'dinner', 'snack'
  - `created_at` (timestamptz) - Creation timestamp

  ## Security
  - Enable RLS on all tables
  - Add policies for authenticated users to manage their own data
  - Recipes table is readable by all authenticated users
*/

-- Create user_preferences table
CREATE TABLE IF NOT EXISTS user_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  dietary_preference text NOT NULL DEFAULT 'omnivore',
  preferred_units text NOT NULL DEFAULT 'metric',
  allergies text[] DEFAULT '{}',
  intolerances text[] DEFAULT '{}',
  has_completed_setup boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own preferences"
  ON user_preferences FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own preferences"
  ON user_preferences FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own preferences"
  ON user_preferences FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create recipes table
CREATE TABLE IF NOT EXISTS recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  cooking_time integer NOT NULL,
  difficulty text NOT NULL,
  calories integer DEFAULT 0,
  rating decimal(2,1) DEFAULT 0.0,
  review_count integer DEFAULT 0,
  category text NOT NULL,
  is_vegan boolean DEFAULT false,
  tags text[] DEFAULT '{}',
  holiday_trivia text,
  festive_tip text,
  ingredients jsonb NOT NULL DEFAULT '[]',
  instructions jsonb NOT NULL DEFAULT '[]',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view recipes"
  ON recipes FOR SELECT
  TO authenticated
  USING (true);

-- Create user_favorites table
CREATE TABLE IF NOT EXISTS user_favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  recipe_id uuid REFERENCES recipes(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, recipe_id)
);

ALTER TABLE user_favorites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own favorites"
  ON user_favorites FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own favorites"
  ON user_favorites FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorites"
  ON user_favorites FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create meal_plans table
CREATE TABLE IF NOT EXISTS meal_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  recipe_id uuid REFERENCES recipes(id) ON DELETE CASCADE NOT NULL,
  planned_date date NOT NULL,
  meal_type text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE meal_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own meal plans"
  ON meal_plans FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own meal plans"
  ON meal_plans FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own meal plans"
  ON meal_plans FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own meal plans"
  ON meal_plans FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Insert sample recipes
INSERT INTO recipes (name, description, image_url, cooking_time, difficulty, calories, rating, review_count, category, is_vegan, tags, holiday_trivia, festive_tip, ingredients, instructions) VALUES
('Spicy Pumpkin Soup', 'A warming bowl of spiced pumpkin soup perfect for winter evenings', 'https://images.pexels.com/photos/1703272/pexels-photo-1703272.jpeg', 30, 'easy', 280, 4.8, 124, 'soup', true, ARRAY['pumpkin', 'soup', 'vegan', 'holiday'], 'Pumpkin soup has been a holiday staple since colonial times!', 'Add a swirl of coconut cream for extra richness', '[{"item": "1 large pumpkin, cubed", "checked": false}, {"item": "2 cups vegetable broth", "checked": false}, {"item": "1 onion, diced", "checked": false}, {"item": "2 cloves garlic", "checked": false}, {"item": "1 tsp cumin", "checked": false}]'::jsonb, '[{"step": 1, "title": "Prepare vegetables", "description": "Dice the onion and mince garlic. Cube the pumpkin into even pieces.", "image": "https://images.pexels.com/photos/1703272/pexels-photo-1703272.jpeg", "timer": 0}, {"step": 2, "title": "Sauté aromatics", "description": "Heat oil in a large pot. Sauté onion until translucent, then add garlic.", "image": "", "timer": 300}, {"step": 3, "title": "Simmer soup", "description": "Add pumpkin and broth. Simmer until pumpkin is tender.", "image": "", "timer": 1200}]'::jsonb),

('Garlic Butter Steak', 'Juicy steak with herb-infused garlic butter', 'https://images.pexels.com/photos/3997609/pexels-photo-3997609.jpeg', 45, 'medium', 520, 4.9, 89, 'dinner', false, ARRAY['steak', 'meat', 'main-course'], 'Steak has been the centerpiece of holiday feasts for centuries!', 'Let the steak rest for 5 minutes before slicing for maximum juiciness', '[{"item": "2 ribeye steaks", "checked": false}, {"item": "4 tbsp butter", "checked": false}, {"item": "4 cloves garlic, minced", "checked": false}, {"item": "Fresh rosemary", "checked": false}, {"item": "Salt and pepper", "checked": false}]'::jsonb, '[{"step": 1, "title": "Prepare the steaks", "description": "Season steaks generously with salt and pepper. Let sit at room temperature.", "image": "", "timer": 0}, {"step": 2, "title": "Sear the steaks", "description": "Heat a cast iron pan. Sear steaks for 4 minutes each side.", "image": "https://images.pexels.com/photos/3997609/pexels-photo-3997609.jpeg", "timer": 480}, {"step": 3, "title": "Make garlic butter", "description": "Add butter, garlic, and rosemary. Baste steaks continuously.", "image": "", "timer": 180}]'::jsonb),

('Vegan Chocolate Tart', 'Rich and decadent chocolate tart with berry topping', 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg', 60, 'hard', 380, 4.7, 156, 'dessert', true, ARRAY['chocolate', 'dessert', 'vegan'], 'Chocolate desserts became popular during Victorian Christmas celebrations!', 'Chill the tart overnight for the best texture', '[{"item": "2 cups almond flour", "checked": false}, {"item": "1/2 cup cocoa powder", "checked": false}, {"item": "1/4 cup maple syrup", "checked": false}, {"item": "1 cup dark chocolate", "checked": false}, {"item": "1 cup coconut cream", "checked": false}, {"item": "Fresh berries", "checked": false}]'::jsonb, '[{"step": 1, "title": "Make the crust", "description": "Mix almond flour with maple syrup. Press into tart pan.", "image": "", "timer": 0}, {"step": 2, "title": "Prepare filling", "description": "Melt chocolate with coconut cream. Stir until smooth.", "image": "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg", "timer": 300}, {"step": 3, "title": "Chill and serve", "description": "Pour filling into crust. Refrigerate for 4 hours. Top with berries.", "image": "", "timer": 14400}]'::jsonb),

('Classic Roast Turkey', 'Traditional centerpiece with savory herb stuffing & cranberry sauce', 'https://images.pexels.com/photos/3535383/pexels-photo-3535383.jpeg', 120, 'medium', 450, 4.9, 234, 'dinner', false, ARRAY['turkey', 'christmas', 'main-course'], 'Roast turkey became the Christmas standard in England during the 16th century!', 'Baste every 30 minutes for golden, crispy skin', '[{"item": "1 whole turkey (12-14 lbs)", "checked": false}, {"item": "4 cups bread stuffing", "checked": false}, {"item": "1/2 cup butter", "checked": false}, {"item": "Fresh herbs (thyme, rosemary, sage)", "checked": false}, {"item": "1 cup cranberry sauce", "checked": false}]'::jsonb, '[{"step": 1, "title": "Prepare turkey", "description": "Remove giblets, pat dry, and season inside and out with salt, pepper, and herbs.", "image": "", "timer": 0}, {"step": 2, "title": "Stuff and truss", "description": "Fill cavity with stuffing. Tie legs together and tuck wings under.", "image": "", "timer": 0}, {"step": 3, "title": "Roast", "description": "Roast at 325°F, basting every 30 minutes until internal temp reaches 165°F.", "image": "https://images.pexels.com/photos/3535383/pexels-photo-3535383.jpeg", "timer": 7200}]'::jsonb),

('Winter Berry Bowl', 'Packed with healthy antioxidants to keep you energized', 'https://images.pexels.com/photos/1120581/pexels-photo-1120581.jpeg', 10, 'easy', 220, 4.8, 98, 'breakfast', true, ARRAY['berries', 'healthy', 'vegan'], 'Berries were traditionally used in Christmas wreaths before becoming a holiday food!', 'Use frozen berries when fresh ones are not in season', '[{"item": "1 cup mixed berries", "checked": false}, {"item": "1/2 cup granola", "checked": false}, {"item": "1 cup coconut yogurt", "checked": false}, {"item": "2 tbsp chia seeds", "checked": false}, {"item": "Honey drizzle", "checked": false}]'::jsonb, '[{"step": 1, "title": "Layer ingredients", "description": "Start with yogurt at the bottom of the bowl.", "image": "", "timer": 0}, {"step": 2, "title": "Add toppings", "description": "Top with berries, granola, and chia seeds.", "image": "https://images.pexels.com/photos/1120581/pexels-photo-1120581.jpeg", "timer": 0}, {"step": 3, "title": "Finish", "description": "Drizzle with honey and serve immediately.", "image": "", "timer": 0}]'::jsonb),

('Classic Hot Cocoa', 'Rich chocolate milk with mounds of marshmallows', 'https://images.pexels.com/photos/3807630/pexels-photo-3807630.jpeg', 15, 'easy', 320, 5.0, 312, 'drinks', false, ARRAY['chocolate', 'drink', 'winter'], 'Hot chocolate was served at royal Christmas celebrations in 17th century Europe!', 'Add a pinch of cinnamon for extra warmth', '[{"item": "2 cups whole milk", "checked": false}, {"item": "1/4 cup cocoa powder", "checked": false}, {"item": "3 tbsp sugar", "checked": false}, {"item": "1/4 cup dark chocolate chips", "checked": false}, {"item": "Marshmallows", "checked": false}, {"item": "Whipped cream", "checked": false}]'::jsonb, '[{"step": 1, "title": "Heat milk", "description": "Warm milk in a saucepan over medium heat. Do not boil.", "image": "", "timer": 300}, {"step": 2, "title": "Mix chocolate", "description": "Whisk in cocoa powder, sugar, and chocolate chips until smooth.", "image": "https://images.pexels.com/photos/3807630/pexels-photo-3807630.jpeg", "timer": 300}, {"step": 3, "title": "Serve", "description": "Pour into mugs and top with marshmallows and whipped cream.", "image": "", "timer": 0}]'::jsonb),

('Spicy Basil Chicken', 'A classic Thai street food dish. Pad Krapow Gai is quick, spicy, and incredibly aromatic with fresh holy basil. Perfect for a cozy holiday dinner.', 'https://images.pexels.com/photos/2673353/pexels-photo-2673353.jpeg', 20, 'medium', 650, 4.8, 432, 'dinner', false, ARRAY['chicken', 'thai', 'spicy'], 'Holy basil, known as "Tulsi" is sacred in many cultures. During holidays it adds a peppery-like warmth perfect for cold nights.', 'Don''t overcrowd your wok! Cook chicken in batches to ensure a nice sear. This intensifies flavor and adds delightful charred joy.', '[{"item": "500g Chicken Breast, minced", "checked": false}, {"item": "2 tbsp Soy Sauce", "checked": false}, {"item": "1 tbsp Chili Paste", "checked": false}, {"item": "1 cup Fresh Basil Leaves", "checked": false}, {"item": "2 cloves Garlic, minced", "checked": false}]'::jsonb, '[{"step": 1, "title": "Prepare the aromatics", "description": "Finely chop the garlic and bird''s eye chilies. If you have a mortar and pestle, pound them into a coarse paste to release the oils.", "image": "https://images.pexels.com/photos/4198879/pexels-photo-4198879.jpeg", "timer": 0}, {"step": 2, "title": "Sear the chicken", "description": "Heat oil in a wok over high heat. Add the garlic-chili paste and stir-fry for 30 seconds until fragrant. Add chicken and stir-fry until cooked through.", "image": "https://images.pexels.com/photos/2673353/pexels-photo-2673353.jpeg", "timer": 300}, {"step": 3, "title": "Add basil and serve", "description": "Turn off the heat. Add the holy basil leaves and toss until wilted. The residual heat is enough to cook the basil perfectly.", "image": "", "timer": 0}]'::jsonb);
