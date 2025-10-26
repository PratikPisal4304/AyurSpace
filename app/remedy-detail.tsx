// @ts-nocheck
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { DesignTokens } from "@/constants/DesignTokens";
import { getRemedyById, getRelatedRemedies } from "../src/data/remediesData";
import { useRemediesStore } from "@/store/useRemediesStore";

export default function RemedyDetailScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { id } = useLocalSearchParams();

  // Global state
  const {
    bookmarkedRemedies,
    toggleBookmark,
    addToRecentlyViewed,
    triedRemedies,
    markAsTried,
    unmarkAsTried,
  } = useRemediesStore();

  const [expandedSections, setExpandedSections] = useState<string[]>([
    "ingredients",
    "steps",
    "benefits",
  ]);

  const remedy = getRemedyById(id as string);
  const relatedRemedies = getRelatedRemedies(id as string);

  // Sync local state with store
  const isBookmarked = bookmarkedRemedies.includes(id as string);
  const isTried = triedRemedies.includes(id as string);

  // Track recently viewed
  useEffect(() => {
    if (remedy && id) {
      addToRecentlyViewed(id as string);
    }
  }, [id, remedy]);

  if (!remedy) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle"
            size={64}
            color={DesignTokens.colors.error[500]}
          />
          <Text style={styles.errorText}>Remedy not found</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return DesignTokens.colors.success[500];
      case "Medium":
        return DesignTokens.colors.warning[500];
      case "Hard":
        return DesignTokens.colors.error[500];
      default:
        return DesignTokens.colors.text.secondary;
    }
  };

  const handleShare = async () => {
    const shareContent = `${remedy.title}\n\n${
      remedy.description
    }\n\nDifficulty: ${remedy.difficulty} | Duration: ${
      remedy.duration
    }\n\nIngredients:\n${remedy.ingredients
      .map((ing) => `• ${ing.name}: ${ing.quantity}`)
      .join("\n")}\n\nFrom AyurSpace 🌿`;

    try {
      await Share.share({ message: shareContent });
    } catch (error) {
      Alert.alert("Error", "Could not share remedy");
    }
  };

  const handleBookmark = () => {
    toggleBookmark(id as string);
    Alert.alert(
      "Success",
      isBookmarked ? "Removed from bookmarks" : "Added to bookmarks!"
    );
  };

  const handleTried = () => {
    if (isTried) {
      unmarkAsTried(id as string);
      Alert.alert("Success", "Removed from tried list");
    } else {
      markAsTried(id as string);
      Alert.alert("Success", "Great! Marked as tried 🎉");
    }
  };

  const renderCollapsibleSection = (
    title: string,
    icon: string,
    sectionKey: string,
    content: React.ReactNode
  ) => {
    const isExpanded = expandedSections.includes(sectionKey);

    return (
      <View style={styles.section}>
        <TouchableOpacity
          style={styles.sectionHeader}
          onPress={() => toggleSection(sectionKey)}
          activeOpacity={0.7}
        >
          <View style={styles.sectionHeaderLeft}>
            <Ionicons
              name={icon}
              size={20}
              color={DesignTokens.colors.primary[600]}
            />
            <Text style={styles.sectionTitle}>{title}</Text>
          </View>
          <Ionicons
            name={isExpanded ? "chevron-up" : "chevron-down"}
            size={20}
            color={DesignTokens.colors.text.tertiary}
          />
        </TouchableOpacity>
        {isExpanded && <View style={styles.sectionContent}>{content}</View>}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={[]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={DesignTokens.colors.text.primary}
          />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={handleBookmark}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isBookmarked ? "bookmark" : "bookmark-outline"}
              size={24}
              color={
                isBookmarked
                  ? DesignTokens.colors.primary[600]
                  : DesignTokens.colors.text.primary
              }
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={handleShare}
            activeOpacity={0.7}
          >
            <Ionicons
              name="share-social-outline"
              size={24}
              color={DesignTokens.colors.text.primary}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.hero}>
          <View
            style={[
              styles.heroIcon,
              { backgroundColor: DesignTokens.colors.primary[100] },
            ]}
          >
            <Ionicons
              name={remedy.icon}
              size={40}
              color={DesignTokens.colors.primary[600]}
            />
          </View>
          <Text style={styles.title}>{remedy.title}</Text>
          <Text style={styles.category}>{remedy.category}</Text>
          {remedy.subcategory && (
            <Text style={styles.subcategory}>{remedy.subcategory}</Text>
          )}

          {/* Rating & Reviews */}
          <View style={styles.ratingContainer}>
            <Ionicons
              name="star"
              size={18}
              color={DesignTokens.colors.warning[500]}
            />
            <Text style={styles.ratingText}>{remedy.rating}</Text>
            <Text style={styles.reviewsText}>({remedy.reviews} reviews)</Text>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          <View style={styles.statCard}>
            <Ionicons
              name="time"
              size={24}
              color={DesignTokens.colors.primary[600]}
            />
            <Text style={styles.statValue}>{remedy.duration}</Text>
            <Text style={styles.statLabel}>Total Time</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons
              name="restaurant"
              size={24}
              color={DesignTokens.colors.secondary[600]}
            />
            <Text style={styles.statValue}>{remedy.servings}</Text>
            <Text style={styles.statLabel}>Servings</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons
              name="flash"
              size={24}
              color={getDifficultyColor(remedy.difficulty)}
            />
            <Text
              style={[
                styles.statValue,
                { color: getDifficultyColor(remedy.difficulty) },
              ]}
            >
              {remedy.difficulty}
            </Text>
            <Text style={styles.statLabel}>Difficulty</Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.descriptionCard}>
          <Text style={styles.description}>{remedy.longDescription}</Text>
        </View>

        {/* Ayurvedic Principle */}
        {remedy.ayurvedicPrinciple && (
          <View style={styles.principleCard}>
            <View style={styles.principleHeader}>
              <MaterialCommunityIcons
                name="yoga"
                size={24}
                color={DesignTokens.colors.warning[600]}
              />
              <Text style={styles.principleTitle}>Ayurvedic Principle</Text>
            </View>
            <Text style={styles.principleText}>
              {remedy.ayurvedicPrinciple}
            </Text>
          </View>
        )}

        {/* Dosha Type */}
        <View style={styles.doshaCard}>
          <Text style={styles.doshaLabel}>Suitable for Dosha:</Text>
          <View style={styles.doshaChips}>
            {remedy.doshaType.map((dosha, index) => (
              <View key={index} style={styles.doshaChip}>
                <Text style={styles.doshaChipText}>{dosha}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Benefits Section */}
        {renderCollapsibleSection(
          "Health Benefits",
          "heart",
          "benefits",
          <View>
            {remedy.benefits.map((benefit, index) => (
              <View key={index} style={styles.benefitItem}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={DesignTokens.colors.success[500]}
                />
                <Text style={styles.benefitText}>{benefit}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Ingredients Section */}
        {renderCollapsibleSection(
          "Ingredients",
          "leaf",
          "ingredients",
          <View>
            {remedy.ingredients.map((ing, index) => (
              <View key={index} style={styles.ingredientItem}>
                <View style={styles.ingredientHeader}>
                  <View style={styles.ingredientBullet} />
                  <Text style={styles.ingredientName}>{ing.name}</Text>
                  <Text style={styles.ingredientQuantity}>{ing.quantity}</Text>
                </View>
                {ing.purpose && (
                  <Text style={styles.ingredientPurpose}>
                    Purpose: {ing.purpose}
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Steps Section */}
        {renderCollapsibleSection(
          "Step-by-Step Instructions",
          "list",
          "steps",
          <View>
            {remedy.steps.map((step, index) => (
              <View key={index} style={styles.stepItem}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{step.stepNumber}</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepText}>{step.instruction}</Text>
                  {step.tip && (
                    <View style={styles.tipContainer}>
                      <Ionicons
                        name="bulb"
                        size={14}
                        color={DesignTokens.colors.warning[600]}
                      />
                      <Text style={styles.tipText}>Tip: {step.tip}</Text>
                    </View>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Usage Guidelines */}
        {renderCollapsibleSection(
          "Usage Guidelines",
          "time-outline",
          "usage",
          <View style={styles.usageContent}>
            <View style={styles.usageItem}>
              <Text style={styles.usageLabel}>Best Time:</Text>
              <Text style={styles.usageValue}>{remedy.bestTime}</Text>
            </View>
            <View style={styles.usageItem}>
              <Text style={styles.usageLabel}>Frequency:</Text>
              <Text style={styles.usageValue}>{remedy.frequency}</Text>
            </View>
            <View style={styles.usageItem}>
              <Text style={styles.usageLabel}>Shelf Life:</Text>
              <Text style={styles.usageValue}>{remedy.shelfLife}</Text>
            </View>
            <View style={styles.usageItem}>
              <Text style={styles.usageLabel}>Storage:</Text>
              <Text style={styles.usageValue}>
                {remedy.storageInstructions}
              </Text>
            </View>
            <View style={styles.usageItem}>
              <Text style={styles.usageLabel}>Age Group:</Text>
              <Text style={styles.usageValue}>{remedy.ageGroup}</Text>
            </View>
            {remedy.calories && (
              <View style={styles.usageItem}>
                <Text style={styles.usageLabel}>Calories:</Text>
                <Text style={styles.usageValue}>{remedy.calories}</Text>
              </View>
            )}
          </View>
        )}

        {/* Precautions */}
        {renderCollapsibleSection(
          "Precautions & Safety",
          "warning",
          "precautions",
          <View>
            {remedy.precautions.map((precaution, index) => (
              <View key={index} style={styles.precautionItem}>
                <Ionicons
                  name="alert-circle"
                  size={18}
                  color={DesignTokens.colors.warning[600]}
                />
                <Text style={styles.precautionText}>{precaution}</Text>
              </View>
            ))}

            {remedy.sideEffects && remedy.sideEffects.length > 0 && (
              <View style={styles.subsection}>
                <Text style={styles.subsectionTitle}>
                  Possible Side Effects:
                </Text>
                {remedy.sideEffects.map((effect, index) => (
                  <Text key={index} style={styles.subsectionText}>
                    • {effect}
                  </Text>
                ))}
              </View>
            )}

            {remedy.contraindications &&
              remedy.contraindications.length > 0 && (
                <View style={styles.subsection}>
                  <Text style={styles.subsectionTitle}>Contraindications:</Text>
                  {remedy.contraindications.map((contra, index) => (
                    <Text key={index} style={styles.subsectionText}>
                      • {contra}
                    </Text>
                  ))}
                </View>
              )}
          </View>
        )}

        {/* Scientific Evidence */}
        {remedy.scientificEvidence &&
          renderCollapsibleSection(
            "Scientific Evidence",
            "flask",
            "evidence",
            <Text style={styles.evidenceText}>{remedy.scientificEvidence}</Text>
          )}

        {/* Alternatives */}
        {remedy.alternatives &&
          remedy.alternatives.length > 0 &&
          renderCollapsibleSection(
            "Alternative Remedies",
            "swap-horizontal",
            "alternatives",
            <View>
              {remedy.alternatives.map((alt, index) => (
                <View key={index} style={styles.alternativeItem}>
                  <Ionicons
                    name="arrow-forward"
                    size={16}
                    color={DesignTokens.colors.primary[600]}
                  />
                  <Text style={styles.alternativeText}>{alt}</Text>
                </View>
              ))}
            </View>
          )}

        {/* Related Remedies */}
        {relatedRemedies.length > 0 && (
          <View style={styles.relatedSection}>
            <Text style={styles.relatedTitle}>Related Remedies</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {relatedRemedies.map((related) => (
                <TouchableOpacity
                  key={related.id}
                  style={styles.relatedCard}
                  onPress={() => router.push(`/remedy-detail?id=${related.id}`)}
                  activeOpacity={0.7}
                >
                  <View
                    style={[
                      styles.relatedIcon,
                      { backgroundColor: DesignTokens.colors.secondary[100] },
                    ]}
                  >
                    <Ionicons
                      name={related.icon}
                      size={24}
                      color={DesignTokens.colors.secondary[600]}
                    />
                  </View>
                  <Text style={styles.relatedCardTitle} numberOfLines={2}>
                    {related.title}
                  </Text>
                  <View style={styles.relatedCardFooter}>
                    <Ionicons
                      name="time"
                      size={12}
                      color={DesignTokens.colors.text.tertiary}
                    />
                    <Text style={styles.relatedCardDuration}>
                      {related.duration}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.actionButton, isTried && styles.actionButtonSuccess]}
            onPress={handleTried}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isTried ? "checkmark-circle" : "checkmark-circle-outline"}
              size={20}
              color={DesignTokens.colors.background.default}
            />
            <Text style={styles.actionButtonText}>
              {isTried ? "Tried ✓" : "Mark as Tried"}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.actionButtonSecondary]}
            onPress={() =>
              Alert.alert(
                "Start Preparation",
                "Timer and step-by-step guide coming soon!"
              )
            }
            activeOpacity={0.7}
          >
            <Ionicons
              name="play"
              size={20}
              color={DesignTokens.colors.primary[600]}
            />
            <Text
              style={[
                styles.actionButtonText,
                styles.actionButtonTextSecondary,
              ]}
            >
              Start Preparation
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: DesignTokens.spacing.xxxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DesignTokens.colors.background.secondary,
    paddingTop: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: DesignTokens.spacing.lg,
    paddingVertical: DesignTokens.spacing.md,
    backgroundColor: DesignTokens.colors.background.default,
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.border.light,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: DesignTokens.radius.full,
    backgroundColor: DesignTokens.colors.background.secondary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  headerActions: {
    flexDirection: "row",
    gap: DesignTokens.spacing.sm,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: DesignTokens.spacing.lg,
  },
  hero: {
    alignItems: "center",
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.xl,
    padding: DesignTokens.spacing.xl,
    marginBottom: DesignTokens.spacing.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  heroIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: DesignTokens.spacing.lg,
    shadowColor: DesignTokens.colors.primary[600],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: DesignTokens.colors.text.primary,
    textAlign: "center",
    marginBottom: DesignTokens.spacing.sm,
    letterSpacing: 0.3,
  },
  category: {
    fontSize: DesignTokens.typography.size.lg,
    color: DesignTokens.colors.primary[600],
    fontWeight: "700",
    marginBottom: DesignTokens.spacing.xs,
    letterSpacing: 0.5,
  },
  subcategory: {
    fontSize: DesignTokens.typography.size.base,
    color: DesignTokens.colors.text.secondary,
    marginBottom: DesignTokens.spacing.md,
    fontWeight: "500",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: DesignTokens.spacing.xs,
  },
  ratingText: {
    fontSize: DesignTokens.typography.size.xl,
    fontWeight: "800",
    color: DesignTokens.colors.text.primary,
  },
  reviewsText: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.tertiary,
    fontWeight: "500",
  },
  quickStats: {
    flexDirection: "row",
    gap: DesignTokens.spacing.md,
    marginBottom: DesignTokens.spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.lg,
    padding: DesignTokens.spacing.lg,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginTop: DesignTokens.spacing.sm,
  },
  statLabel: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.tertiary,
    marginTop: 4,
    fontWeight: "600",
  },
  descriptionCard: {
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.lg,
    padding: DesignTokens.spacing.xl,
    marginBottom: DesignTokens.spacing.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  description: {
    fontSize: DesignTokens.typography.size.base,
    color: DesignTokens.colors.text.secondary,
    lineHeight: 26,
    fontWeight: "400",
  },
  principleCard: {
    backgroundColor: DesignTokens.colors.warning[50],
    borderRadius: DesignTokens.radius.lg,
    padding: DesignTokens.spacing.xl,
    marginBottom: DesignTokens.spacing.lg,
    borderLeftWidth: 5,
    borderLeftColor: DesignTokens.colors.warning[600],
    shadowColor: DesignTokens.colors.warning[300],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  principleHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.sm,
    marginBottom: DesignTokens.spacing.md,
  },
  principleTitle: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: "800",
    color: DesignTokens.colors.text.primary,
  },
  principleText: {
    fontSize: DesignTokens.typography.size.base,
    color: DesignTokens.colors.text.secondary,
    lineHeight: 24,
    fontWeight: "400",
  },
  doshaCard: {
    backgroundColor: DesignTokens.colors.primary[50],
    borderRadius: DesignTokens.radius.lg,
    padding: DesignTokens.spacing.lg,
    marginBottom: DesignTokens.spacing.lg,
    shadowColor: DesignTokens.colors.primary[300],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  doshaLabel: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.sm,
  },
  doshaChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: DesignTokens.spacing.sm,
  },
  doshaChip: {
    backgroundColor: DesignTokens.colors.primary[600],
    paddingHorizontal: DesignTokens.spacing.lg,
    paddingVertical: DesignTokens.spacing.sm,
    borderRadius: DesignTokens.radius.full,
    shadowColor: DesignTokens.colors.primary[600],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  doshaChipText: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "700",
    color: DesignTokens.colors.background.default,
    letterSpacing: 0.5,
  },
  section: {
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.lg,
    marginBottom: DesignTokens.spacing.md,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: DesignTokens.spacing.lg,
    backgroundColor: DesignTokens.colors.background.default,
  },
  sectionHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.md,
  },
  sectionTitle: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: "800",
    color: DesignTokens.colors.text.primary,
    letterSpacing: 0.3,
  },
  sectionContent: {
    padding: DesignTokens.spacing.lg,
    paddingTop: 0,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: DesignTokens.spacing.sm,
    marginBottom: DesignTokens.spacing.md,
  },
  benefitText: {
    flex: 1,
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    lineHeight: 20,
  },
  ingredientItem: {
    marginBottom: DesignTokens.spacing.md,
    paddingBottom: DesignTokens.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.border.light,
  },
  ingredientHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: DesignTokens.spacing.xs,
  },
  ingredientBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: DesignTokens.colors.secondary[500],
    marginRight: DesignTokens.spacing.sm,
  },
  ingredientName: {
    flex: 1,
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
  },
  ingredientQuantity: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.primary[600],
    fontWeight: "600",
  },
  ingredientPurpose: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.tertiary,
    fontStyle: "italic",
    marginLeft: DesignTokens.spacing.lg,
  },
  stepItem: {
    flexDirection: "row",
    marginBottom: DesignTokens.spacing.lg,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: DesignTokens.colors.primary[600],
    alignItems: "center",
    justifyContent: "center",
    marginRight: DesignTokens.spacing.md,
  },
  stepNumberText: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "700",
    color: DesignTokens.colors.background.default,
  },
  stepContent: {
    flex: 1,
  },
  stepText: {
    fontSize: DesignTokens.typography.size.base,
    color: DesignTokens.colors.text.primary,
    lineHeight: 24,
    marginBottom: DesignTokens.spacing.xs,
  },
  tipContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: DesignTokens.spacing.xs,
    backgroundColor: DesignTokens.colors.warning[50],
    padding: DesignTokens.spacing.sm,
    borderRadius: DesignTokens.radius.base,
    marginTop: DesignTokens.spacing.xs,
  },
  tipText: {
    flex: 1,
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    fontStyle: "italic",
  },
  usageContent: {
    gap: DesignTokens.spacing.md,
  },
  usageItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: DesignTokens.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.border.light,
  },
  usageLabel: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.text.secondary,
    flex: 1,
  },
  usageValue: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.primary,
    flex: 2,
    textAlign: "right",
  },
  precautionItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: DesignTokens.spacing.sm,
    backgroundColor: DesignTokens.colors.warning[50],
    padding: DesignTokens.spacing.sm,
    borderRadius: DesignTokens.radius.base,
    marginBottom: DesignTokens.spacing.sm,
  },
  precautionText: {
    flex: 1,
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    lineHeight: 20,
  },
  subsection: {
    marginTop: DesignTokens.spacing.md,
    paddingTop: DesignTokens.spacing.md,
    borderTopWidth: 1,
    borderTopColor: DesignTokens.colors.border.light,
  },
  subsectionTitle: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.sm,
  },
  subsectionText: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    lineHeight: 20,
    marginBottom: 4,
  },
  evidenceText: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    lineHeight: 22,
  },
  alternativeItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.sm,
    marginBottom: DesignTokens.spacing.sm,
  },
  alternativeText: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
  },
  relatedSection: {
    marginTop: DesignTokens.spacing.lg,
    marginBottom: DesignTokens.spacing.lg,
  },
  relatedTitle: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.md,
  },
  relatedCard: {
    width: 140,
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.md,
    marginRight: DesignTokens.spacing.md,
    ...DesignTokens.elevation.sm,
  },
  relatedIcon: {
    width: 48,
    height: 48,
    borderRadius: DesignTokens.radius.base,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: DesignTokens.spacing.sm,
  },
  relatedCardTitle: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.sm,
    minHeight: 36,
  },
  relatedCardFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  relatedCardDuration: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.tertiary,
  },
  actionButtons: {
    flexDirection: "row",
    gap: DesignTokens.spacing.md,
    marginTop: DesignTokens.spacing.lg,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: DesignTokens.spacing.sm,
    paddingVertical: DesignTokens.spacing.md,
    borderRadius: DesignTokens.radius.md,
    backgroundColor: DesignTokens.colors.primary[600],
  },
  actionButtonSuccess: {
    backgroundColor: DesignTokens.colors.success[600],
  },
  actionButtonSecondary: {
    backgroundColor: DesignTokens.colors.background.default,
    borderWidth: 2,
    borderColor: DesignTokens.colors.primary[600],
  },
  actionButtonText: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.background.default,
  },
  actionButtonTextSecondary: {
    color: DesignTokens.colors.primary[600],
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: DesignTokens.spacing.xl,
  },
  errorText: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
    marginTop: DesignTokens.spacing.md,
    marginBottom: DesignTokens.spacing.lg,
  },
  backButton: {
    backgroundColor: DesignTokens.colors.primary[600],
    paddingHorizontal: DesignTokens.spacing.lg,
    paddingVertical: DesignTokens.spacing.md,
    borderRadius: DesignTokens.radius.md,
  },
  backButtonText: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.background.default,
  },
});
