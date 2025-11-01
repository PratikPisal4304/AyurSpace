/**
 * Dosha Profile Screen
 * Personalized Prakriti Profile with Recommendations
 */

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { type DoshaProfile } from "../src/data/doshaQuizData";
import { DesignTokens } from "../src/constants/DesignTokens";

const { width } = Dimensions.get("window");

interface DoshaInfo {
  characteristics: string[];
  strengths: string[];
  weaknesses: string[];
  diet: string[];
  lifestyle: string[];
  exercise: string[];
  herbs: string[];
}

const DOSHA_INFO: Record<string, DoshaInfo> = {
  vata: {
    characteristics: [
      "Light, thin body frame",
      "Quick mind, creative",
      "Variable energy levels",
      "Dry skin and hair",
      "Cold hands and feet",
    ],
    strengths: [
      "Highly creative and adaptable",
      "Quick learner",
      "Enthusiastic and energetic",
      "Flexible and open-minded",
    ],
    weaknesses: [
      "Prone to anxiety and worry",
      "Irregular digestion",
      "Difficulty gaining weight",
      "Sensitive to cold",
      "Insomnia",
    ],
    diet: [
      "Warm, cooked, moist foods",
      "Sweet, sour, salty tastes",
      "Avoid raw, cold, dry foods",
      "Regular meal times",
      "Grounding foods like root vegetables",
    ],
    lifestyle: [
      "Regular daily routine",
      "Adequate rest and sleep",
      "Stay warm and avoid cold",
      "Oil massage (Abhyanga)",
      "Meditation and grounding practices",
    ],
    exercise: [
      "Gentle, grounding exercises",
      "Yoga (Hatha, Yin)",
      "Walking, swimming",
      "Tai Chi, Qigong",
      "Avoid excessive cardio",
    ],
    herbs: ["Ashwagandha", "Shatavari", "Brahmi", "Jatamansi", "Bala"],
  },
  pitta: {
    characteristics: [
      "Medium build, muscular",
      "Sharp intellect",
      "Strong digestion",
      "Warm body temperature",
      "Oily, sensitive skin",
    ],
    strengths: [
      "Intelligent and focused",
      "Natural leaders",
      "Good digestion",
      "Confident and courageous",
    ],
    weaknesses: [
      "Prone to anger and irritability",
      "Sensitive to heat",
      "Acidity and inflammation",
      "Perfectionist tendencies",
      "Skin rashes",
    ],
    diet: [
      "Cool, refreshing foods",
      "Sweet, bitter, astringent tastes",
      "Avoid spicy, sour, salty foods",
      "Raw vegetables and fruits",
      "Cooling herbs and spices",
    ],
    lifestyle: [
      "Stay cool, avoid excess heat",
      "Regular relaxation",
      "Avoid overworking",
      "Time in nature",
      "Practice patience and forgiveness",
    ],
    exercise: [
      "Moderate intensity",
      "Swimming, cycling",
      "Yoga (cooling poses)",
      "Avoid competitive sports",
      "Evening exercise preferred",
    ],
    herbs: ["Neem", "Aloe Vera", "Coriander", "Fennel", "Shatavari"],
  },
  kapha: {
    characteristics: [
      "Heavy, solid build",
      "Calm, steady mind",
      "Slow digestion",
      "Cool, moist skin",
      "Strong endurance",
    ],
    strengths: [
      "Patient and compassionate",
      "Strong immunity",
      "Good stamina",
      "Stable emotions",
    ],
    weaknesses: [
      "Prone to weight gain",
      "Sluggish digestion",
      "Lethargy and depression",
      "Congestion and allergies",
      "Attachment and possessiveness",
    ],
    diet: [
      "Light, warm, dry foods",
      "Pungent, bitter, astringent tastes",
      "Avoid heavy, oily, cold foods",
      "Eat smaller portions",
      "Stimulating spices",
    ],
    lifestyle: [
      "Regular vigorous exercise",
      "Stay warm and dry",
      "Avoid daytime napping",
      "Mental stimulation",
      "Variety and new experiences",
    ],
    exercise: [
      "Vigorous, energizing exercise",
      "Running, aerobics",
      "Yoga (dynamic, hot)",
      "Competitive sports",
      "Morning exercise preferred",
    ],
    herbs: ["Trikatu", "Guggul", "Triphala", "Punarnava", "Ginger"],
  },
};

