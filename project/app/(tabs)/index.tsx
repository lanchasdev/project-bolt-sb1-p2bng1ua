import { addFavorite, isFavorite, removeFavorite } from '@/lib/favoritesService';
import { getRecipesByCategory, getTrendingRecipes, Recipe, searchRecipes } from '@/lib/recipeService';
import { useFocusEffect, useRouter } from 'expo-router';
import { Clock, Heart, Leaf, Mic, Search } from 'lucide-react-native';
// Music player icons - commented for future use
// import { Pause, Play, SkipBack, SkipForward } from 'lucide-react-native';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  // Animated, // Commented - only used for music player
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTranslation } from '@/hooks/useTranslation';

// Music player functionality - commented for future use
// const PLAYLIST = [
//   { id: 1, title: 'Jingle Bells', artist: 'Christmas Classics', duration: '2:45' },
//   { id: 2, title: 'Silent Night', artist: 'Holiday Collection', duration: '3:12' },
//   { id: 3, title: 'Deck the Halls', artist: 'Festive Sounds', duration: '2:30' },
//   { id: 4, title: 'We Wish You a Merry Christmas', artist: 'Christmas Classics', duration: '2:15' },
// ];

export default function HomeTab() {
  const router = useRouter();
  const { t } = useTranslation();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [trendingRecipes, setTrendingRecipes] = useState<Recipe[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  // Music player states - commented for future use
  // const [isMusicExpanded, setIsMusicExpanded] = useState(false);
  // const [isPlaying, setIsPlaying] = useState(false);
  // const [currentSongIndex, setCurrentSongIndex] = useState(0);
  // const collapseTimerRef = useRef<NodeJS.Timeout | null>(null);
  // const widthAnim = useRef(new Animated.Value(56)).current;
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());

  const categories = useMemo(() => [
    { name: 'all', label: t.all, icon: '🎄' },
    { name: 'appetizers', label: t.appetizers, icon: '🍽️' },
    { name: 'soups', label: t.soups, icon: '🍲' },
    { name: 'salads', label: t.salads, icon: '🥗' },
    { name: 'dinner', label: t.mainCourse, icon: '🍖' },
    { name: 'desserts', label: t.desserts, icon: '🍰' },
    { name: 'drinks', label: t.drinks, icon: '🥤' },
    { name: 'snacks', label: t.snacks, icon: '🍪' },
  ], [t]);

  const loadRecipes = useCallback(() => {
    let filteredRecipes: Recipe[];
    
    if (searchQuery.trim()) {
      // Si hay búsqueda, usar searchRecipes
      filteredRecipes = searchRecipes(searchQuery);
    } else if (selectedCategory === 'all') {
      // Si no hay categoría seleccionada, mostrar todas las recetas
      const allRecipes = getRecipesByCategory('all');
      filteredRecipes = allRecipes.slice(0, 12); // Limitar a 12 para mejor rendimiento
    } else {
      // Filtrar por categoría
      filteredRecipes = getRecipesByCategory(selectedCategory);
    }
    
    setRecipes(filteredRecipes);
  }, [selectedCategory, searchQuery]);

  const loadTrendingRecipes = useCallback(() => {
    const trending = getTrendingRecipes(5);
    setTrendingRecipes(trending);
  }, []);

  const loadFavorites = useCallback(async (recipeList: Recipe[], trendingList: Recipe[]) => {
    const allRecipeIds = [...recipeList, ...trendingList].map((r) => r.id);
    const favorites = new Set<string>();
    for (const id of allRecipeIds) {
      if (await isFavorite(id)) {
        favorites.add(id);
      }
    }
    setFavoriteIds(favorites);
  }, []);

  useEffect(() => {
    loadRecipes();
    loadTrendingRecipes();
  }, [loadRecipes, loadTrendingRecipes]);

  useEffect(() => {
    if (recipes.length > 0 || trendingRecipes.length > 0) {
      loadFavorites(recipes, trendingRecipes);
    }
  }, [recipes.length, trendingRecipes.length, loadFavorites]);

  useFocusEffect(
    useCallback(() => {
      loadTrendingRecipes();
      if (recipes.length > 0 || trendingRecipes.length > 0) {
        loadFavorites(recipes, trendingRecipes);
      }
    }, [loadTrendingRecipes, loadFavorites, recipes.length, trendingRecipes.length])
  );

  // Music player useEffect - commented for future use
  // useEffect(() => {
  //   if (isMusicExpanded) {
  //     // Iniciar timer para colapsar después de 5 segundos
  //     collapseTimerRef.current = setTimeout(() => {
  //       handleCollapseMusic();
  //     }, 5000);
  //   } else {
  //     // Limpiar timer si se colapsa manualmente
  //     if (collapseTimerRef.current) {
  //       clearTimeout(collapseTimerRef.current);
  //       collapseTimerRef.current = null;
  //     }
  //   }

  //   return () => {
  //     if (collapseTimerRef.current) {
  //       clearTimeout(collapseTimerRef.current);
  //     }
  //   };
  // }, [isMusicExpanded]);

  const handleToggleFavorite = async (recipeId: string, e: any) => {
    e.stopPropagation();
    const isFav = favoriteIds.has(recipeId);
    if (isFav) {
      await removeFavorite(recipeId);
      setFavoriteIds((prev) => {
        const newSet = new Set(prev);
        newSet.delete(recipeId);
        return newSet;
      });
    } else {
      await addFavorite(recipeId);
      setFavoriteIds((prev) => new Set(prev).add(recipeId));
    }
  };

  // Music player functions - commented for future use
  // const handleToggleMusic = () => {
  //   if (isMusicExpanded) {
  //     handleCollapseMusic();
  //   } else {
  //     handleExpandMusic();
  //   }
  // };

  // const handleExpandMusic = () => {
  //   setIsMusicExpanded(true);
  //   Animated.spring(widthAnim, {
  //     toValue: 280,
  //     useNativeDriver: false,
  //     tension: 50,
  //     friction: 7,
  //   }).start();
  // };

  // const handleCollapseMusic = () => {
  //   setIsMusicExpanded(false);
  //   Animated.spring(widthAnim, {
  //     toValue: 56,
  //     useNativeDriver: false,
  //     tension: 50,
  //     friction: 7,
  //   }).start();
  // };

  // const handlePlayPause = () => {
  //   setIsPlaying(!isPlaying);
  //   // Resetear el timer cuando se interactúa
  //   if (collapseTimerRef.current) {
  //     clearTimeout(collapseTimerRef.current);
  //   }
  //   collapseTimerRef.current = setTimeout(() => {
  //     handleCollapseMusic();
  //   }, 5000);
  // };

  // const handlePrevious = () => {
  //   setCurrentSongIndex((prev) => (prev === 0 ? PLAYLIST.length - 1 : prev - 1));
  //   // Resetear el timer cuando se interactúa
  //   if (collapseTimerRef.current) {
  //     clearTimeout(collapseTimerRef.current);
  //   }
  //   collapseTimerRef.current = setTimeout(() => {
  //     handleCollapseMusic();
  //   }, 5000);
  // };

  // const handleNext = () => {
  //   setCurrentSongIndex((prev) => (prev === PLAYLIST.length - 1 ? 0 : prev + 1));
  //   // Resetear el timer cuando se interactúa
  //   if (collapseTimerRef.current) {
  //     clearTimeout(collapseTimerRef.current);
  //   }
  //   collapseTimerRef.current = setTimeout(() => {
  //     handleCollapseMusic();
  //   }, 5000);
  // };

  // const currentSong = PLAYLIST[currentSongIndex];


  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>{t.welcomeBack}</Text>
            <View style={styles.titleRow}>
              <Text style={styles.title}>{t.holidaySpecials} </Text>
              <Text style={styles.titleIcon}>🎄</Text>
            </View>
          </View>
        </View>

        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={20} color="#6b7280" />
            <TextInput
              placeholder={t.searchFestiveRecipes}
              placeholderTextColor="#6b7280"
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={(text) => {
                setSearchQuery(text);
                if (!text.trim()) {
                  setSelectedCategory('all');
                }
              }}
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}>
                <Text style={styles.clearSearchText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesContent}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.name}
              style={[
                styles.categoryButton,
                selectedCategory === category.name && styles.categoryButtonActive,
              ]}
              onPress={() => {
                setSelectedCategory(category.name);
                setSearchQuery(''); // Limpiar búsqueda al cambiar categoría
              }}>
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category.name && styles.categoryTextActive,
                ]}>
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {searchQuery.trim() ? (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {t.searchResults}: "{searchQuery}" ({recipes.length})
            </Text>
          </View>
        ) : (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory === 'all' ? t.exploreFestiveTastes : categories.find(c => c.name === selectedCategory)?.label}
              {' '}✨
            </Text>
            {recipes.length > 8 && (
              <TouchableOpacity onPress={() => router.push('/search')}>
                <Text style={styles.viewAllText}>{t.viewAll}</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {recipes.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>🔍</Text>
            <Text style={styles.emptyStateText}>
              {searchQuery.trim() 
                ? t.noRecipesFound || 'No se encontraron recetas'
                : t.noRecipesInCategory || 'No hay recetas en esta categoría'}
            </Text>
            {searchQuery.trim() && (
              <TouchableOpacity 
                style={styles.clearSearchButton}
                onPress={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}>
                <Text style={styles.clearSearchButtonText}>{t.clearSearch || 'Limpiar búsqueda'}</Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <View style={styles.recipeGrid}>
            {recipes.slice(0, 12).map((recipe) => {
              const isFav = favoriteIds.has(recipe.id);
              return (
                <Pressable
                  key={recipe.id}
                  style={styles.recipeCard}
                  onPress={() => router.push(`/recipe/${recipe.id}`)}>
                  <Image source={{ uri: recipe.image_url }} style={styles.recipeImage} />
                  <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={(e) => handleToggleFavorite(recipe.id, e)}>
                    <Heart
                      size={16}
                      color={isFav ? '#dc2626' : '#ffffff'}
                      fill={isFav ? '#dc2626' : 'transparent'}
                    />
                  </TouchableOpacity>
                  <View style={styles.recipeBadge}>
                    <Clock size={12} color="#ffffff" />
                    <Text style={styles.recipeBadgeText}>{recipe.cooking_time} {t.minutes}</Text>
                  </View>
                  {recipe.is_vegan && (
                    <View style={styles.recipeVeganBadge}>
                      <Text style={styles.recipeVeganBadgeText}>🌱 VEGAN</Text>
                    </View>
                  )}
                  <View style={styles.recipeInfo}>
                    <Text style={styles.recipeName} numberOfLines={2}>{recipe.name}</Text>
                    <View style={styles.recipeMetaRow}>
                      {recipe.difficulty === 'easy' && <Text style={styles.difficultyIcon}>🏠</Text>}
                      {recipe.difficulty === 'medium' && <Text style={styles.difficultyIcon}>🍴</Text>}
                      {recipe.difficulty === 'hard' && <Text style={styles.difficultyIcon}>⚡</Text>}
                      <Text style={styles.recipeDifficulty}>
                        {recipe.difficulty === 'easy' ? t.easy : 
                         recipe.difficulty === 'medium' ? t.medium : 
                         t.hard}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}

        {trendingRecipes.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t.trendingForChristmas || 'Tendencias Navideñas'} 🔥</Text>
              <Text style={styles.sectionSubtitle}>{t.mostRated || 'Las más valoradas'}</Text>
            </View>

            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.trendingScroll}
              contentContainerStyle={styles.trendingScrollContent}>
              {trendingRecipes.map((recipe) => {
                const isFav = favoriteIds.has(recipe.id);
                return (
                  <Pressable
                    key={recipe.id}
                    style={styles.trendingCard}
                    onPress={() => router.push(`/recipe/${recipe.id}`)}>
                    <Image source={{ uri: recipe.image_url }} style={styles.trendingImage} />
                    <TouchableOpacity
                      style={styles.trendingFavoriteButton}
                      onPress={(e) => handleToggleFavorite(recipe.id, e)}>
                      <Heart
                        size={18}
                        color={isFav ? '#dc2626' : '#ffffff'}
                        fill={isFav ? '#dc2626' : 'transparent'}
                      />
                    </TouchableOpacity>
                    <View style={styles.ratingBadge}>
                      <Text style={styles.ratingIcon}>⭐</Text>
                      <Text style={styles.ratingText}>{recipe.rating.toFixed(1)}</Text>
                    </View>
                    {recipe.is_vegan && (
                      <View style={styles.trendingVeganBadge}>
                        <Text style={styles.trendingVeganBadgeText}>🌱</Text>
                      </View>
                    )}
                    <View style={styles.trendingInfo}>
                      <Text style={styles.trendingName} numberOfLines={2}>{recipe.name}</Text>
                      <Text style={styles.trendingDescription} numberOfLines={2}>{recipe.description}</Text>
                      <View style={styles.trendingMeta}>
                        <View style={styles.metaItem}>
                          <Clock size={14} color="#9ca3af" />
                          <Text style={styles.metaText}>{recipe.cooking_time} {t.minutes}</Text>
                        </View>
                        <View style={styles.metaItem}>
                          <Text style={styles.calorieIcon}>🔥</Text>
                          <Text style={styles.metaText}>{recipe.calories} kcal</Text>
                        </View>
                      </View>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
          </>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Music player component - commented for future use */}
      {/* <Animated.View
        style={[
          styles.musicPlayer,
          {
            width: widthAnim,
          },
        ]}>
        {isMusicExpanded ? (
          <View style={styles.musicPlayerExpanded}>
            <View style={styles.musicInfo}>
              <Text style={styles.musicTitle} numberOfLines={1}>
                {currentSong.title}
              </Text>
              <Text style={styles.musicArtist} numberOfLines={1}>
                {currentSong.artist}
              </Text>
              <Text style={styles.musicDuration}>{currentSong.duration}</Text>
            </View>
            <View style={styles.musicControls}>
              <TouchableOpacity
                style={styles.musicControlButton}
                onPress={handlePrevious}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <SkipBack size={20} color="#ffffff" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.musicPlayButton}
                onPress={handlePlayPause}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                {isPlaying ? (
                  <Pause size={22} color="#ffffff" />
                ) : (
                  <Play size={22} color="#ffffff" />
                )}
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.musicControlButton}
                onPress={handleNext}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <SkipForward size={20} color="#ffffff" />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.musicButton}
            onPress={handleToggleMusic}>
            <View style={styles.musicIconContainer}>
              <Text style={styles.musicIconEmoji}>🎄</Text>
              {isPlaying && (
                <View style={styles.musicIconPulse}>
                  <Text style={styles.musicIconSparkle}>✨</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        )}
      </Animated.View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  welcomeText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
    letterSpacing: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  titleIcon: {
    fontSize: 24,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchBar: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 15,
  },
  categoriesScroll: {
    marginBottom: 24,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
  },
  categoryButtonActive: {
    backgroundColor: '#dc2626',
  },
  categoryIcon: {
    fontSize: 18,
  },
  categoryText: {
    color: '#9ca3af',
    fontSize: 15,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#ffffff',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  viewAllText: {
    fontSize: 14,
    color: '#dc2626',
    fontWeight: '600',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '500',
    marginTop: 2,
  },
  clearSearchText: {
    fontSize: 18,
    color: '#6b7280',
    fontWeight: 'bold',
    padding: 4,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 20,
  },
  clearSearchButton: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  clearSearchButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  trendingScroll: {
    marginBottom: 32,
  },
  trendingScrollContent: {
    paddingHorizontal: 20,
    gap: 16,
  },
  trendingFavoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 36,
    height: 36,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  trendingVeganBadge: {
    position: 'absolute',
    bottom: 70,
    right: 8,
    width: 28,
    height: 28,
    backgroundColor: 'rgba(16, 185, 129, 0.9)',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },
  trendingVeganBadgeText: {
    fontSize: 14,
  },
  recipeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
    gap: 12,
    marginBottom: 32,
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
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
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
  recipeVeganBadge: {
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
  recipeVeganBadgeText: {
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
  recipeMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  difficultyIcon: {
    fontSize: 12,
  },
  recipeDifficulty: {
    fontSize: 13,
    color: '#9ca3af',
  },
  trendingCard: {
    width: 280,
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    marginRight: 16,
  },
  trendingImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#2d2d2d',
    resizeMode: 'cover',
  },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  ratingIcon: {
    fontSize: 12,
  },
  ratingText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  trendingInfo: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  trendingName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  trendingDescription: {
    fontSize: 13,
    color: '#9ca3af',
    marginBottom: 8,
    lineHeight: 18,
  },
  trendingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  veganBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  veganText: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '600',
  },
  calorieIcon: {
    fontSize: 12,
  },
  bottomSpacer: {
    height: 20,
  },
  // Music player styles - commented for future use
  // musicPlayer: {
  //   position: 'absolute',
  //   bottom: 100,
  //   right: 20,
  //   height: 60,
  //   borderRadius: 30,
  //   backgroundColor: '#dc2626',
  //   borderWidth: 2,
  //   borderColor: '#10b981',
  //   overflow: 'hidden',
  //   shadowColor: '#dc2626',
  //   shadowOffset: { width: 0, height: 4 },
  //   shadowOpacity: 0.5,
  //   shadowRadius: 12,
  //   elevation: 10,
  // },
  // musicButton: {
  //   width: 56,
  //   height: 56,
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   borderRadius: 28,
  // },
  // musicIconContainer: {
  //   width: 40,
  //   height: 40,
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   position: 'relative',
  // },
  // musicIconEmoji: {
  //   fontSize: 28,
  //   textAlign: 'center',
  // },
  // musicIconPulse: {
  //   position: 'absolute',
  //   top: -4,
  //   right: -4,
  // },
  // musicIconSparkle: {
  //   fontSize: 12,
  //   textAlign: 'center',
  // },
  // musicPlayerExpanded: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   paddingHorizontal: 14,
  //   height: 60,
  //   gap: 10,
  //   borderLeftWidth: 4,
  //   borderLeftColor: '#10b981',
  // },
  // musicInfo: {
  //   flex: 1,
  //   minWidth: 0,
  // },
  // musicTitle: {
  //   fontSize: 14,
  //   fontWeight: '600',
  //   color: '#ffffff',
  //   marginBottom: 2,
  // },
  // musicArtist: {
  //   fontSize: 12,
  //   color: '#fef3c7',
  //   fontWeight: '500',
  //   marginBottom: 2,
  // },
  // musicDuration: {
  //   fontSize: 10,
  //   color: '#9ca3af',
  //   fontWeight: '500',
  // },
  // musicControls: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   gap: 8,
  // },
  // musicControlButton: {
  //   width: 32,
  //   height: 32,
  //   alignItems: 'center',
  //   justifyContent: 'center',
  // },
  // musicPlayButton: {
  //   width: 42,
  //   height: 42,
  //   borderRadius: 21,
  //   backgroundColor: '#10b981',
  //   borderWidth: 2,
  //   borderColor: '#ffffff',
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   shadowColor: '#10b981',
  //   shadowOffset: { width: 0, height: 2 },
  //   shadowOpacity: 0.5,
  //   shadowRadius: 6,
  //   elevation: 5,
  // },
});
