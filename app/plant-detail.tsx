import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Colors, Spacing, FontSize, BorderRadius } from "@/constants/Colors";
import { Button } from "@/components/common/Button";

const { width } = Dimensions.get("window");

export default function PlantDetailModal() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [selectedTab, setSelectedTab] = useState<
    "overview" | "uses" | "preparation" | "cultivation"
  >("overview");
  const [showFullDescription, setShowFullDescription] = useState(false);
  const scrollY = new Animated.Value(0);

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  // Parse parameters with fallback to Tulsi data
  const plantData = {
    name: (params.name as string) || "Tulsi",
    hindi: (params.hindi as string) || "तुलसी",
    scientificName: (params.scientificName as string) || "Ocimum sanctum",
    image:
      (params.image as string) || "https://picsum.photos/seed/tulsi/800/400",
    rating: params.rating ? parseFloat(params.rating as string) : 4.8,
    doshas: params.doshas
      ? JSON.parse(params.doshas as string)
      : ["Vata", "Kapha"],
    benefits: params.benefits
      ? JSON.parse(params.benefits as string)
      : ["Immunity", "Respiratory", "Stress Relief"],
    category: (params.category as string) || "Herbs",
    difficulty: (params.difficulty as string) || "Easy",
    season: params.season
      ? JSON.parse(params.season as string)
      : ["Summer", "Monsoon"],
    description:
      (params.description as string) ||
      "Holy Basil, known as the 'Queen of Herbs', is one of the most sacred plants in India.",
    uses: params.uses
      ? JSON.parse(params.uses as string)
      : [
          "Common cold and cough",
          "Fever reduction",
          "Stress and anxiety relief",
        ],
    dosage:
      (params.dosage as string) ||
      "5-10 fresh leaves daily or 300-600mg extract twice daily",
    precautions:
      (params.precautions as string) ||
      "Avoid during pregnancy. May lower blood sugar levels.",
    growingTips:
      (params.growingTips as string) ||
      "Grows well in warm climate with well-drained soil.",
    harvestTime: (params.harvestTime as string) || "90-120 days after planting",
  };

  const plant = {
    name: plantData.name,
    hindi: plantData.hindi,
    englishName: plantData.name,
    scientificName: plantData.scientificName,
    family: "Lamiaceae",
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
    benefits: plantData.benefits.map((benefit: string) => benefit),
    uses: [
      {
        title: `${plantData.name} Tea`,
        method: plantData.dosage.split("or")[0] || "Follow recommended dosage",
        timing: "As recommended",
        benefits: plantData.benefits[0] || "Overall wellness",
      },
      {
        title: "Powder Form",
        method: plantData.dosage.split("or")[1] || plantData.dosage,
        timing: "Twice daily after meals",
        benefits: "Overall wellness, as needed",
      },
      {
        title: "Traditional Use",
        method: "Follow traditional Ayurvedic guidelines",
        timing: "Early morning",
        benefits: "Purification, immunity",
      },
      {
        title: "Essential Oil",
        method: "Add 2-3 drops to diffuser or carrier oil",
        timing: "As needed",
        benefits: "Aromatherapy, stress relief",
      },
    ],
    precautions: plantData.precautions
      .split(".")
      .filter((p: string) => p.trim()),
    dosage: {
      leaf: plantData.dosage.split("or")[0] || plantData.dosage,
      powder: plantData.dosage,
      extract: plantData.dosage,
      tea: "As recommended",
    },
    composition: [
      "Active compounds vary by plant",
      "Consult detailed resources",
    ],
    cultivation: {
      climate: plantData.season.join(", "),
      soil: plantData.growingTips,
      sunlight: `${plantData.difficulty} to grow`,
      water: "As needed for species",
      harvest: plantData.harvestTime,
    },
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Animated Header */}
      <Animated.View
        style={[
          styles.header,
          {
            backgroundColor: headerOpacity.interpolate({
              inputRange: [0, 1],
              outputRange: ["transparent", Colors.white],
            }),
          },
        ]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.neutral[900]} />
        </TouchableOpacity>
        <Animated.Text style={[styles.headerTitle, { opacity: headerOpacity }]}>
          {plant.name}
        </Animated.Text>
        <TouchableOpacity
          style={[
            styles.bookmarkButton,
            isBookmarked && styles.bookmarkButtonActive,
          ]}
          onPress={() => setIsBookmarked(!isBookmarked)}
        >
          <Ionicons
            name={isBookmarked ? "bookmark" : "bookmark-outline"}
            size={24}
            color={isBookmarked ? Colors.white : Colors.sacred.saffron}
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
          <Image source={{ uri: plant.image }} style={styles.heroImage} />
          <View style={styles.heroGradient} />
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

          {/* Quick Stats Cards */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <View style={styles.statIconContainer}>
                <Ionicons name="leaf" size={20} color={Colors.sacred.tulsi} />
              </View>
              <Text style={styles.statLabel}>English</Text>
              <Text style={styles.statValue}>{plant.englishName}</Text>
            </View>
            <View style={styles.statCard}>
              <View style={styles.statIconContainer}>
                <Ionicons
                  name="flask"
                  size={20}
                  color={Colors.sacred.saffron}
                />
              </View>
              <Text style={styles.statLabel}>Family</Text>
              <Text style={styles.statValue}>{plant.family}</Text>
            </View>
          </View>

          {/* Properties with Enhanced Cards */}
          <View style={styles.propertiesCard}>
            <View style={styles.sectionHeaderRow}>
              <Ionicons name="leaf" size={24} color={Colors.sacred.saffron} />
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
              onPress={() => setSelectedTab("overview")}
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
              onPress={() => setSelectedTab("uses")}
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
              onPress={() => setSelectedTab("preparation")}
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
              onPress={() => setSelectedTab("cultivation")}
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
              <Text style={styles.sectionTitle}>How to Use Tulsi</Text>
              <View style={styles.dosageCard}>
                <Text style={styles.dosageTitle}>📊 Recommended Dosage</Text>
                <View style={styles.dosageList}>
                  <View style={styles.dosageItem}>
                    <Text style={styles.dosageLabel}>Fresh Leaves:</Text>
                    <Text style={styles.dosageValue}>{plant.dosage.leaf}</Text>
                  </View>
                  <View style={styles.dosageItem}>
                    <Text style={styles.dosageLabel}>Powder:</Text>
                    <Text style={styles.dosageValue}>
                      {plant.dosage.powder}
                    </Text>
                  </View>
                  <View style={styles.dosageItem}>
                    <Text style={styles.dosageLabel}>Extract:</Text>
                    <Text style={styles.dosageValue}>
                      {plant.dosage.extract}
                    </Text>
                  </View>
                  <View style={styles.dosageItem}>
                    <Text style={styles.dosageLabel}>Tea:</Text>
                    <Text style={styles.dosageValue}>{plant.dosage.tea}</Text>
                  </View>
                </View>
              </View>

              {plant.uses.map((use, index) => (
                <View key={index} style={styles.useCard}>
                  <View style={styles.useHeader}>
                    <Ionicons
                      name="medical"
                      size={20}
                      color={Colors.sacred.saffron}
                    />
                    <Text style={styles.useTitle}>{use.title}</Text>
                  </View>
                  <View style={styles.useDetails}>
                    <View style={styles.useDetailRow}>
                      <Ionicons
                        name="list-outline"
                        size={16}
                        color={Colors.neutral[600]}
                      />
                      <Text style={styles.useMethod}>{use.method}</Text>
                    </View>
                    <View style={styles.useDetailRow}>
                      <Ionicons
                        name="time-outline"
                        size={16}
                        color={Colors.neutral[600]}
                      />
                      <Text style={styles.useTiming}>{use.timing}</Text>
                    </View>
                    <View style={styles.useDetailRow}>
                      <Ionicons
                        name="checkmark-circle"
                        size={16}
                        color={Colors.sacred.tulsi}
                      />
                      <Text style={styles.useBenefits}>{use.benefits}</Text>
                    </View>
                  </View>
                </View>
              ))}

              {/* Chemical Composition */}
              <View style={styles.compositionCard}>
                <Text style={styles.compositionTitle}>🧪 Active Compounds</Text>
                <View style={styles.compositionList}>
                  {plant.composition.map((compound, index) => (
                    <View key={index} style={styles.compositionItem}>
                      <Text style={styles.compositionText}>{compound}</Text>
                    </View>
                  ))}
                </View>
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
              {plant.precautions.map((precaution, index) => (
                <View key={index} style={styles.precautionItem}>
                  <Ionicons
                    name="alert-circle-outline"
                    size={18}
                    color={Colors.neutral[600]}
                  />
                  <Text style={styles.precautionText}>{precaution}</Text>
                </View>
              ))}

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
                  For personalized dosage and treatment plans, it's recommended
                  to consult with a qualified Ayurvedic doctor.
                </Text>
              </View>
            </View>
          )}

          {selectedTab === "cultivation" && (
            <View style={styles.tabContent}>
              <Text style={styles.sectionTitle}>Growing Tulsi at Home</Text>

              <View style={styles.cultivationCard}>
                <View style={styles.cultivationItem}>
                  <View style={styles.cultivationIcon}>
                    <Ionicons
                      name="sunny"
                      size={24}
                      color={Colors.sacred.turmeric}
                    />
                  </View>
                  <View style={styles.cultivationInfo}>
                    <Text style={styles.cultivationLabel}>Climate</Text>
                    <Text style={styles.cultivationValue}>
                      {plant.cultivation.climate}
                    </Text>
                  </View>
                </View>

                <View style={styles.cultivationItem}>
                  <View style={styles.cultivationIcon}>
                    <Ionicons
                      name="earth"
                      size={24}
                      color={Colors.sacred.saffron}
                    />
                  </View>
                  <View style={styles.cultivationInfo}>
                    <Text style={styles.cultivationLabel}>Soil</Text>
                    <Text style={styles.cultivationValue}>
                      {plant.cultivation.soil}
                    </Text>
                  </View>
                </View>

                <View style={styles.cultivationItem}>
                  <View style={styles.cultivationIcon}>
                    <Ionicons
                      name="sunny-outline"
                      size={24}
                      color={Colors.sacred.turmeric}
                    />
                  </View>
                  <View style={styles.cultivationInfo}>
                    <Text style={styles.cultivationLabel}>Sunlight</Text>
                    <Text style={styles.cultivationValue}>
                      {plant.cultivation.sunlight}
                    </Text>
                  </View>
                </View>

                <View style={styles.cultivationItem}>
                  <View style={styles.cultivationIcon}>
                    <Ionicons
                      name="water"
                      size={24}
                      color={Colors.sacred.lotus}
                    />
                  </View>
                  <View style={styles.cultivationInfo}>
                    <Text style={styles.cultivationLabel}>Watering</Text>
                    <Text style={styles.cultivationValue}>
                      {plant.cultivation.water}
                    </Text>
                  </View>
                </View>

                <View style={styles.cultivationItem}>
                  <View style={styles.cultivationIcon}>
                    <Ionicons
                      name="leaf"
                      size={24}
                      color={Colors.sacred.tulsi}
                    />
                  </View>
                  <View style={styles.cultivationInfo}>
                    <Text style={styles.cultivationLabel}>Harvest</Text>
                    <Text style={styles.cultivationValue}>
                      {plant.cultivation.harvest}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.tipsCard}>
                <Text style={styles.tipsTitle}>💡 Growing Tips</Text>
                <View style={styles.tipItem}>
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    color={Colors.sacred.tulsi}
                  />
                  <Text style={styles.tipText}>
                    Plant in spring after the last frost
                  </Text>
                </View>
                <View style={styles.tipItem}>
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    color={Colors.sacred.tulsi}
                  />
                  <Text style={styles.tipText}>
                    Pinch off flowers to promote leaf growth
                  </Text>
                </View>
                <View style={styles.tipItem}>
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    color={Colors.sacred.tulsi}
                  />
                  <Text style={styles.tipText}>
                    Harvest in the morning for best flavor
                  </Text>
                </View>
                <View style={styles.tipItem}>
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    color={Colors.sacred.tulsi}
                  />
                  <Text style={styles.tipText}>
                    Protect from frost in winter months
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            <Button
              title="Add to My Herbs"
              variant="primary"
              onPress={() => console.log("Add to herbs")}
              style={styles.actionButton}
            />
            <TouchableOpacity style={styles.shareButton}>
              <Ionicons
                name="share-social"
                size={24}
                color={Colors.sacred.saffron}
              />
            </TouchableOpacity>
          </View>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.lotus,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  bookmarkButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  bookmarkButtonActive: {
    backgroundColor: Colors.sacred.saffron,
  },
  heroContainer: {
    position: "relative",
    height: 300,
  },
  heroImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  heroGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: "rgba(0,0,0,0.3)",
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
  },
  titleContainer: {
    flex: 1,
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
  },
});
