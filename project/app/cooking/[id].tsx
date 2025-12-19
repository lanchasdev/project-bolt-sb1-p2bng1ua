import { getRecipeById, Recipe } from '@/lib/recipeService';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, Pause, Play, Timer, X } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTranslation } from '@/hooks/useTranslation';

const { width, height } = Dimensions.get('window');

export default function CookingMode() {
  const router = useRouter();
  const { t } = useTranslation();
  const { id } = useLocalSearchParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    loadRecipe();
  }, [id]);

  useEffect(() => {
    // Reset timer when step changes
    const instruction = recipe?.instructions[currentStep];
    if (instruction?.timer) {
      setTimerSeconds(instruction.timer);
      setIsTimerRunning(false);
    } else {
      setTimerSeconds(0);
      setIsTimerRunning(false);
    }

    // Cleanup timer on step change
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [currentStep, recipe]);

  useEffect(() => {
    if (isTimerRunning && timerSeconds > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [isTimerRunning, timerSeconds]);

  const loadRecipe = () => {
    const recipeData = getRecipeById(id as string);
    if (recipeData) setRecipe(recipeData);
  };

  if (!recipe) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>{t.loading}</Text>
      </View>
    );
  }

  const totalSteps = recipe.instructions.length;
  const instruction = recipe.instructions[currentStep];

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.back();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleTimer = () => {
    if (timerSeconds > 0) {
      setIsTimerRunning(!isTimerRunning);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
          <X size={28} color="#ffffff" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.stepIndicator}>🎄 {t.step.toUpperCase()} {currentStep + 1} {t.of.toUpperCase()} {totalSteps} 🎄</Text>
        </View>
        <View style={styles.headerRight} />
      </View>

      <View style={styles.progressBarContainer}>
        {recipe.instructions.map((_, index) => (
          <View
            key={index}
            style={[
              styles.progressSegment,
              index <= currentStep ? styles.progressSegmentActive : styles.progressSegmentInactive,
            ]}
          />
        ))}
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          {instruction.image ? (
            <Image source={{ uri: instruction.image }} style={styles.stepImage} />
          ) : (
            <View style={styles.placeholderImage}>
              <Text style={styles.placeholderIcon}>🍳</Text>
            </View>
          )}
          <View style={styles.tipBadge}>
            <Text style={styles.tipIcon}>💡</Text>
            <Text style={styles.tipText}>{t.elfsTip}</Text>
          </View>
          {instruction.timer > 0 && (
            <TouchableOpacity
              style={styles.timerBadge}
              onPress={(e) => {
                e.stopPropagation();
                toggleTimer();
              }}
              activeOpacity={0.8}
              hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}>
              <Timer size={16} color="#ffffff" />
              <Text style={styles.timerText}>
                {formatTime(timerSeconds)}
              </Text>
              {timerSeconds > 0 && (
                <TouchableOpacity
                  style={styles.timerControl}
                  onPress={(e) => {
                    e.stopPropagation();
                    toggleTimer();
                  }}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                  {isTimerRunning ? (
                    <Pause size={14} color="#ffffff" />
                  ) : (
                    <Play size={14} color="#ffffff" />
                  )}
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.contentContainer}>
          <View style={styles.stepNumberBadge}>
            <Text style={styles.stepNumberText}>{t.step.toUpperCase()} {String(currentStep + 1).padStart(2, '0')}</Text>
          </View>

          <Text style={styles.stepTitle}>{instruction.title}</Text>

          <Text style={styles.stepDescription}>{instruction.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.navigationContainer}>
        <TouchableOpacity
          style={[styles.navButton, styles.prevButton, currentStep === 0 && styles.navButtonDisabled]}
          onPress={handlePrevious}
          disabled={currentStep === 0}>
          <ChevronLeft size={24} color="#ffffff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>
            {currentStep < totalSteps - 1 ? t.nextStep : t.finishCooking}
          </Text>
          <ChevronRight size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a3d2e',
  },
  loadingText: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  stepIndicator: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fbbf24',
    letterSpacing: 1,
  },
  headerRight: {
    width: 44,
  },
  progressBarContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 6,
    marginBottom: 20,
  },
  progressSegment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  progressSegmentActive: {
    backgroundColor: '#10b981',
  },
  progressSegmentInactive: {
    backgroundColor: '#1f5f4a',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  imageContainer: {
    position: 'relative',
    height: 220,
    marginHorizontal: 20,
    marginBottom: 24,
    marginTop: 8,
    borderRadius: 20,
    overflow: 'hidden',
  },
  stepImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#1f5f4a',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#1f5f4a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderIcon: {
    fontSize: 80,
  },
  tipBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10b981',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  tipIcon: {
    fontSize: 16,
  },
  tipText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  timerBadge: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#dc2626',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    zIndex: 20,
    elevation: 20,
  },
  timerText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    minWidth: 50,
    textAlign: 'center',
  },
  timerControl: {
    marginLeft: 4,
    padding: 4,
  },
  contentContainer: {
    backgroundColor: '#0f1419',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    marginBottom: 20,
  },
  stepNumberBadge: {
    backgroundColor: '#7f1d1d',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 16,
  },
  stepNumberText: {
    color: '#dc2626',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  stepTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
    lineHeight: 38,
  },
  stepDescription: {
    fontSize: 16,
    color: '#d1d5db',
    lineHeight: 24,
    marginBottom: 32,
  },
  navigationContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 12,
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#0f1419',
    borderTopWidth: 1,
    borderTopColor: '#1a1a1a',
    zIndex: 5,
  },
  navButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  prevButton: {
    backgroundColor: '#1f5f4a',
  },
  navButtonDisabled: {
    backgroundColor: '#1a1a1a',
    opacity: 0.5,
  },
  nextButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#dc2626',
    borderRadius: 28,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});