export default function DoshaProfileScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const [profile, setProfile] = useState<DoshaProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const saved = await AsyncStorage.getItem("@ayurspace_dosha_profile");
      if (saved) {
        setProfile(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Error loading dosha profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const getDoshaColor = (dosha: string) => {
    switch (dosha) {
      case "vata":
        return "#8B5CF6";
      case "pitta":
        return "#EF4444";
      case "kapha":
        return "#10B981";
      default:
        return DesignTokens.colors.primary[500];
    }
  };

  const getDoshaGradient = (dosha: string): [string, string] => {
    switch (dosha) {
      case "vata":
        return ["#8B5CF6", "#6D28D9"];
      case "pitta":
        return ["#EF4444", "#DC2626"];
      case "kapha":
        return ["#10B981", "#059669"];
      default:
        return [
          DesignTokens.colors.primary[500],
          DesignTokens.colors.primary[600],
        ];
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <LinearGradient colors={["#FFF5E1", "#FFFFFF"]} style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.emptyState}>
            <Ionicons
              name="body-outline"
              size={80}
              color={DesignTokens.colors.neutral[400]}
            />
            <Text style={styles.emptyTitle}>{t("doshaProfile.noPrakrit")}</Text>
            <Text style={styles.emptySubtitle}>
              {t("doshaProfile.takeQuiz")}
            </Text>
            <TouchableOpacity
              style={styles.takeQuizButton}
              onPress={async () => {
                try {
                  console.log("Start quiz button pressed - setting flags");
                  await AsyncStorage.setItem("@ayurspace_retake_quiz", "true");
                  console.log("Starting quiz with retake flag");

                  // Use replace to force remount
                  router.replace({
                    pathname: "/dosha-quiz",
                    params: { retake: "true", ts: Date.now().toString() },
                  });
                } catch (error) {
                  console.error("Navigation error:", error);
                }
              }}
            >
              <Text style={styles.takeQuizText}>
                {t("doshaProfile.startQuiz")}
              </Text>
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  const primaryInfo = DOSHA_INFO[profile.primary];
  const secondaryInfo = profile.secondary
    ? DOSHA_INFO[profile.secondary]
    : null;

  return (
    <LinearGradient colors={["#FFF5E1", "#FFFFFF"]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={DesignTokens.colors.neutral[900]}
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t("doshaProfile.title")}</Text>
          <TouchableOpacity
            onPress={async () => {
              try {
                console.log("Retake button pressed - setting flags");
                await AsyncStorage.setItem("@ayurspace_retake_quiz", "true");
                console.log("Navigating to quiz with retake flag");

                // Use replace instead of push to force remount
                router.replace({
                  pathname: "/dosha-quiz",
                  params: { retake: "true", ts: Date.now().toString() },
                });
              } catch (error) {
                console.error("Navigation error:", error);
              }
            }}
          >
            <Ionicons
              name="refresh-outline"
              size={24}
              color={DesignTokens.colors.neutral[900]}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Dosha Header Card */}
          <LinearGradient
            colors={getDoshaGradient(profile.primary)}
            style={styles.doshaHeaderCard}
          >
            <Text style={styles.doshaHeaderLabel}>
              {t("doshaProfile.yourConstitution")}
            </Text>
            <View style={styles.doshaNameRow}>
              <Text style={styles.doshaHeaderName}>
                {profile.primary.toUpperCase()}
              </Text>
              {profile.secondary && (
                <>
                  <Text style={styles.doshaHeaderDash}>-</Text>
                  <Text style={styles.doshaHeaderName}>
                    {profile.secondary.toUpperCase()}
                  </Text>
                </>
              )}
            </View>
            <Text style={styles.doshaHeaderSubtitle}>
              {profile.constitution === "single" &&
                t("doshaProfile.singleDosha")}
              {profile.constitution === "dual" && t("doshaProfile.dualDosha")}
              {profile.constitution === "tri-doshic" &&
                t("doshaProfile.triDoshic")}
            </Text>

            {/* Percentage Bars */}
            <View style={styles.percentageBars}>
              <View style={styles.percentageBar}>
                <Text style={styles.percentageLabel}>Vata</Text>
                <View style={styles.barContainer}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: `${profile.percentage.vata}%`,
                        backgroundColor: "#8B5CF6",
                      },
                    ]}
                  />
                </View>
                <Text style={styles.percentageValue}>
                  {profile.percentage.vata}%
                </Text>
              </View>

              <View style={styles.percentageBar}>
                <Text style={styles.percentageLabel}>Pitta</Text>
                <View style={styles.barContainer}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: `${profile.percentage.pitta}%`,
                        backgroundColor: "#EF4444",
                      },
                    ]}
                  />
                </View>
                <Text style={styles.percentageValue}>
                  {profile.percentage.pitta}%
                </Text>
              </View>

              <View style={styles.percentageBar}>
                <Text style={styles.percentageLabel}>Kapha</Text>
                <View style={styles.barContainer}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: `${profile.percentage.kapha}%`,
                        backgroundColor: "#10B981",
                      },
                    ]}
                  />
                </View>
                <Text style={styles.percentageValue}>
                  {profile.percentage.kapha}%
                </Text>
              </View>
            </View>
          </LinearGradient>

          {/* Primary Dosha Information */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <View
                style={[
                  styles.sectionBadge,
                  { backgroundColor: getDoshaColor(profile.primary) + "20" },
                ]}
              >
                <Text
                  style={[
                    styles.sectionBadgeText,
                    { color: getDoshaColor(profile.primary) },
                  ]}
                >
                  {t("doshaProfile.primary")}
                </Text>
              </View>
              <Text style={styles.sectionTitle}>
                {profile.primary.toUpperCase()} Characteristics
              </Text>
            </View>

            <InfoCard
              title={t("doshaProfile.characteristics")}
              items={primaryInfo.characteristics}
              icon="body-outline"
            />
            <InfoCard
              title={t("doshaProfile.strengths")}
              items={primaryInfo.strengths}
              icon="star-outline"
            />
            <InfoCard
              title={t("doshaProfile.weaknesses")}
              items={primaryInfo.weaknesses}
              icon="warning-outline"
            />
            <InfoCard
              title={t("doshaProfile.diet")}
              items={primaryInfo.diet}
              icon="restaurant-outline"
            />
            <InfoCard
              title={t("doshaProfile.lifestyle")}
              items={primaryInfo.lifestyle}
              icon="sunny-outline"
            />
            <InfoCard
              title={t("doshaProfile.exercise")}
              items={primaryInfo.exercise}
              icon="fitness-outline"
            />
            <InfoCard
              title={t("doshaProfile.herbs")}
              items={primaryInfo.herbs}
              icon="leaf-outline"
            />
          </View>

          {/* Secondary Dosha Information */}
          {secondaryInfo && profile.secondary && (
            <View style={styles.sectionContainer}>
              <View style={styles.sectionHeader}>
                <View
                  style={[
                    styles.sectionBadge,
                    {
                      backgroundColor: getDoshaColor(profile.secondary) + "20",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.sectionBadgeText,
                      { color: getDoshaColor(profile.secondary) },
                    ]}
                  >
                    {t("doshaProfile.secondary")}
                  </Text>
                </View>
                <Text style={styles.sectionTitle}>
                  {profile.secondary.toUpperCase()} Characteristics
                </Text>
              </View>

              <InfoCard
                title={t("doshaProfile.characteristics")}
                items={secondaryInfo.characteristics}
                icon="body-outline"
              />
              <InfoCard
                title={t("doshaProfile.diet")}
                items={secondaryInfo.diet}
                icon="restaurant-outline"
              />
              <InfoCard
                title={t("doshaProfile.lifestyle")}
                items={secondaryInfo.lifestyle}
                icon="sunny-outline"
              />
            </View>
          )}

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => router.push("/(tabs)/remedies")}
            >
              <Ionicons
                name="leaf-outline"
                size={24}
                color={DesignTokens.colors.primary[500]}
              />
              <Text style={styles.actionButtonText}>
                {t("doshaProfile.remedies")}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => router.push("/(tabs)/wellness")}
            >
              <Ionicons
                name="heart-outline"
                size={24}
                color={DesignTokens.colors.primary[500]}
              />
              <Text style={styles.actionButtonText}>
                {t("doshaProfile.wellness")}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.bottomSpacing} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

