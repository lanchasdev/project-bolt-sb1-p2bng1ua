import { useTranslation } from '@/hooks/useTranslation';
import { getFavoriteRecipes, removeFavorite } from '@/lib/favoritesService';
import { getAllRecipes, Recipe } from '@/lib/recipeService';
import { useFocusEffect, useRouter } from 'expo-router';
import { Clock, Heart, Search as SearchIcon, Star, X } from 'lucide-react-native';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function FavoritesTab() {
  const router = useRouter();
  const { t } = useTranslation();
  const [favorites, setFavorites] = useState<Recipe[]>([]);
  const [filteredFavorites, setFilteredFavorites] = useState<Recipe[]>([]);
  const [removedRecipe, setRemovedRecipe] = useState<Recipe | null>(null);
  const [showUndo, setShowUndo] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const CATEGORIES = useMemo(() => [
    { key: 'todos', label: t.todos },
    { key: 'aperitivos', label: t.aperitivos },
    { key: 'sopas', label: t.sopas },
    { key: 'ensaladas', label: t.ensaladas },
    { key: 'platoPrincipal', label: t.platoPrincipal },
    { key: 'postres', label: t.postres },
    { key: 'bebidas', label: t.bebidas },
    { key: 'snacks', label: t.snacks },
  ], [t]);

  const loadFavorites = useCallback(async () => {
    const allRecipes = getAllRecipes();
    const favoriteRecipes = await getFavoriteRecipes(allRecipes);
    setFavorites(favoriteRecipes);
  }, []);

  const filterFavorites = useCallback(() => {
    let filtered = [...favorites];

    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (recipe) =>
          recipe.name.toLowerCase().includes(query) ||
          recipe.description.toLowerCase().includes(query) ||
          recipe.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    if (selectedCategory !== 'todos') {
      const categoryMap: Record<string, string> = {
        'aperitivos': 'appetizers',
        'sopas': 'soups',
        'ensaladas': 'salads',
        'platoPrincipal': 'main course',
        'postres': 'desserts',
        'bebidas': 'drinks',
        'snacks': 'snacks',
      };
      const categoryValue = categoryMap[selectedCategory] || selectedCategory;
      filtered = filtered.filter((recipe) => recipe.category === categoryValue);
    }

    setFilteredFavorites(filtered);
  }, [favorites, selectedCategory, searchQuery]);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [loadFavorites])
  );

  useEffect(() => {
    filterFavorites();
  }, [filterFavorites]);

  const removeFromFavorites = async (recipe: Recipe) => {
    setRemovedRecipe(recipe);
    await removeFavorite(recipe.id);
    const updatedFavorites = favorites.filter((r) => r.id !== recipe.id);
    setFavorites(updatedFavorites);
    setShowUndo(true);

    setTimeout(() => {
      setShowUndo(false);
      setRemovedRecipe(null);
    }, 5000);
  };

  const undoRemove = async () => {
    if (removedRecipe) {
      const { addFavorite } = await import('@/lib/favoritesService');
      await addFavorite(removedRecipe.id);
      setFavorites([removedRecipe, ...favorites]);
      setRemovedRecipe(null);
      setShowUndo(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t.favorites}</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <SearchIcon size={20} color="#6b7280" />
          <TextInput
            placeholder={t.searchFavorites}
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
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScroll}
        contentContainerStyle={styles.categoriesContent}>
        {CATEGORIES.map((category) => (
          <TouchableOpacity
            key={category.key}
            style={[
              styles.categoryButton,
              selectedCategory === category.key && styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(category.key)}>
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category.key && styles.categoryTextActive,
              ]}>
              {category.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {filteredFavorites.length > 0 ? (
          <View style={styles.recipeGrid}>
            {filteredFavorites.map((recipe) => (
              <Pressable
                key={recipe.id}
                style={styles.recipeCard}
                onPress={() => router.push(`/recipe/${recipe.id}`)}>
                <Image source={{ uri: recipe.image_url }} style={styles.recipeImage} />
                <View style={styles.recipeBadge}>
                  <Clock size={12} color="#ffffff" />
                  <Text style={styles.recipeBadgeText}>{recipe.cooking_time} {t.minutes}</Text>
                </View>
                {recipe.is_vegan && (
                  <View style={styles.veganBadge}>
                    <Text style={styles.veganBadgeText}>🌱 VEGAN</Text>
                  </View>
                )}
                <View style={styles.favoriteButtonContainer}>
                  <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={(e) => {
                      e.stopPropagation();
                      removeFromFavorites(recipe);
                    }}>
                    <Heart size={14} color="#dc2626" fill="#dc2626" />
                  </TouchableOpacity>
                </View>
                <View style={styles.recipeInfo}>
                  <Text style={styles.recipeName} numberOfLines={2}>
                    {recipe.name}
                  </Text>
                  <View style={styles.recipeMetaRow}>
                    <View style={styles.ratingRow}>
                      <Star size={10} color="#fbbf24" fill="#fbbf24" />
                      <Text style={styles.ratingText}>{recipe.rating}</Text>
                    </View>
                    <Text style={styles.recipeDifficulty}>
                      • {recipe.difficulty.charAt(0).toUpperCase() + recipe.difficulty.slice(1)}
                    </Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        ) : favorites.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Heart size={64} color="#374151" />
            </View>
            <Text style={styles.emptyTitle}>{t.noFavoritesYet}</Text>
            <Text style={styles.emptyText}>
              {t.startAddingFavorites}
            </Text>
            <TouchableOpacity
              style={styles.exploreButton}
              onPress={() => router.push('/(tabs)/search')}>
              <Text style={styles.exploreButtonText}>{t.exploreRecipes}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <SearchIcon size={64} color="#374151" />
            </View>
            <Text style={styles.emptyTitle}>{t.noResultsFound}</Text>
            <Text style={styles.emptyText}>
              {t.tryDifferentTerms}
            </Text>
            <TouchableOpacity
              style={styles.exploreButton}
              onPress={() => {
                setSearchQuery('');
                setSelectedCategory('todos');
              }}>
              <Text style={styles.exploreButtonText}>{t.clearFilters}</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {showUndo && removedRecipe && (
        <View style={styles.undoContainer}>
          <View style={styles.undoContent}>
            <Text style={styles.undoText}>{t.removedFromFavorites}</Text>
            <TouchableOpacity onPress={undoRemove}>
              <Text style={styles.undoButton}>{t.undo}</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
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
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 16,
  },
  categoriesScroll: {
    marginBottom: 0,
    maxHeight: 36,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    paddingVertical: 0,
    gap: 12,
    alignItems: 'center',
  },
  categoryButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#2d2d2d',
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryButtonActive: {
    backgroundColor: '#dc2626',
    borderColor: '#dc2626',
  },
  categoryText: {
    color: '#9ca3af',
    fontSize: 13,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  recipeGrid: {
    paddingHorizontal: 20,
    paddingTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  recipeCard: {
    width: '31%',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  recipeImage: {
    width: '100%',
    height: 100,
    backgroundColor: '#2d2d2d',
  },
  favoriteButtonContainer: {
    position: 'absolute',
    top: 6,
    right: 6,
    zIndex: 10,
  },
  favoriteButton: {
    width: 28,
    height: 28,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recipeBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10b981',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 3,
  },
  recipeBadgeText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: '600',
  },
  veganBadge: {
    position: 'absolute',
    top: 70,
    right: 6,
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
    padding: 8,
  },
  recipeName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  recipeMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexWrap: 'wrap',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontSize: 11,
    color: '#ffffff',
    fontWeight: '600',
  },
  recipeDifficulty: {
    fontSize: 10,
    color: '#9ca3af',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
    minHeight: 400,
  },
  emptyIcon: {
    marginBottom: 24,
    opacity: 0.4,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 15,
    color: '#9ca3af',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  exploreButton: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 24,
  },
  exploreButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  undoContainer: {
    position: 'absolute',
    bottom: 100,
    left: 20,
    right: 20,
  },
  undoContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2d2d2d',
  },
  undoText: {
    color: '#e5e7eb',
    fontSize: 15,
  },
  undoButton: {
    color: '#10b981',
    fontSize: 15,
    fontWeight: '600',
  },
});
