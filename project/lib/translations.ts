export type LanguageCode = 'es' | 'en' | 'fr' | 'de' | 'it' | 'pt';

export interface Translations {
  // Language Selection
  selectLanguage: string;
  chooseLanguage: string;
  continue: string;
  selectLanguagePlaceholder: string;
  
  // Onboarding
  dietaryPreference: string;
  preferredUnits: string;
  veganMode: string;
  plantBasedOnly: string;
  omnivoreMode: string;
  allIngredients: string;
  metric: string;
  imperial: string;
  allergies: string;
  intolerances: string;
  commonAllergens: string;
  ingredientsToMonitor: string;
  selectDietaryPreference: string;
  selectPreferredUnits: string;
  continueButton: string;
  
  // Allergies
  peanuts: string;
  treeNuts: string;
  eggs: string;
  soy: string;
  fish: string;
  shellfish: string;
  dairy: string;
  wheat: string;
  sesame: string;
  mustard: string;
  celery: string;
  sulfites: string;
  
  // Intolerances
  gluten: string;
  lactose: string;
  fructose: string;
  histamine: string;
  sorbitol: string;
  mannitol: string;
  xylitol: string;
  galactose: string;
  sucrose: string;
  maltose: string;
  
  // Home
  welcomeBack: string;
  holidaySpecials: string;
  searchFestiveRecipes: string;
  exploreFestiveTastes: string;
  viewAll: string;
  trendingForChristmas: string;
  specials: string;
  cookies: string;
  dinner: string;
  easy: string;
  medium: string;
  hard: string;
  vegan: string;
  
  // Favorites
  favorites: string;
  searchFavorites: string;
  noFavoritesYet: string;
  startAddingFavorites: string;
  exploreRecipes: string;
  noResultsFound: string;
  tryDifferentTerms: string;
  clearFilters: string;
  removedFromFavorites: string;
  undo: string;
  
  // Search
  searchRecipes: string;
  searchByNameIngredient: string;
  filters: string;
  clearAll: string;
  category: string;
  difficulty: string;
  cookingTime: string;
  veganRecipesOnly: string;
  recipesFound: string;
  all: string;
  appetizers: string;
  soups: string;
  salads: string;
  mainCourse: string;
  desserts: string;
  drinks: string;
  snacks: string;
  under15min: string;
  under30min: string;
  under1hour: string;
  
  // Settings
  preferences: string;
  dietaryPreferenceSetting: string;
  selectDietaryPreferenceHint: string;
  preferredUnitsSetting: string;
  chooseMeasurementSystem: string;
  markAllergies: string;
  markIntolerances: string;
  appSettings: string;
  darkMode: string;
  currentlyEnabled: string;
  language: string;
  about: string;
  aboutApp: string;
  termsAndPrivacy: string;
  helpAndSupport: string;
  share: string;
  deleteAllData: string;
  deleteAllDataConfirm: string;
  deleteAllDataWarning: string;
  deleteAllDataExplanation: string;
  cancel: string;
  delete: string;
  cannotUndo: string;
  
  // Recipe Detail
  ingredients: string;
  instructions: string;
  minutes: string;
  calories: string;
  rating: string;
  reviews: string;
  difficultyLabel: string;
  cookingTimeLabel: string;
  servings: string;
  addToFavorites: string;
  removeFromFavorites: string;
  startCooking: string;
  prep: string;
  cook: string;
  kcal: string;
  startHolidayFeast: string;
  holidayTrivia: string;
  festiveTip: string;
  nutrition: string;
  
  // Cooking Mode
  step: string;
  of: string;
  next: string;
  previous: string;
  finish: string;
  timer: string;
  loading: string;
  elfsTip: string;
  finishCooking: string;
  nextStep: string;
  
  // Not Found
  screenNotFound: string;
  goToHome: string;
  
  // Planner
  mealPlanner: string;
  planYourMeals: string;
  today: string;
  tomorrow: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  snack: string;
  addMeal: string;
  noMealsPlanned: string;
  calendar: string;
  plannerTab: string;
  noRecipesFound: string;
  noRecipesInCategory: string;
  searchResults: string;
  clearSearch: string;
  mostRated: string;
  searchRecipesPlaceholder: string;
  upcomingPlannedMeals: string;
  total: string;
  totalTime: string;
  noMealsPlannedForDay: string;
  noMealsPlannedYet: string;
  ingredientsLabel: string;
  ingredientsList: string;
  unique: string;
  // Days of week
  sun: string;
  mon: string;
  tue: string;
  wed: string;
  thu: string;
  fri: string;
  sat: string;
  // Months
  january: string;
  february: string;
  march: string;
  april: string;
  may: string;
  june: string;
  july: string;
  august: string;
  september: string;
  october: string;
  november: string;
  december: string;
  
  // Categories
  todos: string;
  aperitivos: string;
  sopas: string;
  ensaladas: string;
  platoPrincipal: string;
  postres: string;
  bebidas: string;
  snacks: string;
}