// Info Card Component
function InfoCard({
  title,
  items,
  icon,
}: {
  title: string;
  items: string[];
  icon: string;
}) {
  return (
    <View style={styles.infoCard}>
      <View style={styles.infoCardHeader}>
        <Ionicons
          name={icon as any}
          size={20}
          color={DesignTokens.colors.primary[500]}
        />
        <Text style={styles.infoCardTitle}>{title}</Text>
      </View>
      <View style={styles.infoCardContent}>
        {items.map((item, index) => (
          <View key={index} style={styles.infoItem}>
            <View style={styles.bullet} />
            <Text style={styles.infoItemText}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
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
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: DesignTokens.colors.neutral[900],
    marginTop: 16,
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 16,
    color: DesignTokens.colors.neutral[600],
    marginTop: 8,
    textAlign: "center",
  },
  takeQuizButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: DesignTokens.colors.primary[500],
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 24,
  },
  takeQuizText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginRight: 8,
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
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: DesignTokens.colors.neutral[900],
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  doshaHeaderCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  doshaHeaderLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "rgba(255, 255, 255, 0.8)",
    marginBottom: 8,
    textAlign: "center",
  },
  doshaNameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  doshaHeaderName: {
    fontSize: 36,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  doshaHeaderDash: {
    fontSize: 36,
    fontWeight: "800",
    color: "rgba(255, 255, 255, 0.6)",
    marginHorizontal: 12,
  },
  doshaHeaderSubtitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "rgba(255, 255, 255, 0.9)",
    textAlign: "center",
    marginBottom: 24,
  },
  percentageBars: {
    gap: 12,
  },
  percentageBar: {
    flexDirection: "row",
    alignItems: "center",
  },
  percentageLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
    width: 50,
  },
  barContainer: {
    flex: 1,
    height: 8,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 4,
    overflow: "hidden",
    marginHorizontal: 12,
  },
  barFill: {
    height: "100%",
    borderRadius: 4,
  },
  percentageValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
    width: 40,
    textAlign: "right",
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  sectionBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: DesignTokens.colors.neutral[900],
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  infoCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  infoCardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: DesignTokens.colors.neutral[900],
    marginLeft: 8,
  },
  infoCardContent: {
    gap: 8,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: DesignTokens.colors.primary[500],
    marginTop: 6,
    marginRight: 12,
  },
  infoItemText: {
    flex: 1,
    fontSize: 14,
    color: DesignTokens.colors.neutral[700],
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: DesignTokens.colors.primary[500],
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: DesignTokens.colors.primary[500],
    marginLeft: 8,
  },
  bottomSpacing: {
    height: 40,
  },
});
