import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Leaf, Utensils, Weight, Scale } from 'lucide-react-native';
import { savePreferences, setHasCompletedSetup, getLanguage } from '@/lib/preferencesService';
import { getTranslations, LanguageCode } from '@/lib/translations';

// Allergy keys for translation
const ALLERGY_KEYS = [
  'peanuts',
  'treeNuts',
  'eggs',
  'soy',
  'fish',
  'shellfish',
  'dairy',
  'wheat',
  'sesame',
  'mustard',
  'celery',
  'sulfites',
] as const;

// Intolerance keys for translation  
const INTOLERANCE_KEYS = [
  'gluten',
  'lactose',
  'fructose',
  'histamine',
  'sorbitol',
  'mannitol',
  'xylitol',
  'galactose',
  'sucrose',
  'maltose',
] as const;

export default function InitialConfiguration() {
  const router = useRouter();
  const [dietaryPreference, setDietaryPreference] = useState<'vegan' | 'omnivore' | null>(null);
  const [preferredUnits, setPreferredUnits] = useState<'metric' | 'imperial' | null>(null);
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [selectedIntolerances, setSelectedIntolerances] = useState<string[]>([]);
  const [t, setT] = useState(getTranslations('es'));

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    const lang = (await getLanguage()) as LanguageCode || 'es';
    setT(getTranslations(lang));
  };

  const toggleAllergy = (allergy: string) => {
    setSelectedAllergies(prev =>
      prev.includes(allergy) ? prev.filter(a => a !== allergy) : [...prev, allergy]
    );
  };

  const toggleIntolerance = (intolerance: string) => {
    setSelectedIntolerances(prev =>
      prev.includes(intolerance) ? prev.filter(i => i !== intolerance) : [...prev, intolerance]
    );
  };

  const handleContinue = async () => {
    if (dietaryPreference && preferredUnits) {
      await savePreferences({
        dietary_preference: dietaryPreference,
        preferred_units: preferredUnits,
        allergies: selectedAllergies,
        intolerances: selectedIntolerances,
      });
      await setHasCompletedSetup(true);
      router.replace('/(tabs)');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionLabel}>{t.dietaryPreference}</Text>
        <View style={styles.optionsRow}>
          <Pressable
            style={[
              styles.optionCard,
              dietaryPreference === 'vegan' && styles.optionCardSelected
            ]}
            onPress={() => setDietaryPreference('vegan')}
          >
            <View style={[
              styles.iconCircle,
              dietaryPreference === 'vegan' && styles.iconCircleSelected
            ]}>
              <Leaf size={28} color={dietaryPreference === 'vegan' ? '#10b981' : '#9ca3af'} />
            </View>
            <Text style={[
              styles.optionTitle,
              dietaryPreference === 'vegan' && styles.optionTitleSelected
            ]}>{t.veganMode}</Text>
            <Text style={styles.optionSubtitle}>{t.plantBasedOnly}</Text>
            {dietaryPreference === 'vegan' && (
              <View style={styles.checkmark}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            )}
          </Pressable>

          <Pressable
            style={[
              styles.optionCard,
              styles.optionCardOmnivore,
              dietaryPreference === 'omnivore' && styles.optionCardOmnivoreSelected
            ]}
            onPress={() => setDietaryPreference('omnivore')}
          >
            <View style={[
              styles.iconCircle,
              styles.iconCircleOmnivore,
              dietaryPreference === 'omnivore' && styles.iconCircleOmnivoreSelected
            ]}>
              <Utensils size={28} color={dietaryPreference === 'omnivore' ? '#10b981' : '#9ca3af'} />
            </View>
            <Text style={[
              styles.optionTitle,
              dietaryPreference === 'omnivore' && styles.optionTitleSelected
            ]}>{t.omnivoreMode}</Text>
            <Text style={styles.optionSubtitle}>{t.allIngredients}</Text>
            {dietaryPreference === 'omnivore' && (
              <View style={[styles.checkmark, styles.checkmarkOmnivore]}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            )}
          </Pressable>
        </View>

        <Text style={styles.sectionLabel}>{t.preferredUnits}</Text>
        <View style={styles.optionsRow}>
          <Pressable
            style={[
              styles.unitCard,
              preferredUnits === 'metric' && styles.unitCardSelected
            ]}
            onPress={() => setPreferredUnits('metric')}
          >
            <Weight size={24} color={preferredUnits === 'metric' ? '#10b981' : '#9ca3af'} />
            <Text style={[
              styles.unitTitle,
              preferredUnits === 'metric' && styles.unitTitleSelected
            ]}>{t.metric}</Text>
            <Text style={styles.unitSubtitle}>g, ml, °C</Text>
            {preferredUnits === 'metric' && (
              <View style={styles.checkmarkSmall}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            )}
          </Pressable>

          <Pressable
            style={[
              styles.unitCard,
              preferredUnits === 'imperial' && styles.unitCardSelected
            ]}
            onPress={() => setPreferredUnits('imperial')}
          >
            <Scale size={24} color={preferredUnits === 'imperial' ? '#10b981' : '#9ca3af'} />
            <Text style={[
              styles.unitTitle,
              preferredUnits === 'imperial' && styles.unitTitleSelected
            ]}>{t.imperial}</Text>
            <Text style={styles.unitSubtitle}>oz, cups, °F</Text>
            {preferredUnits === 'imperial' && (
              <View style={styles.checkmarkSmall}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            )}
          </Pressable>
        </View>

        <View style={styles.allergySection}>
          <View style={styles.allergyHeader}>
            <Text style={styles.allergyIcon}>🛑</Text>
            <Text style={styles.allergyTitle}>{t.allergies}</Text>
          </View>
          <Text style={styles.allergySubtitle}>{t.commonAllergens}</Text>
          <View style={styles.tagContainer}>
            {ALLERGY_KEYS.map(allergyKey => (
              <TouchableOpacity
                key={allergyKey}
                style={[
                  styles.tag,
                  selectedAllergies.includes(allergyKey) && styles.tagSelected
                ]}
                onPress={() => toggleAllergy(allergyKey)}
              >
                <Text style={[
                  styles.tagText,
                  selectedAllergies.includes(allergyKey) && styles.tagTextSelected
                ]}>{t[allergyKey]}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.intoleranceSection}>
          <View style={styles.intoleranceHeader}>
            <Text style={styles.intoleranceIcon}>⚠️</Text>
            <Text style={styles.intoleranceTitle}>{t.intolerances}</Text>
          </View>
          <Text style={styles.intoleranceSubtitle}>{t.ingredientsToMonitor}</Text>
          <View style={styles.tagContainer}>
            {INTOLERANCE_KEYS.map(intoleranceKey => (
              <TouchableOpacity
                key={intoleranceKey}
                style={[
                  styles.intoleranceTag,
                  selectedIntolerances.includes(intoleranceKey) && styles.intoleranceTagSelected
                ]}
                onPress={() => toggleIntolerance(intoleranceKey)}
              >
                <Text style={[
                  styles.intoleranceTagText,
                  selectedIntolerances.includes(intoleranceKey) && styles.intoleranceTagTextSelected
                ]}>{t[intoleranceKey]}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {(!dietaryPreference || !preferredUnits) && (
          <View style={styles.warningContainer}>
            <Text style={styles.warningIcon}>⚠️</Text>
            <Text style={styles.warningText}>
              {!dietaryPreference && !preferredUnits
                ? `${t.selectDietaryPreference} y ${t.selectPreferredUnits}`
                : !dietaryPreference
                ? t.selectDietaryPreference
                : t.selectPreferredUnits}
            </Text>
          </View>
        )}

        <TouchableOpacity 
          style={[
            styles.continueButton,
            (!dietaryPreference || !preferredUnits) && styles.continueButtonDisabled
          ]} 
          onPress={handleContinue}
          disabled={!dietaryPreference || !preferredUnits}>
          <Text style={[
            styles.continueButtonText,
            (!dietaryPreference || !preferredUnits) && styles.continueButtonTextDisabled
          ]}>{t.continueButton}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0f0d',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
  },
  welcomeText: {
    fontSize: 18,
    color: '#9ca3af',
    marginBottom: 8,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#ffffff',
    lineHeight: 48,
  },
  titleAccent: {
    color: '#10b981',
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
    marginTop: 12,
    marginBottom: 32,
    lineHeight: 24,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
    letterSpacing: 1,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  optionCard: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#2d2d2d',
    padding: 20,
    alignItems: 'center',
    position: 'relative',
  },
  optionCardSelected: {
    borderColor: '#10b981',
    backgroundColor: '#1a1a1a',
  },
  optionCardOmnivore: {
    borderColor: '#2d2d2d',
    backgroundColor: '#1a1a1a',
  },
  optionCardOmnivoreSelected: {
    borderColor: '#10b981',
    backgroundColor: '#1a1a1a',
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2d2d2d',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  iconCircleSelected: {
    backgroundColor: '#2d2d2d',
  },
  iconCircleOmnivore: {
    backgroundColor: '#2d2d2d',
  },
  iconCircleOmnivoreSelected: {
    backgroundColor: '#2d2d2d',
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  optionTitleSelected: {
    color: '#ffffff',
  },
  optionSubtitle: {
    fontSize: 14,
    color: '#9ca3af',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#10b981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkOmnivore: {
    backgroundColor: '#10b981',
  },
  checkmarkText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  unitCard: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#2d2d2d',
    padding: 16,
    alignItems: 'center',
    position: 'relative',
  },
  unitCardSelected: {
    borderColor: '#10b981',
    backgroundColor: '#1a1a1a',
  },
  unitTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#e5e7eb',
    marginTop: 8,
    marginBottom: 2,
  },
  unitTitleSelected: {
    color: '#ffffff',
  },
  unitSubtitle: {
    fontSize: 12,
    color: '#9ca3af',
  },
  checkmarkSmall: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#10b981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  allergySection: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  allergyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  allergyIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  allergyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  allergySubtitle: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 16,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#374151',
    backgroundColor: '#1f2937',
  },
  tagSelected: {
    borderColor: '#dc2626',
    backgroundColor: '#7f1d1d',
  },
  tagText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  tagTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  intoleranceSection: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
  },
  intoleranceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  intoleranceIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  intoleranceTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  intoleranceSubtitle: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 16,
  },
  intoleranceTag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#374151',
    backgroundColor: '#1f2937',
  },
  intoleranceTagSelected: {
    borderColor: '#f59e0b',
    backgroundColor: '#78350f',
  },
  intoleranceTagText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  intoleranceTagTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#78350f',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    gap: 10,
  },
  warningIcon: {
    fontSize: 20,
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    color: '#fbbf24',
    lineHeight: 20,
  },
  continueButton: {
    backgroundColor: '#10b981',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginBottom: 40,
  },
  continueButtonDisabled: {
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#2d2d2d',
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  continueButtonTextDisabled: {
    color: '#6b7280',
  },
});

