import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
  Platform,
  Alert,
  Share,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Colors, Spacing, FontSize, BorderRadius } from "@/constants/Colors";
import { Button } from "@/components/common/Button";
import { usePlantsStore } from "@/store/usePlantsStore";
import plantsData from "@/data/plants.json";

const { width } = Dimensions.get("window");

export default function PlantDetailModal() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Global state
  const {
    favoritePlants,
    toggleFavorite,
    addToRecentlyViewed,
    grownPlants,
    markAsGrowing,
    unmarkAsGrowing,
  } = usePlantsStore();

  const [selectedTab, setSelectedTab] = useState<
    "overview" | "uses" | "preparation" | "cultivation"
  >("overview");
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const scrollY = new Animated.Value(0);
  const tabFadeAnim = new Animated.Value(1);

  // Animate tab changes
  const handleTabChange = (
    tab: "overview" | "uses" | "preparation" | "cultivation"
  ) => {
    Animated.sequence([
      Animated.timing(tabFadeAnim, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(tabFadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
    setSelectedTab(tab);
  };

  // Handle refresh
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setImageError(false);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  // Get plant ID from params
  const plantId = (params.id as string) || (params.name as string) || "tulsi";

  // Find the actual plant data from plants.json
  const foundPlant = plantsData.find(
    (p: any) =>
      p.id === plantId || p.name.toLowerCase() === plantId.toLowerCase()
  );

  // Check if bookmarked/growing
  const isBookmarked = favoritePlants.includes(plantId);
  const isGrowing = grownPlants.includes(plantId);

  // Track recently viewed
  useEffect(() => {
    if (plantId && foundPlant) {
      addToRecentlyViewed(plantId);
    }
  }, [plantId, foundPlant]);

  // Handle bookmark toggle with feedback
  const handleToggleBookmark = () => {
    try {
      toggleFavorite(plantId);
      // Optional: Add haptic feedback or toast notification
    } catch (error) {
      console.error("Error toggling bookmark:", error);
      Alert.alert("Error", "Failed to update bookmark");
    }
  };

  // Handle growing toggle with feedback
  const handleToggleGrowing = () => {
    try {
      if (isGrowing) {
        unmarkAsGrowing(plantId);
        Alert.alert("Success", `Removed ${plant.name} from growing list`);
      } else {
        markAsGrowing(plantId);
        Alert.alert("Success", `Added ${plant.name} to growing list`);
      }
    } catch (error) {
      console.error("Error toggling growing status:", error);
      Alert.alert("Error", "Failed to update growing status");
    }
  };

  // Handle share functionality
  const handleShare = async () => {
    try {
      const message = `🌿 ${plant.name}\n\n🔬 Scientific Name: ${
        plant.scientificName
      }\n\n✨ Benefits:\n${plant.benefits
        .map((b: string) => `• ${b}`)
        .join("\n")}\n\n📖 Description: ${plant.description.substring(
        0,
        200
      )}...\n\nDiscover more Ayurvedic herbs with AyurSpace!`;

      await Share.share({
        message,
        title: `${plant.name} - AyurSpace`,
      });
    } catch (error) {
      console.error("Error sharing:", error);
      Alert.alert("Error", "Failed to share plant details");
    }
  };

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  // If plant not found, show error and redirect
  useEffect(() => {
    if (!foundPlant) {
      Alert.alert(
        "Plant Not Found",
        "The requested plant could not be found.",
        [
          {
            text: "Go Back",
            onPress: () => router.back(),
          },
        ]
      );
    }
  }, [foundPlant, router]);

  // Use found plant data or show loading/error
  const plantData = foundPlant
    ? {
        name: foundPlant.name,
        hindi: foundPlant.hindi || foundPlant.name,
        scientificName: foundPlant.scientificName,
        image: foundPlant.image || "https://picsum.photos/seed/tulsi/800/400",
        rating: foundPlant.rating || 4.8,
        doshas: foundPlant.doshas || ["Vata", "Kapha"],
        benefits: foundPlant.benefits || [
          "Immunity",
          "Respiratory",
          "Stress Relief",
        ],
        category: foundPlant.category || "Herbs",
        difficulty: foundPlant.difficulty || "Easy",
        season: foundPlant.season || ["Summer", "Monsoon"],
        description:
          foundPlant.description ||
          "A sacred medicinal plant with numerous health benefits.",
        uses: foundPlant.uses || [
          "Common cold and cough",
          "Fever reduction",
          "Stress and anxiety relief",
        ],
        dosage:
          foundPlant.dosage ||
          "5-10 fresh leaves daily or 300-600mg extract twice daily",
        precautions:
          foundPlant.precautions ||
          "Consult a healthcare professional before use.",
        growingTips:
          foundPlant.growingTips ||
          "Grows well in warm climate with well-drained soil.",
        harvestTime: foundPlant.harvestTime || "90-120 days after planting",
      }
    : {
        name: "Tulsi",
        hindi: "तुलसी",
        scientificName: "Ocimum sanctum",
        image: "https://picsum.photos/seed/tulsi/800/400",
        rating: 4.8,
        doshas: ["Vata", "Kapha"],
        benefits: ["Immunity", "Respiratory", "Stress Relief"],
        category: "Herbs",
        difficulty: "Easy",
        season: ["Summer", "Monsoon"],
        description:
          "Holy Basil, known as the 'Queen of Herbs', is one of the most sacred plants in India.",
        uses: [
          "Common cold and cough",
          "Fever reduction",
          "Stress and anxiety relief",
        ],
        dosage: "5-10 fresh leaves daily or 300-600mg extract twice daily",
        precautions: "Avoid during pregnancy. May lower blood sugar levels.",
        growingTips: "Grows well in warm climate with well-drained soil.",
        harvestTime: "90-120 days after planting",
      };

  const plant = {
    name: plantData.name,
    hindi: plantData.hindi,
    englishName: plantData.name,
    scientificName: plantData.scientificName,
    family: plantData.category || "Lamiaceae",
    image: plantData.image,
    rating: plantData.rating,
    reviews: 342,
    doshas: plantData.doshas,
    properties: {
      taste: "Pungent, Bitter",
      energy: "Heating",
      effect: "Balancing",
      potency: "Light",
    },
    description: plantData.description,
    benefits: plantData.benefits,
    uses: plantData.uses,
    dosage: plantData.dosage,
    precautions: plantData.precautions,
    difficulty: plantData.difficulty,
    season: plantData.season,
    growingTips: plantData.growingTips,
    harvestTime: plantData.harvestTime,
  };

  return (
    <View style={styles.container}>
      {/* Animated Header with Plant Name */}
      <Animated.View
        style={[
          styles.animatedHeader,
          {
            opacity: headerOpacity,
            transform: [
              {
                translateY: headerOpacity.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-50, 0],
                }),
              },
            ],
          },
        ]}
      >
        <TouchableOpacity
          style={styles.headerBackButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.neutral[900]} />
        </TouchableOpacity>
        <Text style={styles.animatedHeaderTitle}>{plant.name}</Text>
        <TouchableOpacity
          style={[
            styles.headerBookmarkButton,
            isBookmarked && styles.headerBookmarkButtonActive,
          ]}
          onPress={handleToggleBookmark}
        >
          <Ionicons
            name={isBookmarked ? "bookmark" : "bookmark-outline"}
            size={24}
            color={isBookmarked ? Colors.white : Colors.neutral[900]}
          />
        </TouchableOpacity>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {/* Hero Image with Gradient Overlay */}
        <View style={styles.heroContainer}>
          {!imageError ? (
            <Animated.Image
              source={{ uri: plant.image }}
              style={[
                styles.heroImage,
                {
                  transform: [
                    {
                      translateY: scrollY.interpolate({
                        inputRange: [-300, 0, 300],
                        outputRange: [-150, 0, 150],
                        extrapolate: "clamp",
                      }),
                    },
                    {
                      scale: scrollY.interpolate({
                        inputRange: [-300, 0],
                        outputRange: [1.5, 1],
                        extrapolate: "clamp",
                      }),
                    },
                  ],
                },
              ]}
              onError={() => setImageError(true)}
            />
          ) : (
            <View style={[styles.heroImage, styles.heroImagePlaceholder]}>
              <Ionicons
                name="leaf"
                size={80}
                color={Colors.sacred.tulsi}
                style={{ opacity: 0.3 }}
              />
            </View>
          )}
          <View style={styles.heroGradient} />

          {/* Floating Back Button */}
          <TouchableOpacity
            style={styles.floatingBackButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
            accessible={true}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Ionicons name="arrow-back" size={24} color={Colors.neutral[900]} />
          </TouchableOpacity>

          {/* Floating Bookmark Button */}
          <TouchableOpacity
            style={[
              styles.floatingBookmarkButton,
              isBookmarked && styles.floatingBookmarkButtonActive,
            ]}
            onPress={handleToggleBookmark}
            activeOpacity={0.8}
            accessible={true}
            accessibilityLabel={
              isBookmarked ? "Remove from favorites" : "Add to favorites"
            }
            accessibilityRole="button"
          >
            <Ionicons
              name={isBookmarked ? "bookmark" : "bookmark-outline"}
              size={24}
              color={isBookmarked ? Colors.white : Colors.neutral[900]}
            />
          </TouchableOpacity>

          <View style={styles.heroOverlay}>
            <View style={styles.heroRating}>
              <Ionicons name="star" size={16} color={Colors.sacred.turmeric} />
              <Text style={styles.heroRatingText}>{plant.rating}</Text>
              <Text style={styles.heroReviews}>({plant.reviews} reviews)</Text>
            </View>
          </View>
        </View>

        {/* Plant Info */}
        <View style={styles.content}>
          {/* Title Section with Enhanced Design */}
          <View style={styles.titleSection}>
            <View style={styles.titleContainer}>
              <Text style={styles.plantName}>{plant.name}</Text>
              <Text style={styles.plantHindi}>{plant.hindi}</Text>
              <Text style={styles.scientificName}>{plant.scientificName}</Text>
            </View>

            {/* Growing Status Badge */}
            {isGrowing && (
              <View style={styles.growingBadge}>
                <MaterialCommunityIcons
                  name="sprout"
                  size={16}
                  color={Colors.sacred.tulsi}
                />
                <Text style={styles.growingBadgeText}>Growing</Text>
              </View>
            )}
          </View>

          {/* Dosha Tags with Icons */}
          <View style={styles.doshaContainer}>
            {plant.doshas.map((dosha: string, index: number) => (
              <View
                key={dosha}
                style={[
                  styles.doshaBadge,
                  {
                    backgroundColor:
                      index === 0 ? Colors.vata[50] : Colors.kapha[50],
                    borderColor:
                      index === 0 ? Colors.vata[600] : Colors.kapha[600],
                  },
                ]}
              >
                <MaterialCommunityIcons
                  name="yoga"
                  size={16}
                  color={index === 0 ? Colors.vata[600] : Colors.kapha[600]}
                />
                <Text
                  style={[
                    styles.doshaText,
                    {
                      color: index === 0 ? Colors.vata[700] : Colors.kapha[700],
                    },
                  ]}
                >
                  Balances {dosha}
                </Text>
              </View>
            ))}
          </View>

          {/* Quick Stats Cards - Enhanced */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <View
                style={[
                  styles.statIconContainer,
                  { backgroundColor: Colors.sacred.tulsi + "20" },
                ]}
              >
                <Ionicons name="leaf" size={24} color={Colors.sacred.tulsi} />
              </View>
              <Text style={styles.statLabel}>English</Text>
              <Text style={styles.statValue} numberOfLines={1}>
                {plant.englishName}
              </Text>
            </View>
            <View style={styles.statCard}>
              <View
                style={[
                  styles.statIconContainer,
                  { backgroundColor: Colors.sacred.saffron + "20" },
                ]}
              >
                <Ionicons
                  name="flask"
                  size={24}
                  color={Colors.sacred.saffron}
                />
              </View>
              <Text style={styles.statLabel}>Family</Text>
              <Text style={styles.statValue} numberOfLines={1}>
                {plant.family}
              </Text>
            </View>
          </View>

          {/* Benefits Pills - New Section */}
          {plant.benefits && plant.benefits.length > 0 && (
            <View style={styles.benefitsSection}>
              <View style={styles.sectionHeaderRow}>
                <MaterialCommunityIcons
                  name="heart-pulse"
                  size={22}
                  color={Colors.sacred.saffron}
                />
                <Text style={styles.sectionTitle}>Health Benefits</Text>
              </View>
              <View style={styles.benefitsPillsContainer}>
                {plant.benefits.map((benefit: string, index: number) => (
                  <View key={index} style={styles.benefitPill}>
                    <Ionicons
                      name="checkmark-circle"
                      size={16}
                      color={Colors.sacred.tulsi}
                    />
                    <Text style={styles.benefitPillText}>{benefit}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Properties with Enhanced Cards */}
          <View style={styles.propertiesCard}>
            <View style={styles.sectionHeaderRow}>
              <MaterialCommunityIcons
                name="flask-outline"
                size={24}
                color={Colors.sacred.saffron}
              />
              <Text style={styles.propertiesTitle}>Ayurvedic Properties</Text>
            </View>
            <View style={styles.propertiesGrid}>
              <View style={styles.propertyItem}>
                <View style={styles.propertyIconContainer}>
                  <MaterialCommunityIcons
                    name="seed"
                    size={28}
                    color={Colors.sacred.saffron}
                  />
                </View>
                <Text style={styles.propertyLabel}>Taste</Text>
                <Text style={styles.propertyValue}>
                  {plant.properties.taste}
                </Text>
              </View>
              <View style={styles.propertyItem}>
                <View style={styles.propertyIconContainer}>
                  <MaterialCommunityIcons
                    name="fire"
                    size={28}
                    color={Colors.sacred.turmeric}
                  />
                </View>
                <Text style={styles.propertyLabel}>Energy</Text>
                <Text style={styles.propertyValue}>
                  {plant.properties.energy}
                </Text>
              </View>
              <View style={styles.propertyItem}>
                <View style={styles.propertyIconContainer}>
                  <MaterialCommunityIcons
                    name="yin-yang"
                    size={28}
                    color={Colors.sacred.lotus}
                  />
                </View>
                <Text style={styles.propertyLabel}>Effect</Text>
                <Text style={styles.propertyValue}>
                  {plant.properties.effect}
                </Text>
              </View>
              <View style={styles.propertyItem}>
                <View style={styles.propertyIconContainer}>
                  <MaterialCommunityIcons
                    name="weight"
                    size={28}
                    color={Colors.sacred.tulsi}
                  />
                </View>
                <Text style={styles.propertyLabel}>Potency</Text>
                <Text style={styles.propertyValue}>
                  {plant.properties.potency}
                </Text>
              </View>
            </View>
          </View>

          {/* Description with Enhanced Styling */}
          <View style={styles.descriptionCard}>
            <View style={styles.descriptionHeader}>
              <Ionicons
                name="information-circle"
                size={20}
                color={Colors.sacred.saffron}
              />
              <Text style={styles.descriptionTitle}>About This Herb</Text>
            </View>
            <Text style={styles.descriptionText}>
              {showFullDescription
                ? plant.description
                : `${plant.description.substring(0, 150)}...`}
            </Text>
            <TouchableOpacity
              style={styles.readMoreButton}
              onPress={() => setShowFullDescription(!showFullDescription)}
            >
              <Text style={styles.readMoreText}>
                {showFullDescription ? "Show less" : "Read more"}
              </Text>
              <Ionicons
                name={showFullDescription ? "chevron-up" : "chevron-down"}
                size={16}
                color={Colors.sacred.saffron}
              />
            </TouchableOpacity>
          </View>

          {/* Tabs */}
          <View style={styles.tabsContainer}>
            <TouchableOpacity
              style={[
                styles.tab,
                selectedTab === "overview" && styles.tabActive,
              ]}
              onPress={() => handleTabChange("overview")}
              activeOpacity={0.7}
              accessible={true}
              accessibilityLabel="Overview tab"
              accessibilityRole="button"
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === "overview" && styles.tabTextActive,
                ]}
              >
                Overview
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, selectedTab === "uses" && styles.tabActive]}
              onPress={() => handleTabChange("uses")}
              activeOpacity={0.7}
              accessible={true}
              accessibilityLabel="Uses tab"
              accessibilityRole="button"
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === "uses" && styles.tabTextActive,
                ]}
              >
                Uses
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tab,
                selectedTab === "preparation" && styles.tabActive,
              ]}
              onPress={() => handleTabChange("preparation")}
              activeOpacity={0.7}
              accessible={true}
              accessibilityLabel="Safety tab"
              accessibilityRole="button"
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === "preparation" && styles.tabTextActive,
                ]}
              >
                Safety
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tab,
                selectedTab === "cultivation" && styles.tabActive,
              ]}
              onPress={() => handleTabChange("cultivation")}
              activeOpacity={0.7}
              accessible={true}
              accessibilityLabel="Grow tab"
              accessibilityRole="button"
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === "cultivation" && styles.tabTextActive,
                ]}
              >
                Grow
              </Text>
            </TouchableOpacity>
          </View>

          {/* Tab Content */}
          <Animated.View style={{ opacity: tabFadeAnim }}>
            {selectedTab === "overview" && (
              <View style={styles.tabContent}>
                <Text style={styles.sectionTitle}>Health Benefits</Text>
                {plant.benefits.map((benefit: string, index: number) => (
                  <View key={index} style={styles.benefitItem}>
                    <View style={styles.bulletPoint}>
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color={Colors.sacred.tulsi}
                      />
                    </View>
                    <Text style={styles.benefitText}>{benefit}</Text>
                  </View>
                ))}
              </View>
            )}

            {selectedTab === "uses" && (
              <View style={styles.tabContent}>
                <Text style={styles.sectionTitle}>Medical Uses</Text>
                {plant.uses.map((use: string, index: number) => (
                  <View key={index} style={styles.benefitItem}>
                    <View style={styles.bulletPoint}>
                      <Ionicons
                        name="medical"
                        size={20}
                        color={Colors.sacred.saffron}
                      />
                    </View>
                    <Text style={styles.benefitText}>{use}</Text>
                  </View>
                ))}

                <View style={styles.dosageCard}>
                  <Text style={styles.dosageTitle}>📊 Recommended Dosage</Text>
                  <Text style={styles.dosageText}>{plant.dosage}</Text>
                </View>
              </View>
            )}

            {selectedTab === "preparation" && (
              <View style={styles.tabContent}>
                <View style={styles.cautionBox}>
                  <Ionicons
                    name="warning"
                    size={24}
                    color={Colors.sacred.turmeric}
                  />
                  <Text style={styles.cautionTitle}>Important Precautions</Text>
                </View>
                <View style={styles.precautionItem}>
                  <Ionicons
                    name="alert-circle-outline"
                    size={18}
                    color={Colors.neutral[600]}
                  />
                  <Text style={styles.precautionText}>{plant.precautions}</Text>
                </View>

                <View style={styles.consultCard}>
                  <Ionicons
                    name="medical"
                    size={32}
                    color={Colors.sacred.saffron}
                  />
                  <Text style={styles.consultTitle}>
                    Consult an Ayurvedic Practitioner
                  </Text>
                  <Text style={styles.consultText}>
                    For personalized dosage and treatment plans, it's
                    recommended to consult with a qualified Ayurvedic doctor.
                  </Text>
                </View>
              </View>
            )}

            {selectedTab === "cultivation" && (
              <View style={styles.tabContent}>
                <Text style={styles.sectionTitle}>Growing {plant.name}</Text>

                <View style={styles.tipsCard}>
                  <Text style={styles.tipsTitle}>🌱 Growing Tips</Text>
                  <View style={styles.tipItem}>
                    <Ionicons
                      name="information-circle"
                      size={18}
                      color={Colors.sacred.tulsi}
                    />
                    <Text style={styles.tipText}>{plant.growingTips}</Text>
                  </View>
                </View>

                <View style={styles.tipsCard}>
                  <Text style={styles.tipsTitle}>🕐 Harvest Time</Text>
                  <View style={styles.tipItem}>
                    <Ionicons
                      name="time"
                      size={18}
                      color={Colors.sacred.saffron}
                    />
                    <Text style={styles.tipText}>{plant.harvestTime}</Text>
                  </View>
                </View>

                <View style={styles.tipsCard}>
                  <Text style={styles.tipsTitle}>� Difficulty Level</Text>
                  <View style={styles.tipItem}>
                    <Ionicons
                      name="stats-chart"
                      size={18}
                      color={Colors.sacred.lotus}
                    />
                    <Text style={styles.tipText}>{plant.difficulty}</Text>
                  </View>
                </View>

                <View style={styles.tipsCard}>
                  <Text style={styles.tipsTitle}>🌤️ Best Season</Text>
                  <View style={styles.tipItem}>
                    <Ionicons
                      name="sunny"
                      size={18}
                      color={Colors.sacred.turmeric}
                    />
                    <Text style={styles.tipText}>
                      {plant.season.join(", ")}
                    </Text>
                  </View>
                </View>
              </View>
            )}
          </Animated.View>

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            <Button
              title={isGrowing ? "Growing" : "Add to My Herbs"}
              variant={isGrowing ? "secondary" : "primary"}
              onPress={handleToggleGrowing}
              style={styles.actionButton}
            />
            <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
              <Ionicons
                name="share-social"
                size={24}
                color={Colors.sacred.saffron}
              />
            </TouchableOpacity>
          </View>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.lotus,
  },
  animatedHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    backgroundColor: Colors.white,
    zIndex: 100,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  animatedHeaderTitle: {
    fontSize: FontSize.lg,
    fontWeight: "700",
    color: Colors.neutral[900],
    flex: 1,
    textAlign: "center",
    marginHorizontal: Spacing.md,
  },
  headerBackButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerBookmarkButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerBookmarkButtonActive: {
    backgroundColor: Colors.sacred.saffron,
  },
  floatingBackButton: {
    position: "absolute",
    top: Spacing.lg,
    left: Spacing.lg,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.95)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 0.5,
    borderColor: "rgba(0,0,0,0.1)",
  },
  floatingBookmarkButton: {
    position: "absolute",
    top: Spacing.lg,
    right: Spacing.lg,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.95)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 0.5,
    borderColor: "rgba(0,0,0,0.1)",
  },
  floatingBookmarkButtonActive: {
    backgroundColor: Colors.sacred.saffron,
    borderColor: Colors.sacred.saffron,
  },
  heroContainer: {
    position: "relative",
    height: 320,
    overflow: "hidden",
  },
  heroImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  heroImagePlaceholder: {
    backgroundColor: Colors.neutral[100],
    alignItems: "center",
    justifyContent: "center",
  },
  heroGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 150,
    backgroundColor: "transparent",
    ...Platform.select({
      ios: {
        background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.6))",
      },
      android: {
        backgroundColor: "rgba(0,0,0,0.4)",
      },
      default: {
        backgroundColor: "rgba(0,0,0,0.4)",
      },
    }),
  },
  heroOverlay: {
    position: "absolute",
    bottom: Spacing.md,
    right: Spacing.md,
  },
  heroRating: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.pill,
    gap: 4,
  },
  heroRatingText: {
    fontSize: 14,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  heroReviews: {
    fontSize: 12,
    color: Colors.neutral[600],
  },
  content: {
    padding: Spacing.lg,
  },
  titleSection: {
    marginBottom: Spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  titleContainer: {
    flex: 1,
  },
  growingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.sacred.tulsi + "20",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.pill,
    gap: 4,
    borderWidth: 1,
    borderColor: Colors.sacred.tulsi,
  },
  growingBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.sacred.tulsi,
  },
  plantName: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: 4,
  },
  plantHindi: {
    fontSize: 20,
    color: Colors.neutral[600],
    marginBottom: 4,
  },
  scientificName: {
    fontSize: 16,
    fontStyle: "italic",
    color: Colors.neutral[500],
  },
  doshaContainer: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
    flexWrap: "wrap",
  },
  doshaBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.pill,
    gap: Spacing.xs,
    borderWidth: 1.5,
  },
  doshaText: {
    fontSize: 13,
    fontWeight: "600",
  },
  statsRow: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background.lotus,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.neutral[600],
    marginBottom: 2,
  },
  statValue: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[900],
    textAlign: "center",
  },
  benefitsSection: {
    marginBottom: Spacing.lg,
  },
  benefitsPillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  benefitPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.sacred.tulsi + "15",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.pill,
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.sacred.tulsi + "30",
  },
  benefitPillText: {
    fontSize: 13,
    fontWeight: "500",
    color: Colors.sacred.tulsi,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  propertyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.background.lotus,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xs,
  },
  descriptionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  readMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: Spacing.xs,
  },
  propertiesCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  propertiesTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.md,
  },
  propertiesGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  propertyItem: {
    alignItems: "center",
    gap: Spacing.xs,
  },
  propertyLabel: {
    fontSize: 12,
    color: Colors.neutral[600],
    marginTop: 4,
  },
  propertyValue: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.neutral[800],
    textAlign: "center",
  },
  infoCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  infoItem: {
    alignItems: "center",
    gap: Spacing.xs,
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.neutral[600],
    marginTop: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[800],
    textAlign: "center",
  },
  descriptionCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  descriptionText: {
    fontSize: 15,
    color: Colors.neutral[700],
    lineHeight: 22,
    marginBottom: Spacing.sm,
  },
  readMoreText: {
    fontSize: 14,
    color: Colors.sacred.saffron,
    fontWeight: "600",
  },
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: 4,
    marginBottom: Spacing.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: "center",
    borderRadius: BorderRadius.sm,
  },
  tabActive: {
    backgroundColor: Colors.sacred.saffron,
  },
  tabText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.neutral[600],
  },
  tabTextActive: {
    color: Colors.white,
  },
  tabContent: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.md,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  bulletPoint: {
    marginTop: 2,
  },
  benefitText: {
    flex: 1,
    fontSize: 15,
    color: Colors.neutral[700],
    lineHeight: 22,
  },
  useCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: Colors.sacred.saffron,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  useHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  useTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  useDetails: {
    gap: Spacing.xs,
  },
  useDetailRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.xs,
  },
  useMethod: {
    flex: 1,
    fontSize: 14,
    color: Colors.neutral[700],
    lineHeight: 20,
  },
  useTiming: {
    flex: 1,
    fontSize: 13,
    color: Colors.neutral[600],
    lineHeight: 20,
  },
  useBenefits: {
    flex: 1,
    fontSize: 13,
    color: Colors.sacred.tulsi,
    fontWeight: "600",
    lineHeight: 20,
  },
  dosageCard: {
    backgroundColor: Colors.sacred.saffron + "10",
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.sacred.saffron + "30",
  },
  dosageTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.sm,
  },
  dosageText: {
    fontSize: 14,
    color: Colors.neutral[700],
    lineHeight: 22,
  },
  dosageList: {
    gap: Spacing.xs,
  },
  dosageItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: Spacing.xs,
  },
  dosageLabel: {
    fontSize: 14,
    color: Colors.neutral[700],
  },
  dosageValue: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[900],
  },
  compositionCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginTop: Spacing.md,
  },
  compositionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.sm,
  },
  compositionList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.xs,
  },
  compositionItem: {
    backgroundColor: Colors.sacred.lotus + "20",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  compositionText: {
    fontSize: 12,
    color: Colors.neutral[700],
  },
  consultCard: {
    backgroundColor: Colors.sacred.saffron + "10",
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginTop: Spacing.md,
    alignItems: "center",
  },
  consultTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginTop: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  consultText: {
    fontSize: 14,
    color: Colors.neutral[700],
    textAlign: "center",
    lineHeight: 20,
  },
  cultivationCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  cultivationItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  cultivationIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.background.lotus,
    alignItems: "center",
    justifyContent: "center",
  },
  cultivationInfo: {
    flex: 1,
  },
  cultivationLabel: {
    fontSize: 12,
    color: Colors.neutral[600],
    marginBottom: 2,
  },
  cultivationValue: {
    fontSize: 14,
    color: Colors.neutral[900],
    fontWeight: "600",
  },
  tipsCard: {
    backgroundColor: Colors.sacred.tulsi + "10",
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginTop: Spacing.md,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.sm,
  },
  tipItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: Colors.neutral[700],
    lineHeight: 20,
  },
  useText: {
    fontSize: 15,
    color: Colors.neutral[700],
    lineHeight: 22,
  },
  cautionBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.sacred.turmeric + "20",
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  cautionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  precautionItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  precautionText: {
    flex: 1,
    fontSize: 14,
    color: Colors.neutral[700],
    lineHeight: 20,
  },
  actionsContainer: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  actionButton: {
    flex: 1,
  },
  shareButton: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: Colors.sacred.saffron,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
