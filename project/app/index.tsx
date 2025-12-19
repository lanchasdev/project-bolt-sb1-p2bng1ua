import { useFocusEffect, useRouter } from 'expo-router';
import { ChevronDown, ChevronRight, Globe } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { hasCompletedSetup as checkHasCompletedSetup, saveLanguage, getLanguage } from '@/lib/preferencesService';
import { LANGUAGES, LanguageCode, getTranslations } from '@/lib/translations';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function LanguageSelection() {
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [t, setT] = useState(getTranslations('es'));

  // Verificar cada vez que la pantalla se enfoque (incluyendo cuando se navega aquí después de borrar datos)
  useFocusEffect(
    useCallback(() => {
      checkIfAlreadySetup();
    }, [])
  );

  useEffect(() => {
    checkIfAlreadySetup();
  }, []);

  useEffect(() => {
    if (selectedLanguage) {
      setT(getTranslations(selectedLanguage));
    }
  }, [selectedLanguage]);

  const checkIfAlreadySetup = async () => {
    try {
      const completed = await checkHasCompletedSetup();
      if (completed === true) {
        // Solo redirigir si realmente está completado
        router.replace('/(tabs)');
      } else {
        // Si no está completado, verificar si hay un idioma guardado para mostrar traducciones
        // Esto es útil cuando se vuelve aquí después de borrar datos
        try {
          const savedLanguage = await getLanguage();
          if (savedLanguage) {
            // Usar el idioma guardado para las traducciones, pero mostrar la pantalla de configuración
            setT(getTranslations(savedLanguage as LanguageCode));
            setSelectedLanguage(savedLanguage as LanguageCode);
          }
        } catch (langError) {
          // Si hay error cargando el idioma, usar español por defecto
          console.error('Error loading saved language:', langError);
        }
      }
    } catch (error) {
      console.error('Error checking setup status:', error);
      // En caso de error, quedarse en la pantalla de configuración inicial
    }
  };

  const handleContinue = async () => {
    if (selectedLanguage) {
      await saveLanguage(selectedLanguage);
      router.replace('/onboarding');
    }
  };

  const handleSelectLanguage = (languageCode: LanguageCode) => {
    setSelectedLanguage(languageCode);
    setShowModal(false);
  };

  const selectedLanguageData = selectedLanguage
    ? LANGUAGES.find((lang) => lang.code === selectedLanguage)
    : null;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Globe size={48} color="#dc2626" />
          </View>
          <Text style={styles.title}>{t.selectLanguage}</Text>
          <Text style={styles.subtitle}>
            {t.chooseLanguage}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.languageSelector}
          onPress={() => setShowModal(true)}>
          <View style={styles.selectorContent}>
            {selectedLanguageData ? (
              <>
                <Text style={styles.selectorFlag}>{selectedLanguageData.flag}</Text>
                <Text style={styles.selectorText}>{selectedLanguageData.name}</Text>
              </>
            ) : (
              <Text style={styles.selectorPlaceholder}>{t.selectLanguagePlaceholder}</Text>
            )}
          </View>
          <ChevronDown size={20} color="#6b7280" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedLanguage && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selectedLanguage}>
          <Text
            style={[
              styles.continueButtonText,
              !selectedLanguage && styles.continueButtonTextDisabled,
            ]}>
            {t.continue}
          </Text>
          <ChevronRight
            size={20}
            color={selectedLanguage ? '#ffffff' : '#6b7280'}
          />
        </TouchableOpacity>
      </View>

      <Modal
        visible={showModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t.selectLanguage}</Text>
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => setShowModal(false)}>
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
                    selectedLanguage === language.code && styles.modalLanguageItemSelected,
                  ]}
                  onPress={() => handleSelectLanguage(language.code)}>
                  <View style={styles.modalLanguageInfo}>
                    <Text style={styles.modalFlag}>{language.flag}</Text>
                    <Text
                      style={[
                        styles.modalLanguageName,
                        selectedLanguage === language.code && styles.modalLanguageNameSelected,
                      ]}>
                      {language.name}
                    </Text>
                  </View>
                  {selectedLanguage === language.code && (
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 3,
    borderColor: '#dc2626',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  languageSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#2d2d2d',
    marginBottom: 24,
  },
  selectorContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  selectorFlag: {
    fontSize: 28,
  },
  selectorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  selectorPlaceholder: {
    fontSize: 18,
    color: '#6b7280',
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dc2626',
    borderRadius: 12,
    padding: 18,
    gap: 8,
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
});
