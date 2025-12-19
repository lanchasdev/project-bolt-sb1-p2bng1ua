import { addFavorite, removeFavorite, isFavorite as checkIsFavorite } from '@/lib/favoritesService';
import { getRecipeById, Recipe } from '@/lib/recipeService';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, ChefHat, Clock, Flame, Heart } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTranslation } from '@/hooks/useTranslation';

export default function RecipeDetail() {
  const router = useRouter();
  const { t } = useTranslation();
  const { id } = useLocalSearchParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [activeTab, setActiveTab] = useState<'ingredients' | 'instructions'>('ingredients');
  const [isFavorite, setIsFavorite] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState<{ [key: number]: boolean }>({});
  const [servings, setServings] = useState(2);

  useEffect(() => {
    loadRecipe();
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      loadFavoriteStatus();
    }, [id])
  );

  const loadRecipe = () => {
    const recipeData = getRecipeById(id as string);
    if (recipeData) {
      setRecipe(recipeData);
      const checked: { [key: number]: boolean } = {};
      recipeData.ingredients.forEach((_, index: number) => {
        checked[index] = false;
      });
      setCheckedIngredients(checked);
      loadFavoriteStatus();
    }
  };

  const loadFavoriteStatus = async () => {
    if (id) {
      const favorite = await checkIsFavorite(id as string);
      setIsFavorite(favorite);
    }
  };

  const handleToggleFavorite = async () => {
    if (!id) return;
    const newFavoriteStatus = !isFavorite;
    setIsFavorite(newFavoriteStatus);

    if (newFavoriteStatus) {
      await addFavorite(id as string);
    } else {
      await removeFavorite(id as string);
    }
  };

  const toggleIngredient = (index: number) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const adjustIngredientQuantity = (ingredient: string, servings: number, defaultServings: number = 2): string => {
    if (servings === defaultServings) return ingredient;

    const ratio = servings / defaultServings;

    // Buscar números en la cadena (fracciones y enteros)
    const numberPattern = /(\d+\/\d+|\d+\.\d+|\d+)/g;
    const matches = ingredient.match(numberPattern);

    if (!matches || matches.length === 0) return ingredient;

    let adjustedIngredient = ingredient;

    matches.forEach((match) => {
      let value: number;

      // Si es una fracción
      if (match.includes('/')) {
        const [num, den] = match.split('/').map(Number);
        value = num / den;
      } else {
        value = parseFloat(match);
      }

      const adjustedValue = value * ratio;

      // Formatear el resultado
      let formattedValue: string;
      if (adjustedValue % 1 === 0) {
        formattedValue = adjustedValue.toString();
      } else if (adjustedValue < 1) {
        // Convertir a fracción simple si es menor a 1
        const fraction = simplifyFraction(adjustedValue);
        formattedValue = fraction;
      } else {
        formattedValue = adjustedValue.toFixed(1).replace(/\.0$/, '');
      }

      adjustedIngredient = adjustedIngredient.replace(match, formattedValue);
    });

    return adjustedIngredient;
  };

  const simplifyFraction = (decimal: number): string => {
    const tolerance = 0.01;
    const denominators = [2, 3, 4, 5, 6, 8];

    for (const den of denominators) {
      const num = Math.round(decimal * den);
      const calculated = num / den;
      if (Math.abs(calculated - decimal) < tolerance) {
        if (num === 1) return `1/${den}`;
        return `${num}/${den}`;
      }
    }

    return decimal.toFixed(2);
  };

  if (!recipe) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: recipe.image_url }} style={styles.recipeImage} />
          <View style={styles.imageOverlay}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <ArrowLeft size={24} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={handleToggleFavorite}>
              <Heart size={24} color={isFavorite ? '#dc2626' : '#ffffff'} fill={isFavorite ? '#dc2626' : 'transparent'} />
            </TouchableOpacity>
          </View>
          {recipe.difficulty === 'hard' && (
            <View style={styles.spicyBadge}>
              <Text style={styles.spicyIcon}>🌶️</Text>
            </View>
          )}
        </View>

        <View style={styles.contentContainer}>
          <View style={styles.titleContainer}>
            <Text style={styles.recipeName}>{recipe.name}</Text>
            <View style={styles.ratingContainer}>
              <Text style={styles.ratingIcon}>⭐</Text>
              <Text style={styles.ratingText}>{recipe.rating}</Text>
              <Text style={styles.reviewText}>({recipe.review_count}+ {t.reviews})</Text>
            </View>
          </View>

          <Text style={styles.description}>{recipe.description}</Text>

          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <View style={styles.statIconCircle}>
                <Clock size={18} color="#dc2626" />
              </View>
              <Text style={styles.statLabel}>{t.prep}</Text>
              <Text style={styles.statValue}>{recipe.cooking_time} {t.minutes}</Text>
            </View>
            <View style={styles.statCard}>
              <View style={styles.statIconCircle}>
                <Text style={styles.statEmoji}>👨‍🍳</Text>
              </View>
              <Text style={styles.statLabel}>{t.cook}</Text>
              <Text style={styles.statValue}>15 {t.minutes}</Text>
            </View>
            <View style={styles.statCard}>
              <View style={styles.statIconCircle}>
                <Flame size={18} color="#dc2626" />
              </View>
              <Text style={styles.statLabel}>{t.kcal}</Text>
              <Text style={styles.statValue}>{recipe.calories}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.startButton}
            onPress={() => router.push(`/cooking/${recipe.id}`)}>
            <ChefHat size={20} color="#ffffff" />
            <Text style={styles.startButtonText}>{t.startHolidayFeast}</Text>
          </TouchableOpacity>

          {recipe.holiday_trivia && (
            <View style={styles.triviaCard}>
              <View style={styles.triviaHeader}>
                <Text style={styles.triviaIcon}>🎄</Text>
                <Text style={styles.triviaTitle}>{t.holidayTrivia}</Text>
              </View>
              <Text style={styles.triviaText}>{recipe.holiday_trivia}</Text>
            </View>
          )}

          {recipe.festive_tip && (
            <View style={styles.tipCard}>
              <View style={styles.tipHeader}>
                <Text style={styles.tipIcon}>💡</Text>
                <Text style={styles.tipTitle}>{t.festiveTip}</Text>
              </View>
              <Text style={styles.tipText}>{recipe.festive_tip}</Text>
            </View>
          )}

          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'ingredients' && styles.tabActive]}
              onPress={() => setActiveTab('ingredients')}>
              <Text
                style={[styles.tabText, activeTab === 'ingredients' && styles.tabTextActive]}>
                {t.ingredients}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'instructions' && styles.tabActive]}
              onPress={() => setActiveTab('instructions')}>
              <Text
                style={[styles.tabText, activeTab === 'instructions' && styles.tabTextActive]}>
                {t.instructions}
              </Text>
            </TouchableOpacity>
          </View>

          {activeTab === 'ingredients' ? (
            <View style={styles.ingredientsContainer}>
              <View style={styles.ingredientsHeader}>
                <Text style={styles.ingredientsIcon}>📝</Text>
                <Text style={styles.ingredientsTitle}>{t.ingredients}</Text>
              </View>
              <View style={styles.servingsContainer}>
                <Text style={styles.servingsLabel}>{t.servings}</Text>
                <View style={styles.servingsSelector}>
                  <TouchableOpacity
                    style={[styles.servingsButton, servings <= 1 && styles.servingsButtonDisabled]}
                    onPress={() => servings > 1 && setServings(servings - 1)}
                    disabled={servings <= 1}>
                    <Text style={[styles.servingsButtonText, servings <= 1 && styles.servingsButtonTextDisabled]}>
                      −
                    </Text>
                  </TouchableOpacity>
                  <Text style={styles.servingsNumber}>{servings}</Text>
                  <TouchableOpacity
                    style={styles.servingsButton}
                    onPress={() => setServings(servings + 1)}>
                    <Text style={styles.servingsButtonText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
              {recipe.ingredients.map((ingredient: string, index: number) => {
                const adjustedIngredient = adjustIngredientQuantity(ingredient, servings, 2);
                return (
                  <Pressable
                    key={index}
                    style={styles.ingredientItem}
                    onPress={() => toggleIngredient(index)}>
                    <View
                      style={[
                        styles.checkbox,
                        checkedIngredients[index] && styles.checkboxChecked,
                      ]}>
                      {checkedIngredients[index] && <Text style={styles.checkmark}>✓</Text>}
                    </View>
                    <Text
                      style={[
                        styles.ingredientText,
                        checkedIngredients[index] && styles.ingredientTextChecked,
                      ]}>
                      {adjustedIngredient}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ) : (
            <View style={styles.instructionsContainer}>
              <Text style={styles.instructionsTitle}>📊 {t.instructions}</Text>
              {recipe.instructions.map((instruction: any) => (
                <View key={instruction.step} style={styles.instructionCard}>
                  <View style={styles.stepHeader}>
                    <View style={styles.stepNumber}>
                      <Text style={styles.stepNumberText}>{instruction.step}</Text>
                    </View>
                    <Text style={styles.stepTitle}>{instruction.title}</Text>
                  </View>
                  <Text style={styles.stepDescription}>{instruction.description}</Text>
                  {instruction.image && (
                    <Image source={{ uri: instruction.image }} style={styles.stepImage} />
                  )}
                </View>
              ))}
            </View>
          )}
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
  scrollView: {
    flex: 1,
  },
  loadingText: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 100,
  },
  imageContainer: {
    position: 'relative',
    height: 300,
  },
  recipeImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2d2d2d',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 60,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spicyBadge: {
    position: 'absolute',
    top: 120,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#dc2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spicyIcon: {
    fontSize: 24,
  },
  contentContainer: {
    padding: 20,
  },
  titleContainer: {
    marginBottom: 12,
  },
  recipeName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginRight: 4,
  },
  reviewText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  description: {
    fontSize: 15,
    color: '#d1d5db',
    lineHeight: 22,
    marginBottom: 20,
  },
  servingsContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 8,
    marginBottom: 16,
    marginTop: 8,
    alignItems: 'center',
  },
  servingsLabel: {
    fontSize: 10,
    color: '#9ca3af',
    fontWeight: '600',
    marginBottom: 6,
  },
  servingsSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  servingsButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#dc2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  servingsButtonDisabled: {
    backgroundColor: '#374151',
  },
  servingsButtonText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  servingsButtonTextDisabled: {
    color: '#6b7280',
  },
  servingsNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    minWidth: 30,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  statIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2d2d2d',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statEmoji: {
    fontSize: 20,
  },
  statLabel: {
    fontSize: 11,
    color: '#6b7280',
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  startButton: {
    flexDirection: 'row',
    backgroundColor: '#dc2626',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  startButtonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  triviaCard: {
    backgroundColor: '#0f5d45',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  triviaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  triviaIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  triviaTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10b981',
    letterSpacing: 0.5,
  },
  triviaText: {
    fontSize: 14,
    color: '#d1fae5',
    lineHeight: 20,
  },
  tipCard: {
    backgroundColor: '#7c2d12',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tipIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  tipTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fb923c',
    letterSpacing: 0.5,
  },
  tipText: {
    fontSize: 14,
    color: '#fed7aa',
    lineHeight: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#dc2626',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6b7280',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  ingredientsContainer: {
    marginBottom: 40,
  },
  ingredientsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  ingredientsIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  ingredientsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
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
  ingredientText: {
    flex: 1,
    fontSize: 15,
    color: '#e5e7eb',
  },
  ingredientTextChecked: {
    color: '#6b7280',
    textDecorationLine: 'line-through',
  },
  instructionsContainer: {
    marginBottom: 40,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  instructionCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#dc2626',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  stepTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  stepDescription: {
    fontSize: 14,
    color: '#d1d5db',
    lineHeight: 20,
  },
  stepImage: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginTop: 12,
    backgroundColor: '#2d2d2d',
  },
});
