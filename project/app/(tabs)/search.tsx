import { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Search as SearchIcon, X, SlidersHorizontal, Clock } from 'lucide-react-native';
import { filterRecipes, Recipe } from '@/lib/recipeService';
import { useTranslation } from '@/hooks/useTranslation';

export default function SearchTab() {
  const router = useRouter();
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedTime, setSelectedTime] = useState(0);
  const [veganOnly, setVeganOnly] = useState(false);
  
  const CATEGORIES = useMemo(() => [
    { key: 'all', label: t.all },
    { key: 'appetizers', label: t.appetizers },
    { key: 'soups', label: t.soups },
    { key: 'salads', label: t.salads },
    { key: 'mainCourse', label: t.mainCourse },
    { key: 'desserts', label: t.desserts },
    { key: 'drinks', label: t.drinks },
    { key: 'snacks', label: t.snacks },
  ], [t]);

  const DIFFICULTY_LEVELS = useMemo(() => [
    { key: 'all', label: t.all },
    { key: 'easy', label: t.easy },
    { key: 'medium', label: t.medium },
    { key: 'hard', label: t.hard },
  ], [t]);

  const COOKING_TIME = useMemo(() => [
    { label: t.all, value: 0 },
    { label: t.under15min, value: 15 },
    { label: t.under30min, value: 30 },
    { label: t.under1hour, value: 60 },
  ], [t]);

  useEffect(() => {
    loadRecipes();
  }, [selectedCategory, selectedDifficulty, selectedTime, veganOnly, searchQuery]);

  const loadRecipes = () => {
    const categoryMap: Record<string, string> = {
      'all': 'All',
      'appetizers': 'Appetizers',
      'soups': 'Soups',
      'salads': 'Salads',
      'mainCourse': 'Main Course',
      'desserts': 'Desserts',
      'drinks': 'Drinks',
      'snacks': 'Snacks',
    };
    const difficultyMap: Record<string, string> = {
      'all': 'All',
      'easy': 'Easy',
      'medium': 'Medium',
      'hard': 'Hard',
    };
    
    const filtered = filterRecipes({
      category: categoryMap[selectedCategory] || selectedCategory,
      difficulty: difficultyMap[selectedDifficulty] || selectedDifficulty,
      maxTime: selectedTime,
      veganOnly: veganOnly,
      searchQuery: searchQuery,
    });
    setRecipes(filtered);
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedDifficulty('all');
    setSelectedTime(0);
    setVeganOnly(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t.searchRecipes}</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <SearchIcon size={20} color="#6b7280" />
          <TextInput
            placeholder={t.searchByNameIngredient}
            placeholderTextColor="#6b7280"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X size={20} color="#6b7280" />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity
          style={[styles.filterButton, showFilters && styles.filterButtonActive]}
          onPress={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal size={20} color="#ffffff" />
        </TouchableOpacity>
      </View>

      {showFilters && (
        <View style={styles.filtersContainer}>
          <View style={styles.filterHeader}>
            <Text style={styles.filterTitle}>{t.filters}</Text>
            <TouchableOpacity onPress={clearFilters}>
              <Text style={styles.clearText}>{t.clearAll}</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.filterLabel}>{t.category}</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScroll}
            contentContainerStyle={styles.filterScrollContent}>
            {CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category.key}
                style={[
                  styles.filterChip,
                  selectedCategory === category.key && styles.filterChipActive,
                ]}
                onPress={() => setSelectedCategory(category.key)}>
                <Text
                  style={[
                    styles.filterChipText,
                    selectedCategory === category.key && styles.filterChipTextActive,
                  ]}>
                  {category.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.filterLabel}>{t.difficulty}</Text>
          <View style={styles.filterRow}>
            {DIFFICULTY_LEVELS.map((level) => (
              <TouchableOpacity
                key={level.key}
                style={[
                  styles.filterButton2,
                  selectedDifficulty === level.key && styles.filterButton2Active,
                ]}
                onPress={() => setSelectedDifficulty(level.key)}>
                <Text
                  style={[
                    styles.filterButton2Text,
                    selectedDifficulty === level.key && styles.filterButton2TextActive,
                  ]}>
                  {level.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.filterLabel}>{t.cookingTime}</Text>
          <View style={styles.filterRow}>
            {COOKING_TIME.map((time) => (
              <TouchableOpacity
                key={time.label}
                style={[
                  styles.filterButton2,
                  selectedTime === time.value && styles.filterButton2Active,
                ]}
                onPress={() => setSelectedTime(time.value)}>
                <Text
                  style={[
                    styles.filterButton2Text,
                    selectedTime === time.value && styles.filterButton2TextActive,
                  ]}>
                  {time.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={styles.veganToggle}
            onPress={() => setVeganOnly(!veganOnly)}>
            <View style={[styles.checkbox, veganOnly && styles.checkboxChecked]}>
              {veganOnly && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.veganText}>{t.veganRecipesOnly}</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.resultsText}>{recipes.length} {t.recipesFound}</Text>

        <View style={styles.recipeGrid}>
          {recipes.map((recipe) => (
            <Pressable
              key={recipe.id}
              style={styles.recipeCard}
              onPress={() => router.push(`/recipe/${recipe.id}`)}>
              <Image source={{ uri: recipe.image_url }} style={styles.recipeImage} />
              <View style={styles.recipeBadge}>
                <Clock size={12} color="#ffffff" />
                        <Text style={styles.recipeBadgeText}>{recipe.cooking_time}{t.minutes}</Text>
              </View>
              {recipe.is_vegan && (
                <View style={styles.veganBadge}>
                  <Text style={styles.veganBadgeText}>🌱 VEGAN</Text>
                </View>
              )}
              <View style={styles.recipeInfo}>
                <Text style={styles.recipeName}>{recipe.name}</Text>
                <View style={styles.ratingRow}>
                  <Text style={styles.ratingIcon}>⭐</Text>
                  <Text style={styles.ratingText}>{recipe.rating}</Text>
                  <Text style={styles.recipeDifficulty}>
                    • {recipe.difficulty.charAt(0).toUpperCase() + recipe.difficulty.slice(1)}
                  </Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 16,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    paddingHorizontal: 16,
    height: 50,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 16,
    height: '100%',
  },
  filterButton: {
    width: 50,
    height: 50,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterButtonActive: {
    backgroundColor: '#dc2626',
  },
  filtersContainer: {
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  clearText: {
    fontSize: 14,
    color: '#dc2626',
    fontWeight: '600',
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
    marginTop: 12,
    marginBottom: 8,
    letterSpacing: 1,
  },
  filterScroll: {
    marginBottom: 8,
  },
  filterScrollContent: {
    gap: 8,
  },
  filterChip: {
    backgroundColor: '#2d2d2d',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#374151',
  },
  filterChipActive: {
    backgroundColor: '#dc2626',
    borderColor: '#dc2626',
  },
  filterChipText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  filterChipTextActive: {
    color: '#ffffff',
    fontWeight: '600',
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  filterButton2: {
    backgroundColor: '#2d2d2d',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#374151',
  },
  filterButton2Active: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  filterButton2Text: {
    fontSize: 14,
    color: '#9ca3af',
  },
  filterButton2TextActive: {
    color: '#ffffff',
    fontWeight: '600',
  },
  veganToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    padding: 12,
    backgroundColor: '#2d2d2d',
    borderRadius: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#374151',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  veganText: {
    fontSize: 15,
    color: '#e5e7eb',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  resultsText: {
    fontSize: 14,
    color: '#9ca3af',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  recipeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
    gap: 12,
  },
  recipeCard: {
    width: '48%',
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  recipeImage: {
    width: '100%',
    height: 140,
    backgroundColor: '#2d2d2d',
  },
  recipeBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10b981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  recipeBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  veganBadge: {
    position: 'absolute',
    top: 110,
    right: 8,
    backgroundColor: 'rgba(16, 185, 129, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },
  veganBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  recipeInfo: {
    padding: 12,
  },
  recipeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 13,
    color: '#ffffff',
    fontWeight: '600',
    marginRight: 4,
  },
  recipeDifficulty: {
    fontSize: 13,
    color: '#9ca3af',
  },
});
