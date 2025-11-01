/**
 * Dosha Quiz Screen
 * Complete Prakriti Assessment
 */

import React, { useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  DOSHA_QUIZ_QUESTIONS,
  calculateDoshaScore,
  determineDoshaProfile,
  type QuizQuestion,
  type DoshaProfile,
} from "../src/data/doshaQuizData";
import { DesignTokens } from "../src/constants/DesignTokens";

const { width } = Dimensions.get("window");
const COLORS = DesignTokens.colors;

export default function DoshaQuizScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const params = useLocalSearchParams();
  const [isResetting, setIsResetting] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [profile, setProfile] = useState<DoshaProfile | null>(null);

  const slideAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  const currentQuestion = DOSHA_QUIZ_QUESTIONS[currentQuestionIndex];
  const progress =
    ((currentQuestionIndex + 1) / DOSHA_QUIZ_QUESTIONS.length) * 100;
  const isLastQuestion =
    currentQuestionIndex === DOSHA_QUIZ_QUESTIONS.length - 1;
  const hasAnswered = answers[currentQuestion?.id] !== undefined;

  // Reset quiz when retake parameter is passed or storage flag is set
  useFocusEffect(
    useCallback(() => {
      const checkAndReset = async () => {
        try {
          console.log(
            "useFocusEffect triggered - params.retake:",
            params.retake
          );

          // Check URL parameter first
          if (params.retake === "true") {
            console.log("URL param detected - RESETTING QUIZ");
            setIsResetting(true);

            // Reset all state immediately
            setIsComplete(false);
            setProfile(null);
            setCurrentQuestionIndex(0);
            setAnswers({});
            slideAnim.setValue(0);
            progressAnim.setValue(0);

            // Clear the storage flag
            await AsyncStorage.removeItem("@ayurspace_retake_quiz");
            await AsyncStorage.removeItem("@ayurspace_dosha_profile");
            await AsyncStorage.removeItem("@ayurspace_quiz_answers");

            console.log("Quiz reset complete");
            setTimeout(() => setIsResetting(false), 100);
            return;
          }

          // Check AsyncStorage flag as backup
          const shouldRetake = await AsyncStorage.getItem(
            "@ayurspace_retake_quiz"
          );
          console.log("AsyncStorage retake flag:", shouldRetake);

          if (shouldRetake === "true") {
            console.log("Storage flag detected - RESETTING QUIZ");
            setIsResetting(true);

            // Reset all state immediately
            setIsComplete(false);
            setProfile(null);
            setCurrentQuestionIndex(0);
            setAnswers({});
            slideAnim.setValue(0);
            progressAnim.setValue(0);

            // Clear all stored data
            await AsyncStorage.removeItem("@ayurspace_retake_quiz");
            await AsyncStorage.removeItem("@ayurspace_dosha_profile");
            await AsyncStorage.removeItem("@ayurspace_quiz_answers");

            console.log("Quiz reset complete");
            setTimeout(() => setIsResetting(false), 100);
          }
        } catch (error) {
          console.error("Error checking retake:", error);
          setIsResetting(false);
        }
      };
      checkAndReset();
    }, [params.retake, slideAnim, progressAnim])
  );

  // Get localized question text
  const getQuestionText = (question: QuizQuestion) => {
    const lang = i18n.language;
    if (lang === "hi") return question.questionHi;
    if (lang === "mr") return question.questionMr;
    return question.question;
  };

  // Get localized option text
  const getOptionText = (option: any) => {
    const lang = i18n.language;
    if (lang === "hi") return option.textHi;
    if (lang === "mr") return option.textMr;
    return option.text;
  };

  // Handle option selection
  const handleSelectOption = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  // Navigate to next question
  const handleNext = () => {
    if (!hasAnswered) return;

    if (isLastQuestion) {
      completeQuiz();
    } else {
      // Slide out animation
      Animated.timing(slideAnim, {
        toValue: -width,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setCurrentQuestionIndex((prev) => prev + 1);
        slideAnim.setValue(width);
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start();
      });

      // Update progress
      Animated.timing(progressAnim, {
        toValue: progress,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  };

  // Go to previous question
  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      Animated.timing(slideAnim, {
        toValue: width,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setCurrentQuestionIndex((prev) => prev - 1);
        slideAnim.setValue(-width);
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start();
      });
    }
  };

  // Complete quiz and calculate results
  const completeQuiz = async () => {
    const scores = calculateDoshaScore(answers);
    const doshaProfile = determineDoshaProfile(scores);
    setProfile(doshaProfile);
    setIsComplete(true);

    // Save to storage
    try {
      await AsyncStorage.setItem(
        "@ayurspace_dosha_profile",
        JSON.stringify(doshaProfile)
      );
      await AsyncStorage.setItem(
        "@ayurspace_dosha_answers",
        JSON.stringify(answers)
      );
    } catch (error) {
      console.error("Error saving dosha profile:", error);
    }
  };

  // Navigate to profile screen
  const handleViewProfile = () => {
    router.push("/dosha-profile");
  };

  // Restart quiz
  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIsComplete(false);
    setProfile(null);
    slideAnim.setValue(0);
    progressAnim.setValue(0);
  };

  // Get category icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "physical":
        return "body-outline";
      case "mental":
        return "brain-outline";
      case "digestive":
        return "restaurant-outline";
      case "lifestyle":
        return "sunny-outline";
      case "behavioral":
        return "people-outline";
      default:
        return "help-outline";
    }
  };

  // Get dosha color
  const getDoshaColor = (dosha: string) => {
    switch (dosha) {
      case "vata":
        return "#8B5CF6";
      case "pitta":
        return "#EF4444";
      case "kapha":
        return "#10B981";
      default:
        return COLORS.primary[500];
    }
  };

  // Show loading during reset
  if (isResetting) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  // Render completion screen
  if (isComplete && profile && !isResetting) {
    return (
      <LinearGradient colors={["#FFF5E1", "#FFFFFF"]} style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <ScrollView contentContainerStyle={styles.completionContent}>
            <View style={styles.completionHeader}>
              <Ionicons
                name="checkmark-circle"
                size={80}
                color={COLORS.primary[500]}
              />
              <Text style={styles.completionTitle}>
                {t("doshaQuiz.complete")}
              </Text>
              <Text style={styles.completionSubtitle}>
                {t("doshaQuiz.resultsReady")}
              </Text>
            </View>

            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>
                {t("doshaQuiz.yourConstitution")}
              </Text>
              <View style={styles.doshaRow}>
                <View
                  style={[
                    styles.doshaBadge,
                    { backgroundColor: getDoshaColor(profile.primary) },
                  ]}
                >
                  <Text style={styles.doshaName}>
                    {profile.primary.toUpperCase()}
                  </Text>
                </View>
                {profile.secondary && (
                  <>
                    <Text style={styles.dashText}>-</Text>
                    <View
                      style={[
                        styles.doshaBadge,
                        { backgroundColor: getDoshaColor(profile.secondary) },
                      ]}
                    >
                      <Text style={styles.doshaName}>
                        {profile.secondary.toUpperCase()}
                      </Text>
                    </View>
                  </>
                )}
              </View>

              <Text style={styles.constitutionType}>
                {profile.constitution === "single" &&
                  t("doshaQuiz.singleDosha")}
                {profile.constitution === "dual" && t("doshaQuiz.dualDosha")}
                {profile.constitution === "tri-doshic" &&
                  t("doshaQuiz.triDoshic")}
              </Text>

              <View style={styles.percentageContainer}>
                <View style={styles.percentageRow}>
                  <View style={styles.percentageLabel}>
                    <View
                      style={[styles.colorDot, { backgroundColor: "#8B5CF6" }]}
                    />
                    <Text style={styles.percentageText}>Vata</Text>
                  </View>
                  <Text style={styles.percentageValue}>
                    {profile.percentage.vata}%
                  </Text>
                </View>

                <View style={styles.percentageRow}>
                  <View style={styles.percentageLabel}>
                    <View
                      style={[styles.colorDot, { backgroundColor: "#EF4444" }]}
                    />
                    <Text style={styles.percentageText}>Pitta</Text>
                  </View>
                  <Text style={styles.percentageValue}>
                    {profile.percentage.pitta}%
                  </Text>
                </View>

                <View style={styles.percentageRow}>
                  <View style={styles.percentageLabel}>
                    <View
                      style={[styles.colorDot, { backgroundColor: "#10B981" }]}
                    />
                    <Text style={styles.percentageText}>Kapha</Text>
                  </View>
                  <Text style={styles.percentageValue}>
                    {profile.percentage.kapha}%
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleViewProfile}
            >
              <Text style={styles.primaryButtonText}>
                {t("doshaQuiz.viewProfile")}
              </Text>
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handleRestart}
            >
              <Ionicons
                name="refresh-outline"
                size={20}
                color={COLORS.primary[500]}
              />
              <Text style={styles.secondaryButtonText}>
                {t("doshaQuiz.retakeQuiz")}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  // Render quiz screen
  return (
    <LinearGradient colors={["#FFF5E1", "#FFFFFF"]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.neutral[900]} />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>{t("doshaQuiz.title")}</Text>
            <Text style={styles.headerSubtitle}>
              {currentQuestionIndex + 1} / {DOSHA_QUIZ_QUESTIONS.length}
            </Text>
          </View>
          <View style={styles.headerRight} />
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>{Math.round(progress)}%</Text>
        </View>

        {/* Question Card */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[
              styles.questionCard,
              { transform: [{ translateX: slideAnim }] },
            ]}
          >
            {/* Category Badge */}
            <View style={styles.categoryBadge}>
              <Ionicons
                name={getCategoryIcon(currentQuestion.category) as any}
                size={16}
                color={COLORS.primary[500]}
              />
              <Text style={styles.categoryText}>
                {t(`doshaQuiz.categories.${currentQuestion.category}`)}
              </Text>
            </View>

            {/* Question */}
            <Text style={styles.questionText}>
              {getQuestionText(currentQuestion)}
            </Text>

            {/* Options */}
            <View style={styles.optionsContainer}>
              {currentQuestion.options.map((option, index) => {
                const isSelected = answers[currentQuestion.id] === index;
                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.optionCard,
                      isSelected && styles.optionCardSelected,
                    ]}
                    onPress={() => handleSelectOption(index)}
                    activeOpacity={0.7}
                  >
                    <View
                      style={[
                        styles.radioButton,
                        isSelected && styles.radioButtonSelected,
                      ]}
                    >
                      {isSelected && <View style={styles.radioButtonInner} />}
                    </View>
                    <Text
                      style={[
                        styles.optionText,
                        isSelected && styles.optionTextSelected,
                      ]}
                    >
                      {getOptionText(option)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </Animated.View>
        </ScrollView>

        {/* Navigation Buttons */}
        <View style={styles.navigationContainer}>
          <TouchableOpacity
            style={[
              styles.navButton,
              currentQuestionIndex === 0 && styles.navButtonDisabled,
            ]}
            onPress={handlePrevious}
            disabled={currentQuestionIndex === 0}
          >
            <Ionicons
              name="chevron-back"
              size={24}
              color={
                currentQuestionIndex === 0 ? "#D1D5DB" : COLORS.neutral[900]
              }
            />
            <Text
              style={[
                styles.navButtonText,
                currentQuestionIndex === 0 && styles.navButtonTextDisabled,
              ]}
            >
              {t("common.previous")}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.nextButton,
              !hasAnswered && styles.nextButtonDisabled,
            ]}
            onPress={handleNext}
            disabled={!hasAnswered}
          >
            <Text
              style={[
                styles.nextButtonText,
                !hasAnswered && styles.nextButtonTextDisabled,
              ]}
            >
              {isLastQuestion ? t("common.finish") : t("common.next")}
            </Text>
            <Ionicons
              name="chevron-forward"
              size={24}
              color={!hasAnswered ? "#D1D5DB" : "#FFFFFF"}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  backButton: {
    padding: 8,
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.neutral[900],
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.neutral[600],
    marginTop: 2,
  },
  headerRight: {
    width: 40,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary[500],
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.neutral[900],
    marginLeft: 12,
    minWidth: 40,
    textAlign: "right",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  questionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF5E1",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 16,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.primary[500],
    marginLeft: 6,
  },
  questionText: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.neutral[900],
    marginBottom: 24,
    lineHeight: 28,
  },
  optionsContainer: {
    gap: 12,
  },
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 16,
  },
  optionCardSelected: {
    backgroundColor: "#FFF5E1",
    borderColor: COLORS.primary[500],
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  radioButtonSelected: {
    borderColor: COLORS.primary[500],
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary[500],
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.neutral[900],
    lineHeight: 22,
  },
  optionTextSelected: {
    fontWeight: "600",
    color: COLORS.neutral[900],
  },
  navigationContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  navButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#F9FAFB",
  },
  navButtonDisabled: {
    opacity: 0.5,
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.neutral[900],
    marginLeft: 8,
  },
  navButtonTextDisabled: {
    color: "#D1D5DB",
  },
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.primary[500],
  },
  nextButtonDisabled: {
    backgroundColor: "#E5E7EB",
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginRight: 8,
  },
  nextButtonTextDisabled: {
    color: "#D1D5DB",
  },
  completionContent: {
    padding: 24,
    alignItems: "center",
  },
  completionHeader: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 32,
  },
  completionTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.neutral[900],
    marginTop: 16,
  },
  completionSubtitle: {
    fontSize: 16,
    color: COLORS.neutral[600],
    marginTop: 8,
  },
  resultCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  resultLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.neutral[600],
    marginBottom: 12,
    textAlign: "center",
  },
  doshaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  doshaBadge: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
  },
  doshaName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  dashText: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.neutral[600],
    marginHorizontal: 12,
  },
  constitutionType: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.neutral[900],
    textAlign: "center",
    marginBottom: 24,
  },
  percentageContainer: {
    gap: 12,
  },
  percentageRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  percentageLabel: {
    flexDirection: "row",
    alignItems: "center",
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  percentageText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.neutral[900],
  },
  percentageValue: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.neutral[900],
  },
  primaryButton: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary[500],
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginRight: 8,
  },
  secondaryButton: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F9FAFB",
    paddingVertical: 16,
    borderRadius: 12,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primary[500],
    marginLeft: 8,
  },
});