const translations: Record<LanguageCode, Translations> = {
  es: {
    selectLanguage: 'Selecciona tu idioma',
    chooseLanguage: 'Elige el idioma en el que quieres usar la aplicación',
    continue: 'Continuar',
    selectLanguagePlaceholder: 'Selecciona un idioma',
    
    dietaryPreference: 'PREFERENCIA DIETÉTICA',
    preferredUnits: 'UNIDADES PREFERIDAS',
    veganMode: 'Vegano',
    plantBasedOnly: 'Solo plantas',
    omnivoreMode: 'Omnívoro',
    allIngredients: 'Todos los ingredientes',
    metric: 'Métrico',
    imperial: 'Imperial',
    allergies: 'Alergias',
    intolerances: 'Intolerancias',
    commonAllergens: 'Alérgenos comunes a excluir completamente.',
    ingredientsToMonitor: 'Ingredientes a monitorear o limitar.',
    selectDietaryPreference: 'Por favor selecciona una preferencia dietética para continuar',
    selectPreferredUnits: 'Por favor selecciona unidades preferidas para continuar',
    continueButton: 'Continuar →',
    
    peanuts: 'Cacahuetes',
    treeNuts: 'Frutos secos',
    eggs: 'Huevos',
    soy: 'Soja',
    fish: 'Pescado',
    shellfish: 'Mariscos',
    dairy: 'Lácteos',
    wheat: 'Trigo',
    sesame: 'Sésamo',
    mustard: 'Mostaza',
    celery: 'Apio',
    sulfites: 'Sulfitos',
    
    gluten: 'Gluten',
    lactose: 'Lactosa',
    fructose: 'Fructosa',
    histamine: 'Histamina',
    sorbitol: 'Sorbitol',
    mannitol: 'Manitol',
    xylitol: 'Xilitol',
    galactose: 'Galactosa',
    sucrose: 'Sacarosa',
    maltose: 'Maltosa',
    
    welcomeBack: 'BIENVENIDO DE NUEVO',
    holidaySpecials: 'Especiales Navideños',
    searchFestiveRecipes: 'Buscar recetas festivas...',
    exploreFestiveTastes: 'Explorar Sabores Festivos',
    viewAll: 'Ver Todo',
    trendingForChristmas: 'Tendencias para Navidad',
    specials: 'Especiales',
    cookies: 'Galletas',
    dinner: 'Cena',
    easy: 'Fácil',
    medium: 'Medio',
    hard: 'Difícil',
    vegan: 'Vegano',
    
    favorites: 'Favoritos',
    searchFavorites: 'Buscar en favoritos...',
    noFavoritesYet: 'No hay favoritos aún',
    startAddingFavorites: 'Comienza añadiendo tus recetas favoritas para verlas aquí',
    exploreRecipes: 'Explorar Recetas',
    noResultsFound: 'No se encontraron resultados',
    tryDifferentTerms: 'Intenta con otros términos de búsqueda o cambia la categoría',
    clearFilters: 'Limpiar Filtros',
    removedFromFavorites: 'Receta eliminada de favoritos',
    undo: 'Deshacer',
    
    searchRecipes: 'Buscar Recetas',
    searchByNameIngredient: 'Buscar por nombre, ingrediente...',
    filters: 'Filtros',
    clearAll: 'Limpiar Todo',
    category: 'CATEGORÍA',
    difficulty: 'DIFICULTAD',
    cookingTime: 'TIEMPO DE COCCIÓN',
    veganRecipesOnly: 'Solo Recetas Veganas',
    recipesFound: 'recetas encontradas',
    all: 'Todos',
    appetizers: 'Aperitivos',
    soups: 'Sopas',
    salads: 'Ensaladas',
    mainCourse: 'Plato Principal',
    desserts: 'Postres',
    drinks: 'Bebidas',
    snacks: 'Snacks',
    under15min: 'Menos de 15 min',
    under30min: 'Menos de 30 min',
    under1hour: 'Menos de 1 hora',
    
    preferences: 'Preferencias',
    dietaryPreferenceSetting: 'PREFERENCIA DIETÉTICA',
    selectDietaryPreferenceHint: 'Selecciona tu preferencia alimentaria',
    preferredUnitsSetting: 'UNIDADES PREFERIDAS',
    chooseMeasurementSystem: 'Elige el sistema de medidas que prefieres',
    markAllergies: 'Marca las alergias que tengas',
    markIntolerances: 'Marca las intolerancias que tengas',
    appSettings: 'Configuración de la App',
    darkMode: 'Modo Oscuro',
    currentlyEnabled: 'Actualmente activado',
    language: 'Idioma',
    about: 'Acerca de',
    aboutApp: 'Acerca de la App',
    termsAndPrivacy: 'Términos y Privacidad',
    helpAndSupport: 'Ayuda y Soporte',
    share: 'Compartir',
    deleteAllData: 'Borrar Todos los Datos',
    deleteAllDataConfirm: '¿Borrar todos los datos?',
    deleteAllDataWarning: 'Esta acción no se puede deshacer.',
    deleteAllDataExplanation: 'Esta acción eliminará permanentemente todas tus preferencias, favoritos y configuración. Tendrás que configurar la aplicación desde el principio.',
    cancel: 'Cancelar',
    delete: 'Borrar',
    cannotUndo: 'Esta acción no se puede deshacer.',
    
    ingredients: 'Ingredientes',
    instructions: 'Instrucciones',
    minutes: 'min',
    calories: 'kcal',
    rating: 'Rating',
    reviews: 'reseñas',
    difficultyLabel: 'Dificultad',
    cookingTimeLabel: 'Tiempo de cocción',
    servings: 'Porciones',
    addToFavorites: 'Añadir a favoritos',
    removeFromFavorites: 'Eliminar de favoritos',
    startCooking: 'Comenzar a Cocinar',
    prep: 'PREP',
    cook: 'COCINA',
    kcal: 'KCAL',
    startHolidayFeast: 'Iniciar Fiesta Navideña',
    holidayTrivia: 'CURIOSIDADES NAVIDEÑAS',
    festiveTip: 'CONSEJO FESTIVO',
    nutrition: 'Nutrición',
    
    step: 'Paso',
    of: 'de',
    next: 'Siguiente',
    previous: 'Anterior',
    finish: 'Finalizar',
    timer: 'Temporizador',
    loading: 'Cargando...',
    elfsTip: 'Consejo del Elfo',
    finishCooking: 'Terminar de Cocinar',
    nextStep: 'Siguiente Paso',
    
    screenNotFound: 'Esta pantalla no existe.',
    goToHome: 'Ir a la pantalla principal',
    
    mealPlanner: 'Planificador',
    planYourMeals: 'Planifica tus comidas',
    today: 'Hoy',
    tomorrow: 'Mañana',
    breakfast: 'Desayuno',
    lunch: 'Almuerzo',
    dinner: 'Cena',
    snack: 'Snack',
    addMeal: 'Añadir Comida',
    noMealsPlanned: 'No hay comidas planificadas',
    calendar: 'Calendario',
    plannerTab: 'Planificadora',
    noRecipesFound: 'No se encontraron recetas para',
    searchRecipesPlaceholder: 'Buscar recetas...',
    sun: 'Dom',
    mon: 'Lun',
    tue: 'Mar',
    wed: 'Mié',
    thu: 'Jue',
    fri: 'Vie',
    sat: 'Sáb',
    january: 'Enero',
    february: 'Febrero',
    march: 'Marzo',
    april: 'Abril',
    may: 'Mayo',
    june: 'Junio',
    july: 'Julio',
    august: 'Agosto',
    september: 'Septiembre',
    october: 'Octubre',
    november: 'Noviembre',
    december: 'Diciembre',
    upcomingPlannedMeals: 'Próximas Comidas Planificadas',
    total: 'Total',
    totalTime: 'Tiempo Total',
    noMealsPlannedForDay: 'No hay comidas planificadas para este día',
    noMealsPlannedYet: 'No hay comidas planificadas aún',
    ingredientsLabel: 'Ingredientes',
    unique: 'únicos',
    
    todos: 'Todos',
    aperitivos: 'Aperitivos',
    sopas: 'Sopas',
    ensaladas: 'Ensaladas',
    platoPrincipal: 'Plato Principal',
    postres: 'Postres',
    bebidas: 'Bebidas',
    snacks: 'Snacks',
  },
  
  en: {
    selectLanguage: 'Select your language',
    chooseLanguage: 'Choose the language you want to use the app in',
    continue: 'Continue',
    selectLanguagePlaceholder: 'Select a language',
    
    dietaryPreference: 'DIETARY PREFERENCE',
    preferredUnits: 'PREFERRED UNITS',
    veganMode: 'Vegan Mode',
    plantBasedOnly: 'Plant-based only',
    omnivoreMode: 'Omnivore Mode',
    allIngredients: 'All ingredients',
    metric: 'Metric',
    imperial: 'Imperial',
    allergies: 'Allergies',
    intolerances: 'Intolerances',
    commonAllergens: 'Common allergens to exclude completely.',
    ingredientsToMonitor: 'Ingredients to monitor or limit.',
    selectDietaryPreference: 'Please select a dietary preference to continue',
    selectPreferredUnits: 'Please select preferred units to continue',
    continueButton: 'Continue →',
    
    peanuts: 'Peanuts',
    treeNuts: 'Tree Nuts',
    eggs: 'Eggs',
    soy: 'Soy',
    fish: 'Fish',
    shellfish: 'Shellfish',
    dairy: 'Dairy',
    wheat: 'Wheat',
    sesame: 'Sesame',
    mustard: 'Mustard',
    celery: 'Celery',
    sulfites: 'Sulfites',
    
    gluten: 'Gluten',
    lactose: 'Lactose',
    fructose: 'Fructose',
    histamine: 'Histamine',
    sorbitol: 'Sorbitol',
    mannitol: 'Mannitol',
    xylitol: 'Xylitol',
    galactose: 'Galactose',
    sucrose: 'Sucrose',
    maltose: 'Maltose',
    
    welcomeBack: 'WELCOME BACK',
    holidaySpecials: 'Holiday Specials',
    searchFestiveRecipes: 'Search festive recipes...',
    exploreFestiveTastes: 'Explore Festive Tastes',
    viewAll: 'View All',
    trendingForChristmas: 'Trending for Christmas',
    specials: 'Specials',
    cookies: 'Cookies',
    dinner: 'Dinner',
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    vegan: 'Vegan',
    
    favorites: 'Favorites',
    searchFavorites: 'Search in favorites...',
    noFavoritesYet: 'No favorites yet',
    startAddingFavorites: 'Start adding your favorite recipes to see them here',
    exploreRecipes: 'Explore Recipes',
    noResultsFound: 'No results found',
    tryDifferentTerms: 'Try with different search terms or change the category',
    clearFilters: 'Clear Filters',
    removedFromFavorites: 'Recipe removed from favorites',
    undo: 'Undo',
    
    searchRecipes: 'Search Recipes',
    searchByNameIngredient: 'Search by name, ingredient...',
    filters: 'Filters',
    clearAll: 'Clear All',
    category: 'CATEGORY',
    difficulty: 'DIFFICULTY',
    cookingTime: 'COOKING TIME',
    veganRecipesOnly: 'Vegan Recipes Only',
    recipesFound: 'recipes found',
    all: 'All',
    appetizers: 'Appetizers',
    soups: 'Soups',
    salads: 'Salads',
    mainCourse: 'Main Course',
    desserts: 'Desserts',
    drinks: 'Drinks',
    snacks: 'Snacks',
    under15min: 'Under 15 min',
    under30min: 'Under 30 min',
    under1hour: 'Under 1 hour',
    
    preferences: 'Preferences',
    dietaryPreferenceSetting: 'DIETARY PREFERENCE',
    selectDietaryPreferenceHint: 'Select your dietary preference',
    preferredUnitsSetting: 'PREFERRED UNITS',
    chooseMeasurementSystem: 'Choose the measurement system you prefer',
    markAllergies: 'Mark the allergies you have',
    markIntolerances: 'Mark the intolerances you have',
    appSettings: 'App Settings',
    darkMode: 'Dark Mode',
    currentlyEnabled: 'Currently enabled',
    language: 'Language',
    about: 'About',
    aboutApp: 'About the App',
    termsAndPrivacy: 'Terms and Privacy',
    helpAndSupport: 'Help and Support',
    share: 'Share',
    deleteAllData: 'Delete All Data',
    deleteAllDataConfirm: 'Delete all data?',
    deleteAllDataWarning: 'This action cannot be undone.',
    deleteAllDataExplanation: 'This action will permanently delete all your preferences, favorites, and settings. You will need to configure the app from scratch.',
    cancel: 'Cancel',
    delete: 'Delete',
    cannotUndo: 'This action cannot be undone.',
    
    ingredients: 'Ingredients',
    instructions: 'Instructions',
    minutes: 'min',
    calories: 'kcal',
    rating: 'Rating',
    reviews: 'reviews',
    difficultyLabel: 'Difficulty',
    cookingTimeLabel: 'Cooking Time',
    servings: 'Servings',
    addToFavorites: 'Add to Favorites',
    removeFromFavorites: 'Remove from Favorites',
    startCooking: 'Start Cooking',
    prep: 'PREP',
    cook: 'COOK',
    kcal: 'KCAL',
    startHolidayFeast: 'Start Holiday Feast',
    holidayTrivia: 'HOLIDAY TRIVIA',
    festiveTip: 'FESTIVE TIP',
    nutrition: 'Nutrition',
    
    step: 'Step',
    of: 'of',
    next: 'Next',
    previous: 'Previous',
    finish: 'Finish',
    timer: 'Timer',
    loading: 'Loading...',
    elfsTip: 'Elf\'s Tip',
    finishCooking: 'Finish Cooking',
    nextStep: 'Next Step',
    
    screenNotFound: 'This screen doesn\'t exist.',
    goToHome: 'Go to home screen!',
    
    mealPlanner: 'Meal Planner',
    planYourMeals: 'Plan your meals',
    today: 'Today',
    tomorrow: 'Tomorrow',
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner',
    snack: 'Snack',
    addMeal: 'Add Meal',
    noMealsPlanned: 'No meals planned',
    calendar: 'Calendar',
    plannerTab: 'Planner',
    noRecipesFound: 'No recipes found for',
    noRecipesInCategory: 'No recipes in this category',
    searchResults: 'Search results',
    clearSearch: 'Clear search',
    mostRated: 'Most rated',
    searchRecipesPlaceholder: 'Search recipes...',
    sun: 'Sun',
    mon: 'Mon',
    tue: 'Tue',
    wed: 'Wed',
    thu: 'Thu',
    fri: 'Fri',
    sat: 'Sat',
    january: 'January',
    february: 'February',
    march: 'March',
    april: 'April',
    may: 'May',
    june: 'June',
    july: 'July',
    august: 'August',
    september: 'September',
    october: 'October',
    november: 'November',
    december: 'December',
    upcomingPlannedMeals: 'Upcoming Planned Meals',
    total: 'Total',
    totalTime: 'Total Time',
    noMealsPlannedForDay: 'No meals planned for this day',
    noMealsPlannedYet: 'No meals planned yet',
    ingredientsLabel: 'Ingredients',
    ingredientsList: 'Ingredients List',
    unique: 'unique',
    
    todos: 'All',
    aperitivos: 'Appetizers',
    sopas: 'Soups',
    ensaladas: 'Salads',
    platoPrincipal: 'Main Course',
    postres: 'Desserts',
    bebidas: 'Drinks',
    snacks: 'Snacks',
  },
  
  fr: {
    selectLanguage: 'Sélectionnez votre langue',
    chooseLanguage: 'Choisissez la langue dans laquelle vous souhaitez utiliser l\'application',
    continue: 'Continuer',
    selectLanguagePlaceholder: 'Sélectionnez une langue',
    
    dietaryPreference: 'PRÉFÉRENCE ALIMENTAIRE',
    preferredUnits: 'UNITÉS PRÉFÉRÉES',
    veganMode: 'Mode Végan',
    plantBasedOnly: 'Végétalien uniquement',
    omnivoreMode: 'Mode Omnivore',
    allIngredients: 'Tous les ingrédients',
    metric: 'Métrique',
    imperial: 'Impérial',
    allergies: 'Allergies',
    intolerances: 'Intolérances',
    commonAllergens: 'Allergènes courants à exclure complètement.',
    ingredientsToMonitor: 'Ingrédients à surveiller ou limiter.',
    selectDietaryPreference: 'Veuillez sélectionner une préférence alimentaire pour continuer',
    selectPreferredUnits: 'Veuillez sélectionner les unités préférées pour continuer',
    continueButton: 'Continuer →',
    
    peanuts: 'Arachides',
    treeNuts: 'Fruits à coque',
    eggs: 'Œufs',
    soy: 'Soja',
    fish: 'Poisson',
    shellfish: 'Crustacés',
    dairy: 'Produits laitiers',
    wheat: 'Blé',
    sesame: 'Sésame',
    mustard: 'Moutarde',
    celery: 'Céleri',
    sulfites: 'Sulfites',
    
    gluten: 'Gluten',
    lactose: 'Lactose',
    fructose: 'Fructose',
    histamine: 'Histamine',
    sorbitol: 'Sorbitol',
    mannitol: 'Mannitol',
    xylitol: 'Xylitol',
    galactose: 'Galactose',
    sucrose: 'Saccharose',
    maltose: 'Maltose',
    
    welcomeBack: 'BIENVENUE',
    holidaySpecials: 'Spécialités des Fêtes',
    searchFestiveRecipes: 'Rechercher des recettes festives...',
    exploreFestiveTastes: 'Découvrir les Saveurs Festives',
    viewAll: 'Voir Tout',
    trendingForChristmas: 'Tendances pour Noël',
    specials: 'Spéciaux',
    cookies: 'Biscuits',
    dinner: 'Dîner',
    easy: 'Facile',
    medium: 'Moyen',
    hard: 'Difficile',
    vegan: 'Végan',
    
    favorites: 'Favoris',
    searchFavorites: 'Rechercher dans les favoris...',
    noFavoritesYet: 'Aucun favori pour le moment',
    startAddingFavorites: 'Commencez à ajouter vos recettes favorites pour les voir ici',
    exploreRecipes: 'Explorer les Recettes',
    noResultsFound: 'Aucun résultat trouvé',
    tryDifferentTerms: 'Essayez avec d\'autres termes de recherche ou changez la catégorie',
    clearFilters: 'Effacer les Filtres',
    removedFromFavorites: 'Recette retirée des favoris',
    undo: 'Annuler',
    
    searchRecipes: 'Rechercher des Recettes',
    searchByNameIngredient: 'Rechercher par nom, ingrédient...',
    filters: 'Filtres',
    clearAll: 'Tout Effacer',
    category: 'CATÉGORIE',
    difficulty: 'DIFFICULTÉ',
    cookingTime: 'TEMPS DE CUISSON',
    veganRecipesOnly: 'Recettes Véganes Uniquement',
    recipesFound: 'recettes trouvées',
    all: 'Tous',
    appetizers: 'Apéritifs',
    soups: 'Soupes',
    salads: 'Salades',
    mainCourse: 'Plat Principal',
    desserts: 'Desserts',
    drinks: 'Boissons',
    snacks: 'Collations',
    under15min: 'Moins de 15 min',
    under30min: 'Moins de 30 min',
    under1hour: 'Moins d\'1 heure',
    
    preferences: 'Préférences',
    dietaryPreferenceSetting: 'PRÉFÉRENCE ALIMENTAIRE',
    selectDietaryPreferenceHint: 'Sélectionnez votre préférence alimentaire',
    preferredUnitsSetting: 'UNITÉS PRÉFÉRÉES',
    chooseMeasurementSystem: 'Choisissez le système de mesure que vous préférez',
    markAllergies: 'Marquez les allergies que vous avez',
    markIntolerances: 'Marquez les intolérances que vous avez',
    appSettings: 'Paramètres de l\'App',
    darkMode: 'Mode Sombre',
    currentlyEnabled: 'Actuellement activé',
    language: 'Langue',
    about: 'À Propos',
    aboutApp: 'À Propos de l\'App',
    termsAndPrivacy: 'Conditions et Confidentialité',
    helpAndSupport: 'Aide et Support',
    share: 'Partager',
    deleteAllData: 'Supprimer Toutes les Données',
    deleteAllDataConfirm: 'Supprimer toutes les données?',
    deleteAllDataWarning: 'Cette action ne peut pas être annulée.',
    deleteAllDataExplanation: 'Cette action supprimera définitivement toutes vos préférences, favoris et paramètres. Vous devrez configurer l\'application à partir de zéro.',
    cancel: 'Annuler',
    delete: 'Supprimer',
    cannotUndo: 'Cette action ne peut pas être annulée.',
    
    ingredients: 'Ingrédients',
    instructions: 'Instructions',
    minutes: 'min',
    calories: 'kcal',
    rating: 'Note',
    reviews: 'avis',
    difficultyLabel: 'Difficulté',
    cookingTimeLabel: 'Temps de cuisson',
    servings: 'Portions',
    addToFavorites: 'Ajouter aux Favoris',
    removeFromFavorites: 'Retirer des Favoris',
    startCooking: 'Commencer la Cuisine',
    prep: 'PRÉP',
    cook: 'CUISSON',
    kcal: 'KCAL',
    startHolidayFeast: 'Commencer le Festin des Fêtes',
    holidayTrivia: 'ANECDOTES DES FÊTES',
    festiveTip: 'CONSEIL FESTIF',
    nutrition: 'Nutrition',
    
    step: 'Étape',
    of: 'sur',
    next: 'Suivant',
    previous: 'Précédent',
    finish: 'Terminer',
    timer: 'Minuteur',
    loading: 'Chargement...',
    elfsTip: 'Conseil de l\'Elfe',
    finishCooking: 'Terminer la Cuisine',
    nextStep: 'Étape Suivante',
    
    screenNotFound: 'Cet écran n\'existe pas.',
    goToHome: 'Aller à l\'écran d\'accueil',
    
    mealPlanner: 'Planificateur de Repas',
    planYourMeals: 'Planifiez vos repas',
    today: 'Aujourd\'hui',
    tomorrow: 'Demain',
    breakfast: 'Petit-déjeuner',
    lunch: 'Déjeuner',
    dinner: 'Dîner',
    snack: 'Collation',
    addMeal: 'Ajouter un Repas',
    noMealsPlanned: 'Aucun repas planifié',
    calendar: 'Calendrier',
    plannerTab: 'Planificateur',
    noRecipesFound: 'Aucune recette trouvée pour',
    noRecipesInCategory: 'Aucune recette dans cette catégorie',
    searchResults: 'Résultats de recherche',
    clearSearch: 'Effacer la recherche',
    mostRated: 'Les mieux notées',
    searchRecipesPlaceholder: 'Rechercher des recettes...',
    sun: 'Dim',
    mon: 'Lun',
    tue: 'Mar',
    wed: 'Mer',
    thu: 'Jeu',
    fri: 'Ven',
    sat: 'Sam',
    january: 'Janvier',
    february: 'Février',
    march: 'Mars',
    april: 'Avril',
    may: 'Mai',
    june: 'Juin',
    july: 'Juillet',
    august: 'Août',
    september: 'Septembre',
    october: 'Octobre',
    november: 'Novembre',
    december: 'Décembre',
    upcomingPlannedMeals: 'Repas Prévus à Venir',
    total: 'Total',
    totalTime: 'Temps Total',
    noMealsPlannedForDay: 'Aucun repas prévu pour ce jour',
    noMealsPlannedYet: 'Aucun repas prévu pour le moment',
    ingredientsLabel: 'Ingrédients',
    ingredientsList: 'Liste des Ingrédients',
    unique: 'uniques',
    
    todos: 'Tous',
    aperitivos: 'Apéritifs',
    sopas: 'Soupes',
    ensaladas: 'Salades',
    platoPrincipal: 'Plat Principal',
    postres: 'Desserts',
    bebidas: 'Boissons',
    snacks: 'Collations',
  },
  
  de: {
    selectLanguage: 'Wählen Sie Ihre Sprache',
    chooseLanguage: 'Wählen Sie die Sprache aus, in der Sie die App verwenden möchten',
    continue: 'Weiter',
    selectLanguagePlaceholder: 'Sprache auswählen',
    
    dietaryPreference: 'ERNÄHRUNGSVORLIEBE',
    preferredUnits: 'BEVORZUGTE EINHEITEN',
    veganMode: 'Vegan-Modus',
    plantBasedOnly: 'Nur pflanzlich',
    omnivoreMode: 'Allesfresser-Modus',
    allIngredients: 'Alle Zutaten',
    metric: 'Metrisch',
    imperial: 'Imperial',
    allergies: 'Allergien',
    intolerances: 'Unverträglichkeiten',
    commonAllergens: 'Häufige Allergene, die vollständig ausgeschlossen werden sollen.',
    ingredientsToMonitor: 'Zutaten, die überwacht oder begrenzt werden sollen.',
    selectDietaryPreference: 'Bitte wählen Sie eine Ernährungsvorliebe aus, um fortzufahren',
    selectPreferredUnits: 'Bitte wählen Sie bevorzugte Einheiten aus, um fortzufahren',
    continueButton: 'Weiter →',
    
    peanuts: 'Erdnüsse',
    treeNuts: 'Baumnüsse',
    eggs: 'Eier',
    soy: 'Soja',
    fish: 'Fisch',
    shellfish: 'Schalentiere',
    dairy: 'Milchprodukte',
    wheat: 'Weizen',
    sesame: 'Sesam',
    mustard: 'Senf',
    celery: 'Sellerie',
    sulfites: 'Sulfite',
    
    gluten: 'Gluten',
    lactose: 'Laktose',
    fructose: 'Fruktose',
    histamine: 'Histamin',
    sorbitol: 'Sorbit',
    mannitol: 'Mannit',
    xylitol: 'Xylit',
    galactose: 'Galaktose',
    sucrose: 'Saccharose',
    maltose: 'Maltose',
    
    welcomeBack: 'WILLKOMMEN ZURÜCK',
    holidaySpecials: 'Feiertagsspezialitäten',
    searchFestiveRecipes: 'Festliche Rezepte suchen...',
    exploreFestiveTastes: 'Festliche Aromen Erkunden',
    viewAll: 'Alle Anzeigen',
    trendingForChristmas: 'Weihnachtstrends',
    specials: 'Specials',
    cookies: 'Kekse',
    dinner: 'Abendessen',
    easy: 'Einfach',
    medium: 'Mittel',
    hard: 'Schwer',
    vegan: 'Vegan',
    
    favorites: 'Favoriten',
    searchFavorites: 'In Favoriten suchen...',
    noFavoritesYet: 'Noch keine Favoriten',
    startAddingFavorites: 'Beginnen Sie damit, Ihre Lieblingsrezepte hinzuzufügen, um sie hier zu sehen',
    exploreRecipes: 'Rezepte Erkunden',
    noResultsFound: 'Keine Ergebnisse gefunden',
    tryDifferentTerms: 'Versuchen Sie es mit anderen Suchbegriffen oder ändern Sie die Kategorie',
    clearFilters: 'Filter Löschen',
    removedFromFavorites: 'Rezept aus Favoriten entfernt',
    undo: 'Rückgängig',
    
    searchRecipes: 'Rezepte Suchen',
    searchByNameIngredient: 'Nach Name, Zutat suchen...',
    filters: 'Filter',
    clearAll: 'Alles Löschen',
    category: 'KATEGORIE',
    difficulty: 'SCHWIERIGKEIT',
    cookingTime: 'KOCHZEIT',
    veganRecipesOnly: 'Nur Vegane Rezepte',
    recipesFound: 'Rezepte gefunden',
    all: 'Alle',
    appetizers: 'Vorspeisen',
    soups: 'Suppen',
    salads: 'Salate',
    mainCourse: 'Hauptgericht',
    desserts: 'Desserts',
    drinks: 'Getränke',
    snacks: 'Snacks',
    under15min: 'Unter 15 Min',
    under30min: 'Unter 30 Min',
    under1hour: 'Unter 1 Stunde',
    
    preferences: 'Einstellungen',
    dietaryPreferenceSetting: 'ERNÄHRUNGSVORLIEBE',
    selectDietaryPreferenceHint: 'Wählen Sie Ihre Ernährungsvorliebe',
    preferredUnitsSetting: 'BEVORZUGTE EINHEITEN',
    chooseMeasurementSystem: 'Wählen Sie das Maßsystem, das Sie bevorzugen',
    markAllergies: 'Markieren Sie die Allergien, die Sie haben',
    markIntolerances: 'Markieren Sie die Unverträglichkeiten, die Sie haben',
    appSettings: 'App-Einstellungen',
    darkMode: 'Dunkler Modus',
    currentlyEnabled: 'Derzeit aktiviert',
    language: 'Sprache',
    about: 'Über',
    aboutApp: 'Über die App',
    termsAndPrivacy: 'Bedingungen und Datenschutz',
    helpAndSupport: 'Hilfe und Support',
    share: 'Teilen',
    deleteAllData: 'Alle Daten Löschen',
    deleteAllDataConfirm: 'Alle Daten löschen?',
    deleteAllDataWarning: 'Diese Aktion kann nicht rückgängig gemacht werden.',
    deleteAllDataExplanation: 'Diese Aktion löscht dauerhaft alle Ihre Einstellungen, Favoriten und Konfigurationen. Sie müssen die App von Grund auf neu konfigurieren.',
    cancel: 'Abbrechen',
    delete: 'Löschen',
    cannotUndo: 'Diese Aktion kann nicht rückgängig gemacht werden.',
    
    ingredients: 'Zutaten',
    instructions: 'Anweisungen',
    minutes: 'Min',
    calories: 'kcal',
    rating: 'Bewertung',
    reviews: 'Bewertungen',
    difficultyLabel: 'Schwierigkeit',
    cookingTimeLabel: 'Kochzeit',
    servings: 'Portionen',
    addToFavorites: 'Zu Favoriten Hinzufügen',
    removeFromFavorites: 'Aus Favoriten Entfernen',
    startCooking: 'Kochen Beginnen',
    prep: 'VORB.',
    cook: 'KOCHEN',
    kcal: 'KCAL',
    startHolidayFeast: 'Festessen Beginnen',
    holidayTrivia: 'FEIERTAGSTRIVIA',
    festiveTip: 'FESTLICHER TIPP',
    nutrition: 'Ernährung',
    
    step: 'Schritt',
    of: 'von',
    next: 'Weiter',
    previous: 'Zurück',
    finish: 'Beenden',
    timer: 'Timer',
    loading: 'Laden...',
    elfsTip: 'Tipp des Elfen',
    finishCooking: 'Kochen Beenden',
    nextStep: 'Nächster Schritt',
    
    screenNotFound: 'Dieser Bildschirm existiert nicht.',
    goToHome: 'Zur Startseite',
    
    mealPlanner: 'Mahlzeitenplaner',
    planYourMeals: 'Planen Sie Ihre Mahlzeiten',
    today: 'Heute',
    tomorrow: 'Morgen',
    breakfast: 'Frühstück',
    lunch: 'Mittagessen',
    dinner: 'Abendessen',
    snack: 'Snack',
    addMeal: 'Mahlzeit Hinzufügen',
    noMealsPlanned: 'Keine Mahlzeiten geplant',
    calendar: 'Kalender',
    plannerTab: 'Planer',
    noRecipesFound: 'Keine Rezepte gefunden für',
    noRecipesInCategory: 'Keine Rezepte in dieser Kategorie',
    searchResults: 'Suchergebnisse',
    clearSearch: 'Suche löschen',
    mostRated: 'Am besten bewertet',
    searchRecipesPlaceholder: 'Rezepte suchen...',
    sun: 'So',
    mon: 'Mo',
    tue: 'Di',
    wed: 'Mi',
    thu: 'Do',
    fri: 'Fr',
    sat: 'Sa',
    january: 'Januar',
    february: 'Februar',
    march: 'März',
    april: 'April',
    may: 'Mai',
    june: 'Juni',
    july: 'Juli',
    august: 'August',
    september: 'September',
    october: 'Oktober',
    november: 'November',
    december: 'Dezember',
    upcomingPlannedMeals: 'Bevorstehende Geplante Mahlzeiten',
    total: 'Gesamt',
    totalTime: 'Gesamtzeit',
    noMealsPlannedForDay: 'Keine Mahlzeiten für diesen Tag geplant',
    noMealsPlannedYet: 'Noch keine Mahlzeiten geplant',
    ingredientsLabel: 'Zutaten',
    ingredientsList: 'Zutatenliste',
    unique: 'einzigartig',
    
    todos: 'Alle',
    aperitivos: 'Vorspeisen',
    sopas: 'Suppen',
    ensaladas: 'Salate',
    platoPrincipal: 'Hauptgericht',
    postres: 'Desserts',
    bebidas: 'Getränke',
    snacks: 'Snacks',
  },
  
  it: {
    selectLanguage: 'Seleziona la tua lingua',
    chooseLanguage: 'Scegli la lingua in cui vuoi usare l\'app',
    continue: 'Continua',
    selectLanguagePlaceholder: 'Seleziona una lingua',
    
    dietaryPreference: 'PREFERENZA ALIMENTARE',
    preferredUnits: 'UNITÀ PREFERITE',
    veganMode: 'Modalità Vegana',
    plantBasedOnly: 'Solo vegetale',
    omnivoreMode: 'Modalità Onnivora',
    allIngredients: 'Tutti gli ingredienti',
    metric: 'Metrico',
    imperial: 'Imperiale',
    allergies: 'Allergie',
    intolerances: 'Intolleranze',
    commonAllergens: 'Allergeni comuni da escludere completamente.',
    ingredientsToMonitor: 'Ingredienti da monitorare o limitare.',
    selectDietaryPreference: 'Seleziona una preferenza alimentare per continuare',
    selectPreferredUnits: 'Seleziona le unità preferite per continuare',
    continueButton: 'Continua →',
    
    peanuts: 'Arachidi',
    treeNuts: 'Frutta a guscio',
    eggs: 'Uova',
    soy: 'Soia',
    fish: 'Pesce',
    shellfish: 'Crostacei',
    dairy: 'Latticini',
    wheat: 'Grano',
    sesame: 'Sesamo',
    mustard: 'Senape',
    celery: 'Sedano',
    sulfites: 'Solfiti',
    
    gluten: 'Glutine',
    lactose: 'Lattosio',
    fructose: 'Fruttosio',
    histamine: 'Istamina',
    sorbitol: 'Sorbitolo',
    mannitol: 'Mannitolo',
    xylitol: 'Xilitolo',
    galactose: 'Galattosio',
    sucrose: 'Saccarosio',
    maltose: 'Maltosio',
    
    welcomeBack: 'BENTORNATO',
    holidaySpecials: 'Speciali delle Feste',
    searchFestiveRecipes: 'Cerca ricette festive...',
    exploreFestiveTastes: 'Esplora i Sapori Festivi',
    viewAll: 'Vedi Tutto',
    trendingForChristmas: 'Tendenze per Natale',
    specials: 'Speciali',
    cookies: 'Biscotti',
    dinner: 'Cena',
    easy: 'Facile',
    medium: 'Medio',
    hard: 'Difficile',
    vegan: 'Vegano',
    
    favorites: 'Preferiti',
    searchFavorites: 'Cerca nei preferiti...',
    noFavoritesYet: 'Ancora nessun preferito',
    startAddingFavorites: 'Inizia ad aggiungere le tue ricette preferite per vederle qui',
    exploreRecipes: 'Esplora le Ricette',
    noResultsFound: 'Nessun risultato trovato',
    tryDifferentTerms: 'Prova con termini di ricerca diversi o cambia categoria',
    clearFilters: 'Cancella Filtri',
    removedFromFavorites: 'Ricetta rimossa dai preferiti',
    undo: 'Annulla',
    
    searchRecipes: 'Cerca Ricette',
    searchByNameIngredient: 'Cerca per nome, ingrediente...',
    filters: 'Filtri',
    clearAll: 'Cancella Tutto',
    category: 'CATEGORIA',
    difficulty: 'DIFFICOLTÀ',
    cookingTime: 'TEMPO DI COTTURA',
    veganRecipesOnly: 'Solo Ricette Vegane',
    recipesFound: 'ricette trovate',
    all: 'Tutti',
    appetizers: 'Antipasti',
    soups: 'Zuppe',
    salads: 'Insalate',
    mainCourse: 'Piatto Principale',
    desserts: 'Dolci',
    drinks: 'Bevande',
    snacks: 'Spuntini',
    under15min: 'Meno di 15 min',
    under30min: 'Meno di 30 min',
    under1hour: 'Meno di 1 ora',
    
    preferences: 'Preferenze',
    dietaryPreferenceSetting: 'PREFERENZA ALIMENTARE',
    selectDietaryPreferenceHint: 'Seleziona la tua preferenza alimentare',
    preferredUnitsSetting: 'UNITÀ PREFERITE',
    chooseMeasurementSystem: 'Scegli il sistema di misurazione che preferisci',
    markAllergies: 'Segna le allergie che hai',
    markIntolerances: 'Segna le intolleranze che hai',
    appSettings: 'Impostazioni App',
    darkMode: 'Modalità Scura',
    currentlyEnabled: 'Attualmente attivato',
    language: 'Lingua',
    about: 'Informazioni',
    aboutApp: 'Informazioni sull\'App',
    termsAndPrivacy: 'Termini e Privacy',
    helpAndSupport: 'Aiuto e Supporto',
    share: 'Condividi',
    deleteAllData: 'Elimina Tutti i Dati',
    deleteAllDataConfirm: 'Eliminare tutti i dati?',
    deleteAllDataWarning: 'Questa azione non può essere annullata.',
    deleteAllDataExplanation: 'Questa azione eliminerà permanentemente tutte le tue preferenze, preferiti e impostazioni. Dovrai configurare l\'app da zero.',
    cancel: 'Annulla',
    delete: 'Elimina',
    cannotUndo: 'Questa azione non può essere annullata.',
    
    ingredients: 'Ingredienti',
    instructions: 'Istruzioni',
    minutes: 'min',
    calories: 'kcal',
    rating: 'Valutazione',
    reviews: 'recensioni',
    difficultyLabel: 'Difficoltà',
    cookingTimeLabel: 'Tempo di cottura',
    servings: 'Porzioni',
    addToFavorites: 'Aggiungi ai Preferiti',
    removeFromFavorites: 'Rimuovi dai Preferiti',
    startCooking: 'Inizia a Cucinare',
    prep: 'PREP',
    cook: 'CUCINA',
    kcal: 'KCAL',
    startHolidayFeast: 'Inizia il Banchetto delle Feste',
    holidayTrivia: 'CURIOSITÀ FESTIVE',
    festiveTip: 'CONSIGLIO FESTIVO',
    nutrition: 'Nutrizione',
    
    step: 'Passo',
    of: 'di',
    next: 'Successivo',
    previous: 'Precedente',
    finish: 'Termina',
    timer: 'Timer',
    loading: 'Caricamento...',
    elfsTip: 'Consiglio dell\'Elfo',
    finishCooking: 'Termina di Cucinare',
    nextStep: 'Passo Successivo',
    
    screenNotFound: 'Questa schermata non esiste.',
    goToHome: 'Vai alla schermata iniziale',
    
    mealPlanner: 'Pianificatore Pasti',
    planYourMeals: 'Pianifica i tuoi pasti',
    today: 'Oggi',
    tomorrow: 'Domani',
    breakfast: 'Colazione',
    lunch: 'Pranzo',
    dinner: 'Cena',
    snack: 'Spuntino',
    addMeal: 'Aggiungi Pasto',
    noMealsPlanned: 'Nessun pasto pianificato',
    calendar: 'Calendario',
    plannerTab: 'Pianificatore',
    noRecipesFound: 'Nessuna ricetta trovata per',
    noRecipesInCategory: 'Nessuna ricetta in questa categoria',
    searchResults: 'Risultati della ricerca',
    clearSearch: 'Cancella ricerca',
    mostRated: 'Più votate',
    searchRecipesPlaceholder: 'Cerca ricette...',
    sun: 'Dom',
    mon: 'Lun',
    tue: 'Mar',
    wed: 'Mer',
    thu: 'Gio',
    fri: 'Ven',
    sat: 'Sab',
    january: 'Gennaio',
    february: 'Febbraio',
    march: 'Marzo',
    april: 'Aprile',
    may: 'Maggio',
    june: 'Giugno',
    july: 'Luglio',
    august: 'Agosto',
    september: 'Settembre',
    october: 'Ottobre',
    november: 'Novembre',
    december: 'Dicembre',
    upcomingPlannedMeals: 'Pasti Pianificati in Arrivo',
    total: 'Totale',
    totalTime: 'Tempo Totale',
    noMealsPlannedForDay: 'Nessun pasto pianificato per questo giorno',
    noMealsPlannedYet: 'Nessun pasto pianificato ancora',
    ingredientsLabel: 'Ingredienti',
    ingredientsList: 'Lista degli Ingredienti',
    unique: 'unici',
    
    todos: 'Tutti',
    aperitivos: 'Antipasti',
    sopas: 'Zuppe',
    ensaladas: 'Insalate',
    platoPrincipal: 'Piatto Principale',
    postres: 'Dolci',
    bebidas: 'Bevande',
    snacks: 'Spuntini',
  },
  
  pt: {
    selectLanguage: 'Selecione o seu idioma',
    chooseLanguage: 'Escolha o idioma em que deseja usar o aplicativo',
    continue: 'Continuar',
    selectLanguagePlaceholder: 'Selecione um idioma',
    
    dietaryPreference: 'PREFERÊNCIA DIETÉTICA',
    preferredUnits: 'UNIDADES PREFERIDAS',
    veganMode: 'Modo Vegano',
    plantBasedOnly: 'Apenas vegetal',
    omnivoreMode: 'Modo Onívoro',
    allIngredients: 'Todos os ingredientes',
    metric: 'Métrico',
    imperial: 'Imperial',
    allergies: 'Alergias',
    intolerances: 'Intolerâncias',
    commonAllergens: 'Alérgenos comuns para excluir completamente.',
    ingredientsToMonitor: 'Ingredientes para monitorar ou limitar.',
    selectDietaryPreference: 'Selecione uma preferência dietética para continuar',
    selectPreferredUnits: 'Selecione unidades preferidas para continuar',
    continueButton: 'Continuar →',
    
    peanuts: 'Amendoim',
    treeNuts: 'Castanhas',
    eggs: 'Ovos',
    soy: 'Soja',
    fish: 'Peixe',
    shellfish: 'Frutos do mar',
    dairy: 'Laticínios',
    wheat: 'Trigo',
    sesame: 'Gergelim',
    mustard: 'Mostarda',
    celery: 'Aipo',
    sulfites: 'Sulfitos',
    
    gluten: 'Glúten',
    lactose: 'Lactose',
    fructose: 'Frutose',
    histamine: 'Histamina',
    sorbitol: 'Sorbitol',
    mannitol: 'Manitol',
    xylitol: 'Xilitol',
    galactose: 'Galactose',
    sucrose: 'Sacarose',
    maltose: 'Maltose',
    
    welcomeBack: 'BEM-VINDO DE VOLTA',
    holidaySpecials: 'Especiais de Festas',
    searchFestiveRecipes: 'Buscar receitas festivas...',
    exploreFestiveTastes: 'Explorar Sabores Festivos',
    viewAll: 'Ver Tudo',
    trendingForChristmas: 'Tendências para o Natal',
    specials: 'Especiais',
    cookies: 'Biscoitos',
    dinner: 'Jantar',
    easy: 'Fácil',
    medium: 'Médio',
    hard: 'Difícil',
    vegan: 'Vegano',
    
    favorites: 'Favoritos',
    searchFavorites: 'Buscar nos favoritos...',
    noFavoritesYet: 'Ainda não há favoritos',
    startAddingFavorites: 'Comece adicionando suas receitas favoritas para vê-las aqui',
    exploreRecipes: 'Explorar Receitas',
    noResultsFound: 'Nenhum resultado encontrado',
    tryDifferentTerms: 'Tente com termos de busca diferentes ou mude a categoria',
    clearFilters: 'Limpar Filtros',
    removedFromFavorites: 'Receita removida dos favoritos',
    undo: 'Desfazer',
    
    searchRecipes: 'Buscar Receitas',
    searchByNameIngredient: 'Buscar por nome, ingrediente...',
    filters: 'Filtros',
    clearAll: 'Limpar Tudo',
    category: 'CATEGORIA',
    difficulty: 'DIFICULDADE',
    cookingTime: 'TEMPO DE COZIMENTO',
    veganRecipesOnly: 'Apenas Receitas Veganas',
    recipesFound: 'receitas encontradas',
    all: 'Todos',
    appetizers: 'Aperitivos',
    soups: 'Sopas',
    salads: 'Saladas',
    mainCourse: 'Prato Principal',
    desserts: 'Sobremesas',
    drinks: 'Bebidas',
    snacks: 'Lanches',
    under15min: 'Menos de 15 min',
    under30min: 'Menos de 30 min',
    under1hour: 'Menos de 1 hora',
    
    preferences: 'Preferências',
    dietaryPreferenceSetting: 'PREFERÊNCIA DIETÉTICA',
    selectDietaryPreferenceHint: 'Selecione sua preferência alimentar',
    preferredUnitsSetting: 'UNIDADES PREFERIDAS',
    chooseMeasurementSystem: 'Escolha o sistema de medidas que prefere',
    markAllergies: 'Marque as alergias que você tem',
    markIntolerances: 'Marque as intolerâncias que você tem',
    appSettings: 'Configurações do App',
    darkMode: 'Modo Escuro',
    currentlyEnabled: 'Atualmente ativado',
    language: 'Idioma',
    about: 'Sobre',
    aboutApp: 'Sobre o App',
    termsAndPrivacy: 'Termos e Privacidade',
    helpAndSupport: 'Ajuda e Suporte',
    share: 'Compartilhar',
    deleteAllData: 'Excluir Todos os Dados',
    deleteAllDataConfirm: 'Excluir todos os dados?',
    deleteAllDataWarning: 'Esta ação não pode ser desfeita.',
    deleteAllDataExplanation: 'Esta ação excluirá permanentemente todas as suas preferências, favoritos e configurações. Você precisará configurar o aplicativo do zero.',
    cancel: 'Cancelar',
    delete: 'Excluir',
    cannotUndo: 'Esta ação não pode ser desfeita.',
    
    ingredients: 'Ingredientes',
    instructions: 'Instruções',
    minutes: 'min',
    calories: 'kcal',
    rating: 'Avaliação',
    reviews: 'avaliações',
    difficultyLabel: 'Dificuldade',
    cookingTimeLabel: 'Tempo de cozimento',
    servings: 'Porções',
    addToFavorites: 'Adicionar aos Favoritos',
    removeFromFavorites: 'Remover dos Favoritos',
    startCooking: 'Começar a Cozinhar',
    prep: 'PREP',
    cook: 'COZINHAR',
    kcal: 'KCAL',
    startHolidayFeast: 'Iniciar Festa de Natal',
    holidayTrivia: 'CURIOSIDADES DE NATAL',
    festiveTip: 'DICA FESTIVA',
    nutrition: 'Nutrição',
    
    step: 'Passo',
    of: 'de',
    next: 'Próximo',
    previous: 'Anterior',
    finish: 'Finalizar',
    timer: 'Temporizador',
    loading: 'Carregando...',
    elfsTip: 'Dica do Elfo',
    finishCooking: 'Terminar de Cozinhar',
    nextStep: 'Próximo Passo',
    
    screenNotFound: 'Esta tela não existe.',
    goToHome: 'Ir para a tela inicial',
    
    mealPlanner: 'Planejador de Refeições',
    planYourMeals: 'Planeje suas refeições',
    today: 'Hoje',
    tomorrow: 'Amanhã',
    breakfast: 'Café da Manhã',
    lunch: 'Almoço',
    dinner: 'Jantar',
    snack: 'Lanche',
    addMeal: 'Adicionar Refeição',
    noMealsPlanned: 'Nenhuma refeição planejada',
    calendar: 'Calendário',
    plannerTab: 'Planejador',
    noRecipesFound: 'Nenhuma receita encontrada para',
    noRecipesInCategory: 'Nenhuma receita nesta categoria',
    searchResults: 'Resultados da pesquisa',
    clearSearch: 'Limpar pesquisa',
    mostRated: 'Mais bem avaliadas',
    searchRecipesPlaceholder: 'Buscar receitas...',
    sun: 'Dom',
    mon: 'Seg',
    tue: 'Ter',
    wed: 'Qua',
    thu: 'Qui',
    fri: 'Sex',
    sat: 'Sáb',
    january: 'Janeiro',
    february: 'Fevereiro',
    march: 'Março',
    april: 'Abril',
    may: 'Maio',
    june: 'Junho',
    july: 'Julho',
    august: 'Agosto',
    september: 'Setembro',
    october: 'Outubro',
    november: 'Novembro',
    december: 'Dezembro',
    upcomingPlannedMeals: 'Refeições Planejadas Próximas',
    total: 'Total',
    totalTime: 'Tempo Total',
    noMealsPlannedForDay: 'Não há refeições planejadas para este dia',
    noMealsPlannedYet: 'Ainda não há refeições planejadas',
    ingredientsLabel: 'Ingredientes',
    ingredientsList: 'Lista de Ingredientes',
    unique: 'únicos',
    
    todos: 'Todos',
    aperitivos: 'Aperitivos',
    sopas: 'Sopas',
    ensaladas: 'Saladas',
    platoPrincipal: 'Prato Principal',
    postres: 'Sobremesas',
    bebidas: 'Bebidas',
    snacks: 'Lanches',
  },
};

export const getTranslations = (language: LanguageCode): Translations => {
  return translations[language] || translations.es;
};

export const LANGUAGES = [
  { code: 'es' as LanguageCode, name: 'Español', flag: '🇪🇸' },
  { code: 'en' as LanguageCode, name: 'English', flag: '🇬🇧' },
  { code: 'fr' as LanguageCode, name: 'Français', flag: '🇫🇷' },
  { code: 'de' as LanguageCode, name: 'Deutsch', flag: '🇩🇪' },
  { code: 'it' as LanguageCode, name: 'Italiano', flag: '🇮🇹' },
  { code: 'pt' as LanguageCode, name: 'Português', flag: '🇵🇹' },
];

