import { ChevronDown, ChevronRight, Leaf, Scale, Settings as SettingsIcon, Utensils, Weight } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import {
  Dimensions,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { getLanguage, saveLanguage, getPreferences, clearAllData, hasCompletedSetup as checkHasCompletedSetup } from '@/lib/preferencesService';
import { clearAllFavorites } from '@/lib/favoritesService';
import { useRouter } from 'expo-router';
import { useTranslation } from '@/hooks/useTranslation';
import { LANGUAGES, LanguageCode } from '@/lib/translations';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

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

export default function SettingsTab() {
  const router = useRouter();
  const { t, language, changeLanguage } = useTranslation();
  const [dietaryPreference, setDietaryPreference] = useState<'vegan' | 'omnivore' | null>('omnivore');
  const [preferredUnits, setPreferredUnits] = useState<'metric' | 'imperial' | null>('metric');
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [selectedIntolerances, setSelectedIntolerances] = useState<string[]>([]);
  const [darkMode, setDarkMode] = useState(true);
  const [showPreferences, setShowPreferences] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>('es');

  useEffect(() => {
    loadPreferences();
    loadLanguage();
  }, []);

  useEffect(() => {
    setCurrentLanguage(language);
  }, [language]);

  const loadPreferences = async () => {
    const prefs = await getPreferences();
    if (prefs) {
      setDietaryPreference(prefs.dietary_preference);
      setPreferredUnits(prefs.preferred_units);
      setSelectedAllergies(prefs.allergies);
      setSelectedIntolerances(prefs.intolerances);
    }
  };

  const loadLanguage = async () => {
    const lang = await getLanguage();
    if (lang) {
      setCurrentLanguage(lang);
    }
  };

  const handleSelectLanguage = async (languageCode: LanguageCode) => {
    setCurrentLanguage(languageCode);
    await saveLanguage(languageCode);
    await changeLanguage(languageCode);
    setShowLanguageModal(false);
    // Recargar la app para aplicar los cambios de idioma en toda la aplicación
    router.replace('/(tabs)/settings');
  };

  const handleDeleteAllData = async () => {
    try {
      // Cerrar el modal primero
      setShowDeleteConfirmModal(false);
      
      // Esperar un momento para que el modal se cierre visualmente
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Borrar TODOS los datos (preferencias, idioma, setup, favoritos)
      await clearAllData();
      await clearAllFavorites(); // Asegurar que se borren también los favoritos
      
      // Esperar un momento para asegurar que AsyncStorage terminó de borrar
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Verificar que realmente se borró
      const stillHasSetup = await checkHasCompletedSetup();
      if (stillHasSetup) {
        console.warn('Warning: Setup status still exists after clearing data');
        // Intentar borrar manualmente si aún existe
        await clearAllData();
      }
      
      // Redirigir a la pantalla inicial (index.tsx)
      // La pantalla index.tsx verificará el estado y mostrará la configuración inicial
      // ya que has_completed_setup será false/null después de borrar
      router.replace('/');
    } catch (error) {
      console.error('Error deleting all data:', error);
      // Aun así intentar redirigir a la pantalla inicial
      router.replace('/');
    }
  };

  const toggleAllergy = (allergy: string) => {
    setSelectedAllergies((prev) =>
      prev.includes(allergy) ? prev.filter((a) => a !== allergy) : [...prev, allergy]
    );
  };

  const toggleIntolerance = (intolerance: string) => {
    setSelectedIntolerances((prev) =>
      prev.includes(intolerance) ? prev.filter((i) => i !== intolerance) : [...prev, intolerance]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Perfil con botón de compartir */}
        <View style={styles.profileSection}>
          <TouchableOpacity style={styles.shareButton}>
            <Text style={styles.shareButtonText}>{t.share}</Text>
          </TouchableOpacity>
        </View>

        {/* Botón de Preferencias */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.preferencesHeader}
            onPress={() => setShowPreferences(!showPreferences)}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <SettingsIcon size={20} color="#dc2626" />
              </View>
              <Text style={styles.menuItemText}>{t.preferences}</Text>
            </View>
            <View style={styles.menuItemRight}>
              <ChevronDown
                size={20}
                color="#6b7280"
                style={[styles.chevronIcon, showPreferences && styles.chevronIconRotated]}
              />
            </View>
          </TouchableOpacity>

          {showPreferences && (
            <View style={styles.preferencesContent}>
              <View style={styles.settingCard}>
                <Text style={styles.settingLabel}>{t.dietaryPreferenceSetting}</Text>
                <Text style={styles.settingHintSmall}>{t.selectDietaryPreferenceHint}</Text>
                <View style={styles.optionsRow}>
                  <Pressable
                    style={[
                      styles.optionCard,
                      dietaryPreference === 'vegan' && styles.optionCardSelected,
                    ]}
                    onPress={() => setDietaryPreference('vegan')}>
                    <Leaf size={24} color={dietaryPreference === 'vegan' ? '#10b981' : '#6b7280'} />
                    <Text
                      style={[
                        styles.optionText,
                        dietaryPreference === 'vegan' && styles.optionTextSelected,
                      ]}>
                      {t.veganMode}
                    </Text>
                  </Pressable>

                  <Pressable
                    style={[
                      styles.optionCard,
                      dietaryPreference === 'omnivore' && styles.optionCardSelected,
                    ]}
                    onPress={() => setDietaryPreference('omnivore')}>
                    <Utensils
                      size={24}
                      color={dietaryPreference === 'omnivore' ? '#dc2626' : '#6b7280'}
                    />
                    <Text
                      style={[
                        styles.optionText,
                        dietaryPreference === 'omnivore' && styles.optionTextSelected,
                      ]}>
                      {t.omnivoreMode}
                    </Text>
                  </Pressable>
                </View>
              </View>

              <View style={styles.settingCard}>
                <Text style={styles.settingLabel}>{t.preferredUnitsSetting}</Text>
                <Text style={styles.settingHintSmall}>{t.chooseMeasurementSystem}</Text>
                <View style={styles.optionsRow}>
                  <Pressable
                    style={[
                      styles.optionCard,
                      preferredUnits === 'metric' && styles.optionCardSelected,
                    ]}
                    onPress={() => setPreferredUnits('metric')}>
                    <Weight size={24} color={preferredUnits === 'metric' ? '#10b981' : '#6b7280'} />
                    <Text
                      style={[
                        styles.optionText,
                        preferredUnits === 'metric' && styles.optionTextSelected,
                      ]}>
                      {t.metric}
                    </Text>
                  </Pressable>

                  <Pressable
                    style={[
                      styles.optionCard,
                      preferredUnits === 'imperial' && styles.optionCardSelected,
                    ]}
                    onPress={() => setPreferredUnits('imperial')}>
                    <Scale size={24} color={preferredUnits === 'imperial' ? '#10b981' : '#6b7280'} />
                    <Text
                      style={[
                        styles.optionText,
                        preferredUnits === 'imperial' && styles.optionTextSelected,
                      ]}>
                      {t.imperial}
                    </Text>
                  </Pressable>
                </View>
              </View>

              <View style={styles.settingCard}>
                <View style={styles.allergyHeader}>
                  <Text style={styles.allergyIcon}>🛑</Text>
                  <Text style={styles.allergyTitle}>{t.allergies}</Text>
                </View>
                <Text style={styles.settingHintSmall}>{t.markAllergies}</Text>
                <View style={styles.tagContainer}>
                  {ALLERGY_KEYS.map((allergyKey) => (
                    <TouchableOpacity
                      key={allergyKey}
                      style={[
                        styles.tag,
                        selectedAllergies.includes(allergyKey) && styles.tagSelected,
                      ]}
                      onPress={() => toggleAllergy(allergyKey)}>
                      <Text
                        style={[
                          styles.tagText,
                          selectedAllergies.includes(allergyKey) && styles.tagTextSelected,
                        ]}>
                        {t[allergyKey]}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.settingCard}>
                <View style={styles.intoleranceHeader}>
                  <Text style={styles.intoleranceIcon}>⚠️</Text>
                  <Text style={styles.intoleranceTitle}>{t.intolerances}</Text>
                </View>
                <Text style={styles.settingHintSmall}>{t.markIntolerances}</Text>
                <View style={styles.tagContainer}>
                  {INTOLERANCE_KEYS.map((intoleranceKey) => (
                    <TouchableOpacity
                      key={intoleranceKey}
                      style={[
                        styles.intoleranceTag,
                        selectedIntolerances.includes(intoleranceKey) && styles.intoleranceTagSelected,
                      ]}
                      onPress={() => toggleIntolerance(intoleranceKey)}>
                      <Text
                        style={[
                          styles.intoleranceTagText,
                          selectedIntolerances.includes(intoleranceKey) &&
                          styles.intoleranceTagTextSelected,
                        ]}>
                        {t[intoleranceKey]}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.appSettings}</Text>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <Text style={styles.menuIconText}>🌙</Text>
              </View>
              <View>
                <Text style={styles.menuItemText}>{t.darkMode}</Text>
                <Text style={styles.menuItemSubtext}>{t.currentlyEnabled}</Text>
              </View>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#374151', true: '#10b981' }}
              thumbColor="#ffffff"
            />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => setShowLanguageModal(true)}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <Text style={styles.menuIconText}>🌐</Text>
              </View>
              <Text style={styles.menuItemText}>{t.language}</Text>
            </View>
            <View style={styles.menuItemRight}>
              <Text style={styles.menuItemValue}>
                {LANGUAGES.find(l => l.code === currentLanguage)?.name || LANGUAGES[0].name}
              </Text>
              <ChevronRight size={20} color="#6b7280" />
            </View>
          </TouchableOpacity>

        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t.about}</Text>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <Text style={styles.menuIconText}>ℹ️</Text>
              </View>
              <Text style={styles.menuItemText}>{t.aboutApp}</Text>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <Text style={styles.menuIconText}>📄</Text>
              </View>
              <Text style={styles.menuItemText}>{t.termsAndPrivacy}</Text>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <Text style={styles.menuIconText}>💬</Text>
              </View>
              <Text style={styles.menuItemText}>{t.helpAndSupport}</Text>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <TouchableOpacity 
            style={styles.deleteButton}
            onPress={() => setShowDeleteConfirmModal(true)}>
            <Text style={styles.deleteButtonText}>{t.deleteAllData}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        visible={showLanguageModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowLanguageModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t.language}</Text>
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => setShowLanguageModal(false)}>
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.modalScrollView}
              contentContainerStyle={styles.modalScrollContent}
              showsVerticalScrollIndicator={true}>
              {LANGUAGES.map((language) => (
                <TouchableOpacity
                  key={language.code}
                  style={[
                    styles.modalLanguageItem,
                    currentLanguage === language.code && styles.modalLanguageItemSelected,
                  ]}
                  onPress={() => handleSelectLanguage(language.code)}>
                  <View style={styles.modalLanguageInfo}>
                    <Text style={styles.modalFlag}>{language.flag}</Text>
                    <Text
                      style={[
                        styles.modalLanguageName,
                        currentLanguage === language.code && styles.modalLanguageNameSelected,
                      ]}>
                      {language.name}
                    </Text>
                  </View>
                  {currentLanguage === language.code && (
                    <View style={styles.modalCheckmark}>
                      <Text style={styles.modalCheckmarkText}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal
        visible={showDeleteConfirmModal}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowDeleteConfirmModal(false)}>
        <View style={styles.confirmModalOverlay}>
          <View style={styles.confirmModalContent}>
            <View style={styles.confirmModalIcon}>
              <Text style={styles.confirmModalIconText}>⚠️</Text>
            </View>
            <Text style={styles.confirmModalTitle}>{t.deleteAllDataConfirm}</Text>
            <Text style={styles.confirmModalText}>
              {t.deleteAllDataExplanation}
            </Text>
            <Text style={styles.confirmModalWarning}>{t.deleteAllDataWarning}</Text>
            
            <View style={styles.confirmModalButtons}>
              <TouchableOpacity
                style={styles.confirmModalCancelButton}
                onPress={() => setShowDeleteConfirmModal(false)}>
                <Text style={styles.confirmModalCancelText}>{t.cancel}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmModalDeleteButton}
                onPress={handleDeleteAllData}>
                <Text style={styles.confirmModalDeleteText}>{t.delete}</Text>
              </TouchableOpacity>
            </View>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  profileSection: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 24,
  },
  shareButton: {
    width: '100%',
    backgroundColor: '#dc2626',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  preferencesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  preferencesContent: {
    marginHorizontal: 20,
    marginBottom: 8,
  },
  chevronIcon: {
    transform: [{ rotate: '0deg' }],
  },
  chevronIconRotated: {
    transform: [{ rotate: '180deg' }],
  },
  settingCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  settingLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 4,
    letterSpacing: 1,
  },
  settingHint: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 12,
  },
  settingHintSmall: {
    fontSize: 11,
    color: '#6b7280',
    marginBottom: 12,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  optionCard: {
    flex: 1,
    backgroundColor: '#2d2d2d',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#374151',
  },
  optionCardSelected: {
    borderColor: '#10b981',
    backgroundColor: '#0f5d45',
  },
  optionText: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 8,
  },
  optionTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  allergyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  allergyIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  allergyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#374151',
    backgroundColor: '#2d2d2d',
  },
  tagSelected: {
    borderColor: '#dc2626',
    backgroundColor: '#7f1d1d',
  },
  tagText: {
    fontSize: 13,
    color: '#9ca3af',
  },
  tagTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  intoleranceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  intoleranceIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  intoleranceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  intoleranceTag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#374151',
    backgroundColor: '#2d2d2d',
  },
  intoleranceTagSelected: {
    borderColor: '#f59e0b',
    backgroundColor: '#78350f',
  },
  intoleranceTagText: {
    fontSize: 13,
    color: '#9ca3af',
  },
  intoleranceTagTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2d2d2d',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuIconText: {
    fontSize: 20,
  },
  menuItemText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '500',
  },
  menuItemSubtext: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  menuItemValue: {
    fontSize: 15,
    color: '#9ca3af',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1a1a1a',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: SCREEN_HEIGHT * 0.7,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2d2d2d',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  modalCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#2d2d2d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseText: {
    fontSize: 20,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  modalScrollView: {
    flex: 1,
  },
  modalScrollContent: {
    paddingVertical: 8,
    paddingBottom: 20,
  },
  modalLanguageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2d2d2d',
  },
  modalLanguageItemSelected: {
    backgroundColor: '#1f1a1a',
  },
  modalLanguageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  modalFlag: {
    fontSize: 32,
  },
  modalLanguageName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  modalLanguageNameSelected: {
    color: '#ffffff',
  },
  modalCheckmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#dc2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCheckmarkText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#dc2626',
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#dc2626',
  },
  confirmModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  confirmModalContent: {
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  confirmModalIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#78350f',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  confirmModalIconText: {
    fontSize: 32,
  },
  confirmModalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center',
  },
  confirmModalText: {
    fontSize: 15,
    color: '#9ca3af',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 8,
  },
  confirmModalWarning: {
    fontSize: 14,
    color: '#f59e0b',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 24,
  },
  confirmModalButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  confirmModalCancelButton: {
    flex: 1,
    backgroundColor: '#2d2d2d',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#374151',
  },
  confirmModalCancelText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  confirmModalDeleteButton: {
    flex: 1,
    backgroundColor: '#dc2626',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmModalDeleteText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
});
