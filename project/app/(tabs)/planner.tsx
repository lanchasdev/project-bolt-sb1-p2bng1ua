import { getFavoriteRecipes, getFavorites } from '@/lib/favoritesService';
import { getAllRecipes, Recipe, searchRecipes } from '@/lib/recipeService';
import { useRouter } from 'expo-router';
import {
  Calendar as CalendarIcon,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Plus,
  Search as SearchIcon,
  ShoppingCart,
  X
} from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTranslation } from '@/hooks/useTranslation';

type PlannedMeal = {
  id: string;
  recipeId: string;
  recipe: Recipe;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  servings: number;
  order?: number;
};

type MealPlan = {
  date: string; // formato: YYYY-MM-DD
  meals: PlannedMeal[];
};

export default function PlannerTab() {
  const router = useRouter();
  const { t } = useTranslation();
  const [currentDate, setCurrentDate] = useState(new Date());

  const DAYS = useMemo(() => [t.sun, t.mon, t.tue, t.wed, t.thu, t.fri, t.sat], [t]);
  const MONTHS = useMemo(() => [
    t.january, t.february, t.march, t.april, t.may, t.june,
    t.july, t.august, t.september, t.october, t.november, t.december
  ], [t]);

  const MEAL_TYPES = useMemo(() => [
    { label: t.breakfast, value: 'breakfast' as const, emoji: '🌅' },
    { label: t.lunch, value: 'lunch' as const, emoji: '🍽️' },
    { label: t.dinner, value: 'dinner' as const, emoji: '🌙' },
    { label: t.snack, value: 'snack' as const, emoji: '🍿' },
  ], [t]);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'calendar' | 'global'>('calendar');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showServingsModal, setShowServingsModal] = useState(false);
  const [selectedRecipeForServings, setSelectedRecipeForServings] = useState<Recipe | null>(null);
  const [servings, setServings] = useState(2);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMealType, setSelectedMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('lunch');
  const [mealPlans, setMealPlans] = useState<Record<string, MealPlan>>({});
  const [searchResults, setSearchResults] = useState<Recipe[]>([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Inicializar con el día de hoy si estamos en el mes actual y no hay fecha seleccionada
  useEffect(() => {
    const today = new Date();
    if (today.getMonth() === month && today.getFullYear() === year && selectedDate === null) {
      setSelectedDate(today.getDate());
    }
  }, [month, year, selectedDate]);

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const getDateKey = (day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    // Solo limpiar selectedDate si el día seleccionado no existe en el nuevo mes
    if (selectedDate) {
      const newMonth = month - 1;
      const newYear = newMonth < 0 ? year - 1 : year;
      const daysInNewMonth = getDaysInMonth(newYear, newMonth < 0 ? 11 : newMonth);
      if (selectedDate > daysInNewMonth) {
        setSelectedDate(null);
      }
    }
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    // Solo limpiar selectedDate si el día seleccionado no existe en el nuevo mes
    if (selectedDate) {
      const newMonth = month + 1;
      const newYear = newMonth > 11 ? year + 1 : year;
      const daysInNewMonth = getDaysInMonth(newYear, newMonth > 11 ? 0 : newMonth);
      if (selectedDate > daysInNewMonth) {
        setSelectedDate(null);
      }
    }
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  const hasMeals = (day: number) => {
    const dateKey = getDateKey(day);
    return mealPlans[dateKey] && mealPlans[dateKey].meals.length > 0;
  };

  const handleDayPress = (day: number) => {
    setSelectedDate(day);
  };

  useEffect(() => {
    if (showAddModal) {
      loadRecipes();
    }
  }, [showAddModal, showFavoritesOnly]);

  const loadRecipes = async () => {
    const allRecipes = getAllRecipes();
    if (showFavoritesOnly) {
      const favorites = await getFavoriteRecipes(allRecipes);
      setSearchResults(favorites);
    } else {
      setSearchResults(allRecipes);
    }
  };

  const handleAddMeal = async () => {
    if (!selectedDate) return;
    setShowAddModal(true);
    setSearchQuery('');
    await loadRecipes();
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    const allRecipes = getAllRecipes();
    let results: Recipe[] = [];

    if (query.trim().length > 0) {
      results = searchRecipes(query);
    } else {
      results = allRecipes;
    }

    // Aplicar filtro de favoritos si está activo
    if (showFavoritesOnly) {
      const favoriteIds = await getFavorites();
      results = results.filter(recipe => favoriteIds.includes(recipe.id));
    }

    setSearchResults(results);
  };

  const handleSelectRecipe = (recipe: Recipe) => {
    setSelectedRecipeForServings(recipe);
    setServings(2);
    setShowAddModal(false);
    setShowServingsModal(true);
  };

  const handleAddRecipeToDay = () => {
    if (!selectedDate || !selectedRecipeForServings) return;

    const dateKey = getDateKey(selectedDate);
    const existingPlan = mealPlans[dateKey] || { date: dateKey, meals: [] };

    const newMeal: PlannedMeal = {
      id: `${dateKey}-${selectedRecipeForServings.id}-${Date.now()}`,
      recipeId: selectedRecipeForServings.id,
      recipe: selectedRecipeForServings,
      mealType: selectedMealType,
      servings: servings,
    };

    const updatedMeals = [...existingPlan.meals, newMeal];
    setMealPlans({
      ...mealPlans,
      [dateKey]: {
        ...existingPlan,
        meals: updatedMeals,
      },
    });

    setShowServingsModal(false);
    setSelectedRecipeForServings(null);
    setServings(2);
    setSearchQuery('');
  };

  const handleRemoveMeal = (dateKey: string, mealId: string) => {
    const plan = mealPlans[dateKey];
    if (!plan) return;

    const updatedMeals = plan.meals.filter((meal) => meal.id !== mealId);
    setMealPlans({
      ...mealPlans,
      [dateKey]: {
        ...plan,
        meals: updatedMeals,
      },
    });
  };

  const getMealsForDate = (day: number) => {
    const dateKey = getDateKey(day);
    return mealPlans[dateKey]?.meals || [];
  };

  const getAllPlannedMeals = (): PlannedMeal[] => {
    return Object.values(mealPlans).flatMap((plan) => plan.meals);
  };

  const getTotalTime = () => {
    const allMeals = getAllPlannedMeals();
    return allMeals.reduce((total, meal) => total + meal.recipe.cooking_time, 0);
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

  // Extrae el nombre del ingrediente sin la cantidad
  const extractIngredientName = (ingredient: string): string => {
    // Remover números, fracciones y unidades comunes al inicio
    const cleaned = ingredient
      .replace(/^[\d\s\/\.]+/, '') // Remover números y fracciones al inicio
      .replace(/^(taza|tazas|cup|cups|cucharada|cucharadas|tablespoon|tablespoons|cucharadita|cucharaditas|teaspoon|teaspoons|gramo|gramos|gram|grams|kilo|kilos|kilogramo|kilogramos|kg|ml|mililitro|mililitros|litro|litros|l|onza|onzas|oz|libra|libras|lb|pound|pounds)\s+/i, '')
      .trim()
      .toLowerCase();

    // Remover artículos comunes
    return cleaned.replace(/^(de|del|la|las|el|los|un|una|unos|unas)\s+/i, '').trim();
  };

  // Extrae la cantidad numérica del ingrediente
  const extractQuantity = (ingredient: string): { value: number; unit: string } => {
    const numberPattern = /(\d+\/\d+|\d+\.\d+|\d+)/g;
    const matches = ingredient.match(numberPattern);

    let totalValue = 0;
    if (matches) {
      matches.forEach((match) => {
        if (match.includes('/')) {
          const [num, den] = match.split('/').map(Number);
          totalValue += num / den;
        } else {
          totalValue += parseFloat(match);
        }
      });
    }

    // Detectar unidad
    const unitMatch = ingredient.match(/(taza|tazas|cup|cups|cucharada|cucharadas|tablespoon|tablespoons|cucharadita|cucharaditas|teaspoon|teaspoons|gramo|gramos|gram|grams|kilo|kilos|kilogramo|kilogramos|kg|ml|mililitro|mililitros|litro|litros|l|onza|onzas|oz|libra|libras|lb|pound|pounds)/i);
    const unit = unitMatch ? unitMatch[0].toLowerCase() : '';

    return { value: totalValue, unit };
  };

  // Formatea la cantidad con unidad
  const formatQuantity = (value: number, unit: string, originalText: string): string => {
    if (value === 0) {
      // Si no hay cantidad numérica, devolver el texto original
      return originalText;
    }

    let formattedValue: string;
    if (value % 1 === 0) {
      formattedValue = value.toString();
    } else if (value < 1) {
      const fraction = simplifyFraction(value);
      formattedValue = fraction;
    } else {
      formattedValue = value.toFixed(1).replace(/\.0$/, '');
    }

    if (unit) {
      return `${formattedValue} ${unit} ${originalText.replace(/^[\d\s\/\.]+/, '').replace(new RegExp(unit, 'i'), '').trim()}`.trim();
    }

    // Si no hay unidad, intentar preservar el formato original
    const originalMatch = originalText.match(/^([\d\s\/\.]+)/);
    if (originalMatch) {
      return originalText.replace(originalMatch[0], formattedValue);
    }

    return `${formattedValue} ${originalText}`;
  };

  const getAllIngredients = () => {
    const allMeals = getAllPlannedMeals();
    // Map con clave: nombre normalizado del ingrediente, valor: { totalQuantity, unit, originalText }
    const ingredientMap = new Map<string, { totalQuantity: number; unit: string; originalText: string }>();

    allMeals.forEach((meal) => {
      meal.recipe.ingredients.forEach((ingredient) => {
        const ing = typeof ingredient === 'string' ? ingredient : (ingredient as any).item || String(ingredient);
        const adjustedIng = adjustIngredientQuantity(ing, meal.servings, 2);

        const ingredientName = extractIngredientName(adjustedIng);
        const { value, unit } = extractQuantity(adjustedIng);

        if (ingredientMap.has(ingredientName)) {
          const existing = ingredientMap.get(ingredientName)!;
          // Sumar cantidades si tienen la misma unidad, o mantener separadas si no
          if (existing.unit === unit || (!existing.unit && !unit)) {
            ingredientMap.set(ingredientName, {
              totalQuantity: existing.totalQuantity + value,
              unit: existing.unit || unit,
              originalText: existing.originalText,
            });
          } else {
            // Si las unidades son diferentes, mantener como entradas separadas con un sufijo
            ingredientMap.set(`${ingredientName}_${unit}`, {
              totalQuantity: value,
              unit,
              originalText: adjustedIng,
            });
          }
        } else {
          ingredientMap.set(ingredientName, {
            totalQuantity: value,
            unit,
            originalText: adjustedIng,
          });
        }
      });
    });

    // Convertir a array y formatear
    return Array.from(ingredientMap.entries()).map(([name, data]) => ({
      quantity: data.totalQuantity > 0
        ? formatQuantity(data.totalQuantity, data.unit, data.originalText)
        : data.originalText,
      count: 1, // Ya no necesitamos count ya que combinamos
    }));
  };

  const handleReorderMeal = (dateKey: string, mealId: string, direction: 'up' | 'down') => {
    const plan = mealPlans[dateKey];
    if (!plan) return;

    const meals = [...plan.meals];
    const index = meals.findIndex((m) => m.id === mealId);
    if (index === -1) return;

    if (direction === 'up' && index > 0) {
      [meals[index], meals[index - 1]] = [meals[index - 1], meals[index]];
    } else if (direction === 'down' && index < meals.length - 1) {
      [meals[index], meals[index + 1]] = [meals[index + 1], meals[index]];
    }

    setMealPlans({
      ...mealPlans,
      [dateKey]: {
        ...plan,
        meals,
      },
    });
  };

  const renderCalendarDays = () => {
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(
        <View key={`empty-${i}`} style={styles.calendarDay} />
      );
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const isCurrentDay = isToday(day);
      const isSelected = selectedDate === day;
      const hasMealsForDay = hasMeals(day);

      days.push(
        <TouchableOpacity
          key={day}
          style={[
            styles.calendarDay,
            isCurrentDay && styles.calendarDayToday,
            isSelected && styles.calendarDaySelected,
            hasMealsForDay && styles.calendarDayWithMeals,
          ]}
          onPress={() => handleDayPress(day)}>
          {hasMealsForDay && (
            <View style={styles.mealsIndicator}>
              <Text style={styles.mealsIndicatorText}>•</Text>
            </View>
          )}
          <Text
            style={[
              styles.calendarDayText,
              isCurrentDay && styles.calendarDayTextToday,
              isSelected && styles.calendarDayTextSelected,
            ]}>
            {day}
          </Text>
        </TouchableOpacity>
      );
    }

    return days;
  };

  const mealsForSelectedDate = selectedDate ? getMealsForDate(selectedDate) : [];
  const upcomingMeals = Object.values(mealPlans)
    .flatMap((plan) => plan.meals.map((meal) => ({ ...meal, dateKey: plan.date })))
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey))
    .slice(0, 5);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meal Planner</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'calendar' && styles.tabActive]}
          onPress={() => setActiveTab('calendar')}>
          <CalendarIcon size={20} color={activeTab === 'calendar' ? '#ffffff' : '#6b7280'} />
          <Text style={[styles.tabText, activeTab === 'calendar' && styles.tabTextActive]}>
            {t.calendar}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'global' && styles.tabActive]}
          onPress={() => setActiveTab('global')}>
          <ChefHat size={20} color={activeTab === 'global' ? '#ffffff' : '#6b7280'} />
          <Text style={[styles.tabText, activeTab === 'global' && styles.tabTextActive]}>
            {t.plannerTab}
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'calendar' ? (
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          <View style={styles.calendarCard}>
            <View style={styles.calendarHeader}>
              <TouchableOpacity onPress={handlePrevMonth} style={styles.monthButton}>
                <ChevronLeft size={24} color="#ffffff" />
              </TouchableOpacity>
              <View style={styles.monthInfo}>
                <Text style={styles.monthText}>{MONTHS[month]}</Text>
                <Text style={styles.yearText}>{year}</Text>
              </View>
              <TouchableOpacity onPress={handleNextMonth} style={styles.monthButton}>
                <ChevronRight size={24} color="#ffffff" />
              </TouchableOpacity>
            </View>

            <View style={styles.weekDays}>
              {DAYS.map((day) => (
                <View key={day} style={styles.weekDay}>
                  <Text style={styles.weekDayText}>{day}</Text>
                </View>
              ))}
            </View>

            <View style={styles.calendarGrid}>{renderCalendarDays()}</View>
          </View>

          {selectedDate && (
            <View style={styles.selectedDateContainer}>
              <View style={styles.selectedDateHeader}>
                <Text style={styles.selectedDateTitle}>
                  {MONTHS[month]} {selectedDate}, {year}
                </Text>
                <TouchableOpacity style={styles.addButton} onPress={handleAddMeal}>
                  <Plus size={20} color="#ffffff" />
                </TouchableOpacity>
              </View>

              {mealsForSelectedDate.length > 0 ? (
                mealsForSelectedDate.map((meal) => {
                  const mealTypeInfo = MEAL_TYPES.find((mt) => mt.value === meal.mealType);
                  return (
                    <Pressable
                      key={meal.id}
                      style={styles.mealCard}
                      onPress={() => router.push(`/recipe/${meal.recipe.id}`)}>
                      <Image source={{ uri: meal.recipe.image_url }} style={styles.mealImage} />
                      <View style={styles.mealInfo}>
                        <View style={styles.mealHeader}>
                          <Text style={styles.mealTime}>
                            {mealTypeInfo?.emoji} {mealTypeInfo?.label}
                          </Text>
                          <TouchableOpacity
                            onPress={() => handleRemoveMeal(getDateKey(selectedDate), meal.id)}>
                            <X size={18} color="#6b7280" />
                          </TouchableOpacity>
                        </View>
                        <Text style={styles.mealName}>{meal.recipe.name}</Text>
                        <View style={styles.mealMeta}>
                          <View style={styles.mealMetaItem}>
                            <Clock size={14} color="#9ca3af" />
                            <Text style={styles.mealMetaText}>{meal.recipe.cooking_time} {t.minutes}</Text>
                          </View>
                          <Text style={styles.mealMetaText}>• {meal.servings} porciones</Text>
                        </View>
                      </View>
                    </Pressable>
                  );
                })
              ) : (
                <View style={styles.emptyState}>
                  <CalendarIcon size={48} color="#374151" />
                  <Text style={styles.emptyStateText}>{t.noMealsPlannedForDay}</Text>
                  <TouchableOpacity style={styles.addMealButton} onPress={handleAddMeal}>
                    <Plus size={16} color="#ffffff" />
                    <Text style={styles.addMealButtonText}>Añadir Comida</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          )}

          {!selectedDate && upcomingMeals.length > 0 && (
            <View style={styles.upcomingContainer}>
              <Text style={styles.upcomingTitle}>{t.upcomingPlannedMeals}</Text>
              {upcomingMeals.map((meal) => {
                const mealTypeInfo = MEAL_TYPES.find((mt) => mt.value === meal.mealType);
                const dateParts = meal.dateKey.split('-');
                const mealDate = new Date(parseInt(dateParts[0]), parseInt(dateParts[1]) - 1, parseInt(dateParts[2]));
                return (
                  <Pressable
                    key={meal.id}
                    style={styles.upcomingCard}
                    onPress={() => router.push(`/recipe/${meal.recipe.id}`)}>
                    <View style={styles.dateCircle}>
                      <Text style={styles.dateCircleDay}>{mealDate.getDate()}</Text>
                      <Text style={styles.dateCircleMonth}>
                        {MONTHS[mealDate.getMonth()].substring(0, 3).toUpperCase()}
                      </Text>
                    </View>
                    <Image source={{ uri: meal.recipe.image_url }} style={styles.upcomingImage} />
                    <View style={styles.upcomingInfo}>
                      <Text style={styles.upcomingTime}>
                        {mealTypeInfo?.emoji} {mealTypeInfo?.label}
                      </Text>
                      <Text style={styles.upcomingName}>{meal.recipe.name}</Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          )}
        </ScrollView>
      ) : (
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          <View style={styles.globalContainer}>
            {/* Resumen */}
            <View style={styles.summaryCard}>
              <View style={styles.summaryItem}>
                <Clock size={24} color="#dc2626" />
                <View style={styles.summaryInfo}>
                  <Text style={styles.summaryLabel}>{t.totalTime}</Text>
                  <Text style={styles.summaryValue}>{getTotalTime()} {t.minutes}</Text>
                </View>
              </View>
              <View style={styles.summaryItem}>
                <ShoppingCart size={24} color="#10b981" />
                <View style={styles.summaryInfo}>
                  <Text style={styles.summaryLabel}>{t.ingredientsLabel}</Text>
                  <Text style={styles.summaryValue}>{getAllIngredients().length} {t.unique}</Text>
                </View>
              </View>
            </View>

            {/* Lista de ingredientes */}
            {getAllIngredients().length > 0 && (
              <View style={styles.ingredientsCard}>
                <Text style={styles.sectionTitle}>{t.ingredientsList}</Text>
                <View style={styles.ingredientsList}>
                  {getAllIngredients().map((ing, index) => (
                    <View key={index} style={styles.ingredientItem}>
                      <Text style={styles.ingredientText}>• {ing.quantity}</Text>
                      {ing.count > 1 && (
                        <Text style={styles.ingredientCount}>(x{ing.count})</Text>
                      )}
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Recetas ordenadas por fecha */}
            {Object.entries(mealPlans)
              .sort(([a], [b]) => a.localeCompare(b))
              .map(([dateKey, plan]) => {
                const dateParts = dateKey.split('-');
                const planDate = new Date(
                  parseInt(dateParts[0]),
                  parseInt(dateParts[1]) - 1,
                  parseInt(dateParts[2])
                );
                return (
                  <View key={dateKey} style={styles.datePlanCard}>
                    <Text style={styles.datePlanTitle}>
                      {MONTHS[planDate.getMonth()]} {planDate.getDate()}, {planDate.getFullYear()}
                    </Text>
                    {plan.meals.map((meal, index) => {
                      const mealTypeInfo = MEAL_TYPES.find((mt) => mt.value === meal.mealType);
                      return (
                        <View key={meal.id} style={styles.orderedMealCard}>
                          <View style={styles.orderControls}>
                            <TouchableOpacity
                              onPress={() => handleReorderMeal(dateKey, meal.id, 'up')}
                              disabled={index === 0}>
                              <ChevronLeft
                                size={20}
                                color={index === 0 ? '#374151' : '#ffffff'}
                                style={{ transform: [{ rotate: '90deg' }] }}
                              />
                            </TouchableOpacity>
                            <Text style={styles.orderNumber}>{index + 1}</Text>
                            <TouchableOpacity
                              onPress={() => handleReorderMeal(dateKey, meal.id, 'down')}
                              disabled={index === plan.meals.length - 1}>
                              <ChevronRight
                                size={20}
                                color={index === plan.meals.length - 1 ? '#374151' : '#ffffff'}
                                style={{ transform: [{ rotate: '90deg' }] }}
                              />
                            </TouchableOpacity>
                          </View>
                          <Pressable
                            style={styles.orderedMealContent}
                            onPress={() => router.push(`/recipe/${meal.recipe.id}`)}>
                            <Image
                              source={{ uri: meal.recipe.image_url }}
                              style={styles.orderedMealImage}
                            />
                            <View style={styles.orderedMealInfo}>
                              <Text style={styles.orderedMealName}>{meal.recipe.name}</Text>
                              <View style={styles.orderedMealMeta}>
                                <Text style={styles.orderedMealType}>
                                  {mealTypeInfo?.emoji} {mealTypeInfo?.label}
                                </Text>
                                <View style={styles.orderedMealTimeContainer}>
                                  <Clock size={12} color="#9ca3af" />
                                  <Text style={styles.orderedMealTime}>
                                    {meal.recipe.cooking_time} {t.minutes}
                                  </Text>
                                </View>
                              </View>
                            </View>
                          </Pressable>
                        </View>
                      );
                    })}
                  </View>
                );
              })}

            {Object.keys(mealPlans).length === 0 && (
              <View style={styles.emptyGlobalState}>
                <ChefHat size={48} color="#374151" />
                <Text style={styles.emptyGlobalText}>
                  {t.noMealsPlannedYet}
                </Text>
                <Text style={styles.emptyGlobalSubtext}>
                  Selecciona un día en el calendario para empezar
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      )}

      {/* Modal para añadir recetas */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowAddModal(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Añadir Comida</Text>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <X size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            <Text style={styles.modalLabel}>Momento del día</Text>
            <View style={styles.mealTypeSelector}>
              {MEAL_TYPES.map((type) => (
                <TouchableOpacity
                  key={type.value}
                  style={[
                    styles.mealTypeButton,
                    selectedMealType === type.value && styles.mealTypeButtonActive,
                  ]}
                  onPress={() => setSelectedMealType(type.value as any)}>
                  <Text style={styles.mealTypeEmoji}>{type.emoji}</Text>
                  <Text
                    style={[
                      styles.mealTypeLabel,
                      selectedMealType === type.value && styles.mealTypeLabelActive,
                    ]}>
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.favoritesFilterContainer}>
              <View style={styles.favoritesFilterRow}>
                <View style={styles.favoritesFilterLeft}>
                  <Heart size={18} color={showFavoritesOnly ? '#dc2626' : '#6b7280'} fill={showFavoritesOnly ? '#dc2626' : 'transparent'} />
                  <Text style={styles.favoritesFilterLabel}>Solo favoritos</Text>
                </View>
                <Switch
                  value={showFavoritesOnly}
                  onValueChange={async (value) => {
                    setShowFavoritesOnly(value);
                    await loadRecipes();
                  }}
                  trackColor={{ false: '#374151', true: '#dc2626' }}
                  thumbColor="#ffffff"
                />
              </View>
            </View>

            <View style={styles.searchContainer}>
              <View style={styles.searchBar}>
                <SearchIcon size={20} color="#6b7280" />
                <TextInput
                  placeholder={t.searchRecipesPlaceholder}
                  placeholderTextColor="#6b7280"
                  style={styles.searchInput}
                  value={searchQuery}
                  onChangeText={handleSearch}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => handleSearch('')}>
                    <X size={20} color="#6b7280" />
                  </TouchableOpacity>
                )}
              </View>
            </View>

            <FlatList
              data={searchResults}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <Pressable
                  style={styles.recipeResultCard}
                  onPress={() => handleSelectRecipe(item)}>
                  <Image source={{ uri: item.image_url }} style={styles.recipeResultImage} />
                  <View style={styles.recipeResultInfo}>
                    <Text style={styles.recipeResultName}>{item.name}</Text>
                    <View style={styles.recipeResultMeta}>
                      <View style={styles.recipeResultBadge}>
                        <Clock size={12} color="#ffffff" />
                        <Text style={styles.recipeResultBadgeText}>{item.cooking_time} {t.minutes}</Text>
                      </View>
                      <Text style={styles.recipeResultDifficulty}>
                        {item.difficulty.charAt(0).toUpperCase() + item.difficulty.slice(1)}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              )}
              ListEmptyComponent={
                searchQuery.length > 0 ? (
                  <View style={styles.emptySearchState}>
                    <Text style={styles.emptySearchText}>
                      {t.noRecipesFound} "{searchQuery}"
                    </Text>
                  </View>
                ) : null
              }
            />
          </View>
        </View>
      </Modal>

      {/* Modal de porciones */}
      <Modal
        visible={showServingsModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowServingsModal(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Seleccionar Porciones</Text>
            <TouchableOpacity onPress={() => setShowServingsModal(false)}>
              <X size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            {selectedRecipeForServings && (
              <>
                <View style={styles.recipePreviewCard}>
                  <Image
                    source={{ uri: selectedRecipeForServings.image_url }}
                    style={styles.recipePreviewImage}
                  />
                  <Text style={styles.recipePreviewName}>{selectedRecipeForServings.name}</Text>
                </View>

                <Text style={styles.modalLabel}>Número de porciones</Text>
                <View style={styles.servingsSelector}>
                  <TouchableOpacity
                    style={[styles.servingsButton, servings <= 1 && styles.servingsButtonDisabled]}
                    onPress={() => servings > 1 && setServings(servings - 1)}
                    disabled={servings <= 1}>
                    <Text style={[styles.servingsButtonText, servings <= 1 && styles.servingsButtonTextDisabled]}>
                      −
                    </Text>
                  </TouchableOpacity>
                  <View style={styles.servingsDisplay}>
                    <Text style={styles.servingsNumber}>{servings}</Text>
                    <Text style={styles.servingsLabel}>porciones</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.servingsButton}
                    onPress={() => setServings(servings + 1)}>
                    <Text style={styles.servingsButtonText}>+</Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.confirmButton} onPress={handleAddRecipeToDay}>
                  <Text style={styles.confirmButtonText}>Añadir al Plan</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#1a1a1a',
  },
  tabActive: {
    backgroundColor: '#dc2626',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  calendarCard: {
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  monthButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2d2d2d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthInfo: {
    alignItems: 'center',
  },
  monthText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  yearText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  weekDays: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  weekDay: {
    flex: 1,
    alignItems: 'center',
  },
  weekDayText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarDay: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 8,
  },
  calendarDayToday: {
    backgroundColor: '#374151',
    borderRadius: 8,
  },
  calendarDaySelected: {
    backgroundColor: '#dc2626',
    borderRadius: 8,
  },
  calendarDayWithMeals: {
    borderWidth: 2,
    borderColor: '#10b981',
  },
  mealsIndicator: {
    position: 'absolute',
    top: 4,
    right: 8,
  },
  mealsIndicatorText: {
    fontSize: 16,
    color: '#10b981',
  },
  calendarDayText: {
    fontSize: 15,
    color: '#e5e7eb',
  },
  calendarDayTextToday: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  calendarDayTextSelected: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  selectedDateContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  selectedDateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  selectedDateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#dc2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mealCard: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  mealImage: {
    width: 100,
    height: 100,
    backgroundColor: '#2d2d2d',
  },
  mealInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  mealTime: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '600',
  },
  mealName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 6,
  },
  mealMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  mealMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  mealMetaText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  emptyState: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 15,
    color: '#9ca3af',
    marginTop: 12,
    marginBottom: 16,
  },
  addMealButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#dc2626',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
  },
  addMealButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  upcomingContainer: {
    marginHorizontal: 20,
  },
  upcomingTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  upcomingCard: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
    alignItems: 'center',
  },
  dateCircle: {
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  dateCircleDay: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  dateCircleMonth: {
    fontSize: 11,
    color: '#9ca3af',
    fontWeight: '600',
  },
  upcomingImage: {
    width: 80,
    height: 80,
    backgroundColor: '#2d2d2d',
  },
  upcomingInfo: {
    flex: 1,
    padding: 12,
  },
  upcomingTime: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '600',
    marginBottom: 4,
  },
  upcomingName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  globalContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  summaryCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    gap: 16,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  summaryInfo: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  ingredientsCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  ingredientsList: {
    gap: 8,
  },
  ingredientItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  ingredientText: {
    fontSize: 15,
    color: '#e5e7eb',
    flex: 1,
  },
  ingredientCount: {
    fontSize: 13,
    color: '#9ca3af',
  },
  datePlanCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  datePlanTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  orderedMealCard: {
    flexDirection: 'row',
    backgroundColor: '#2d2d2d',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  orderControls: {
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 12,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  orderedMealContent: {
    flex: 1,
    flexDirection: 'row',
    padding: 12,
  },
  orderedMealImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#374151',
  },
  orderedMealInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  orderedMealName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 6,
  },
  orderedMealMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  orderedMealType: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '600',
  },
  orderedMealTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  orderedMealTime: {
    fontSize: 12,
    color: '#9ca3af',
  },
  emptyGlobalState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyGlobalText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyGlobalSubtext: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
  },
  mealTypeSelector: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  mealTypeButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#1a1a1a',
    borderWidth: 2,
    borderColor: '#2d2d2d',
  },
  mealTypeButtonActive: {
    backgroundColor: '#dc2626',
    borderColor: '#dc2626',
  },
  mealTypeEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  mealTypeLabel: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '600',
  },
  mealTypeLabelActive: {
    color: '#ffffff',
  },
  favoritesFilterContainer: {
    marginBottom: 16,
  },
  favoritesFilterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  favoritesFilterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  favoritesFilterLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
  },
  searchContainer: {
    marginBottom: 20,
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
  recipeResultCard: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  recipeResultImage: {
    width: 100,
    height: 100,
    backgroundColor: '#2d2d2d',
  },
  recipeResultInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  recipeResultName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  recipeResultMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  recipeResultBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10b981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  recipeResultBadgeText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
  recipeResultDifficulty: {
    fontSize: 12,
    color: '#9ca3af',
  },
  emptySearchState: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptySearchText: {
    fontSize: 15,
    color: '#9ca3af',
    textAlign: 'center',
  },
  recipePreviewCard: {
    alignItems: 'center',
    marginBottom: 32,
  },
  recipePreviewImage: {
    width: 120,
    height: 120,
    borderRadius: 16,
    backgroundColor: '#2d2d2d',
    marginBottom: 16,
  },
  recipePreviewName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  servingsSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 32,
  },
  servingsButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#dc2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  servingsButtonDisabled: {
    backgroundColor: '#374151',
  },
  servingsButtonText: {
    fontSize: 32,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  servingsButtonTextDisabled: {
    color: '#6b7280',
  },
  servingsDisplay: {
    alignItems: 'center',
    minWidth: 120,
  },
  servingsNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  servingsLabel: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 4,
  },
  confirmButton: {
    backgroundColor: '#dc2626',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});
