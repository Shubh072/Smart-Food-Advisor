-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS pg_trgm;   -- For fuzzy food name search

-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  is_active BOOLEAN DEFAULT TRUE
);

-- User goals
CREATE TABLE goals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  daily_calories INTEGER DEFAULT 2000,
  protein_g DECIMAL(6,1) DEFAULT 50.0,
  carbs_g DECIMAL(6,1) DEFAULT 250.0,
  fat_g DECIMAL(6,1) DEFAULT 65.0,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Nutrition data (cached from external APIs)
CREATE TABLE nutrition_data (
  food_id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  calories_per_100g DECIMAL(7,1) NOT NULL,
  protein_g DECIMAL(6,1), carbs_g DECIMAL(6,1),
  fat_g DECIMAL(6,1), fiber_g DECIMAL(6,1), sugar_g DECIMAL(6,1),
  barcode VARCHAR(30),
  source VARCHAR(20) DEFAULT 'usda',
  name_vector TSVECTOR GENERATED ALWAYS AS (to_tsvector('english', name)) STORED
);
CREATE INDEX idx_nutrition_name_gin ON nutrition_data USING GIN(name_vector);
CREATE INDEX idx_nutrition_barcode ON nutrition_data(barcode) WHERE barcode IS NOT NULL;

-- Meals
CREATE TABLE meals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  logged_at TIMESTAMPTZ DEFAULT NOW(),
  meal_type VARCHAR(20) CHECK (meal_type IN ('breakfast','lunch','dinner','snack')),
  notes TEXT,
  total_calories DECIMAL(7,1) DEFAULT 0
);
CREATE INDEX idx_meals_user_date ON meals(user_id, logged_at DESC);

-- Meal food items
CREATE TABLE meal_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meal_id UUID REFERENCES meals(id) ON DELETE CASCADE,
  food_id VARCHAR(50) REFERENCES nutrition_data(food_id),
  quantity_g DECIMAL(7,1) NOT NULL,
  calories DECIMAL(7,1) NOT NULL
);
