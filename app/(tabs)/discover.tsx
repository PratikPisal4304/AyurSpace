import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  FlatList,
  Animated,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize, BorderRadius } from "@/constants/Colors";
import { Card } from "@/components/common/Card";
import { useRouter } from "expo-router";
import plantsData from "../../src/data/plants.json";
import { Plant } from "../../src/types";

const { width } = Dimensions.get("window");

const categories = [
  { id: "1", name: "All", icon: "apps" as const },
  { id: "2", name: "Herbs", icon: "leaf" as const },
  { id: "3", name: "Roots", icon: "git-branch" as const },
  { id: "4", name: "Flowers", icon: "flower" as const },
  { id: "5", name: "Seeds", icon: "nutrition" as const },
  { id: "6", name: "Bark", icon: "git-network" as const },
];

const plants: Plant[] = plantsData as Plant[];

export default function DiscoverScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("1");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "rating">("name");
  const [bookmarkedPlants, setBookmarkedPlants] = useState<string[]>([]);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Filter states
  const [selectedDoshas, setSelectedDoshas] = useState<string[]>([]);
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string[]>([]);

  const allBenefits = [
    "Immunity",
    "Stress",
    "Digestion",
    "Sleep",
    "Energy",
    "Memory",
    "Focus",
    "Respiratory",
    "Skin",
    "Hair",
  ];

  const difficulties = ["Easy", "Medium", "Hard"];

  const toggleBookmark = (plantId: string) => {
    setBookmarkedPlants((prev) =>
      prev.includes(plantId)
        ? prev.filter((id) => id !== plantId)
        : [...prev, plantId]
    );
  };

  const toggleDosha = (dosha: string) => {
    setSelectedDoshas((prev) =>
      prev.includes(dosha) ? prev.filter((d) => d !== dosha) : [...prev, dosha]
    );
  };

  const toggleBenefit = (benefit: string) => {
    setSelectedBenefits((prev) =>
      prev.includes(benefit)
        ? prev.filter((b) => b !== benefit)
        : [...prev, benefit]
    );
  };

  const toggleDifficulty = (difficulty: string) => {
    setSelectedDifficulty((prev) =>
      prev.includes(difficulty)
        ? prev.filter((d) => d !== difficulty)
        : [...prev, difficulty]
    );
  };

  const clearFilters = () => {
    setSelectedDoshas([]);
    setSelectedBenefits([]);
    setMinRating(0);
    setSelectedDifficulty([]);
  };

  const handlePlantPress = (plant: (typeof plants)[0]) => {
    router.push({
      pathname: "/plant-detail",
      params: {
        plantId: plant.id,
        name: plant.name,
        hindi: plant.hindi,
        scientificName: plant.scientificName,
        image: plant.image,
        rating: plant.rating.toString(),
        doshas: JSON.stringify(plant.doshas),
        benefits: JSON.stringify(plant.benefits),
        category: plant.category,
        difficulty: plant.difficulty,
        season: JSON.stringify(plant.season),
        description: plant.description,
        uses: JSON.stringify(plant.uses),
        dosage: plant.dosage,
        precautions: plant.precautions,
        growingTips: plant.growingTips,
        harvestTime: plant.harvestTime,
      },
    });
  };

  // Advanced filtering and searching
  const filteredAndSortedPlants = useMemo(() => {
    let filtered = plants.filter((plant) => {
      // Search query filter
      const matchesSearch =
        searchQuery === "" ||
        plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plant.hindi.includes(searchQuery) ||
        plant.scientificName
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        plant.benefits.some((b) =>
          b.toLowerCase().includes(searchQuery.toLowerCase())
        );

      // Category filter
      const matchesCategory =
        selectedCategory === "1" ||
        plant.category ===
          categories.find((c) => c.id === selectedCategory)?.name;

      // Dosha filter
      const matchesDosha =
        selectedDoshas.length === 0 ||
        selectedDoshas.some((dosha) => plant.doshas.includes(dosha));

      // Benefits filter
      const matchesBenefits =
        selectedBenefits.length === 0 ||
        selectedBenefits.some((benefit) => plant.benefits.includes(benefit));

      // Rating filter
      const matchesRating = plant.rating >= minRating;

      // Difficulty filter
      const matchesDifficulty =
        selectedDifficulty.length === 0 ||
        selectedDifficulty.includes(plant.difficulty);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesDosha &&
        matchesBenefits &&
        matchesRating &&
        matchesDifficulty
      );
    });

    // Sorting
    return filtered.sort((a, b) => {
      if (sortBy === "rating") {
        return b.rating - a.rating;
      }
      return a.name.localeCompare(b.name);
    });
  }, [
    searchQuery,
    selectedCategory,
    selectedDoshas,
    selectedBenefits,
    minRating,
    selectedDifficulty,
    sortBy,
  ]);

  const activeFiltersCount =
    selectedDoshas.length +
    selectedBenefits.length +
    selectedDifficulty.length +
    (minRating > 0 ? 1 : 0);

  const sortedPlants = [...plants].sort((a, b) => {
    if (sortBy === "rating") {
      return b.rating - a.rating;
    }
    return a.name.localeCompare(b.name);
  });

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.headerIconCircle}>
            <MaterialCommunityIcons
              name="flower-tulip"
              size={28}
              color={Colors.sacred.saffron}
            />
          </View>
          <View>
            <Text style={styles.headerTitle}>Discover</Text>
            <Text style={styles.headerSubtitle}>खोजें • Explore</Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setSortBy(sortBy === "name" ? "rating" : "name")}
          >
            <Ionicons
              name={sortBy === "name" ? "text" : "star"}
              size={22}
              color={Colors.sacred.saffron}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
          >
            <Ionicons
              name={viewMode === "grid" ? "list" : "grid"}
              size={22}
              color={Colors.sacred.saffron}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.iconButton,
              activeFiltersCount > 0 && styles.iconButtonActive,
            ]}
            onPress={() => setFilterModalVisible(true)}
          >
            <Ionicons
              name="options-outline"
              size={22}
              color={
                activeFiltersCount > 0 ? Colors.white : Colors.sacred.saffron
              }
            />
            {activeFiltersCount > 0 && (
              <View style={styles.filterBadge}>
                <Text style={styles.filterBadgeText}>{activeFiltersCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color={Colors.neutral[500]} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search plants, herbs..."
              placeholderTextColor={Colors.neutral[400]}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <Ionicons
                  name="close-circle"
                  size={20}
                  color={Colors.neutral[400]}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryChip,
                selectedCategory === category.id && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Ionicons
                name={category.icon}
                size={18}
                color={
                  selectedCategory === category.id
                    ? Colors.white
                    : Colors.neutral[600]
                }
              />
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.categoryTextActive,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Plants</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredContainer}
          >
            {plants.slice(0, 3).map((plant) => (
              <TouchableOpacity
                key={plant.id}
                onPress={() => handlePlantPress(plant)}
                activeOpacity={0.85}
              >
                <Card style={styles.featuredCard}>
                  <View>
                    <Image
                      source={{ uri: plant.image }}
                      style={styles.featuredImage}
                    />
                    <View style={styles.featuredImageGradient} />
                  </View>
                  <View style={styles.featuredOverlay}>
                    <View style={styles.ratingBadge}>
                      <Ionicons
                        name="star"
                        size={16}
                        color={Colors.sacred.turmeric}
                      />
                      <Text style={styles.ratingText}>{plant.rating}</Text>
                    </View>
                  </View>
                  <View style={styles.featuredInfo}>
                    <Text style={styles.featuredName}>{plant.name}</Text>
                    <Text style={styles.featuredHindi}>{plant.hindi}</Text>
                    <Text style={styles.featuredScientific}>
                      {plant.scientificName}
                    </Text>
                    <View style={styles.doshaContainer}>
                      {plant.doshas.slice(0, 2).map((dosha) => (
                        <View key={dosha} style={styles.doshaBadge}>
                          <Text style={styles.doshaText}>{dosha}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </Card>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* All Plants Grid */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              All Plants ({filteredAndSortedPlants.length})
            </Text>
            {activeFiltersCount > 0 && (
              <TouchableOpacity onPress={clearFilters}>
                <Text style={styles.clearFilters}>Clear Filters</Text>
              </TouchableOpacity>
            )}
          </View>

          {filteredAndSortedPlants.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons
                name="leaf-outline"
                size={80}
                color={Colors.sacred.saffron + "40"}
              />
              <Text style={styles.emptyStateText}>No plants found</Text>
              <Text style={styles.emptyStateSubtext}>
                Try adjusting your filters or search query{"\n"}to discover more
                Ayurvedic plants
              </Text>
            </View>
          ) : viewMode === "grid" ? (
            <View style={styles.grid}>
              {filteredAndSortedPlants.map((plant) => (
                <TouchableOpacity
                  key={plant.id}
                  style={styles.gridItem}
                  onPress={() => handlePlantPress(plant)}
                  activeOpacity={0.8}
                >
                  <Card style={styles.plantCard}>
                    <View>
                      <Image
                        source={{ uri: plant.image }}
                        style={styles.plantImage}
                      />
                      <View style={styles.plantImageOverlay} />
                      <TouchableOpacity
                        style={styles.bookmarkIconOverlay}
                        onPress={() => toggleBookmark(plant.id)}
                      >
                        <Ionicons
                          name={
                            bookmarkedPlants.includes(plant.id)
                              ? "bookmark"
                              : "bookmark-outline"
                          }
                          size={22}
                          color={Colors.sacred.saffron}
                        />
                      </TouchableOpacity>
                    </View>
                    <View style={styles.plantInfo}>
                      <Text style={styles.plantName}>{plant.name}</Text>
                      <Text style={styles.plantHindi}>{plant.hindi}</Text>
                      <View style={styles.benefitsContainer}>
                        {plant.benefits.slice(0, 2).map((benefit) => (
                          <View key={benefit} style={styles.benefitTag}>
                            <Text style={styles.benefitText}>{benefit}</Text>
                          </View>
                        ))}
                      </View>
                      <View style={styles.plantFooter}>
                        <View style={styles.rating}>
                          <Ionicons
                            name="star"
                            size={14}
                            color={Colors.sacred.turmeric}
                          />
                          <Text style={styles.plantRating}>{plant.rating}</Text>
                        </View>
                        <View style={styles.difficultyBadge}>
                          <Text style={styles.difficultyText}>
                            {plant.difficulty}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </Card>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.listContainer}>
              {filteredAndSortedPlants.map((plant) => (
                <TouchableOpacity
                  key={plant.id}
                  onPress={() => handlePlantPress(plant)}
                >
                  <Card style={styles.listItem}>
                    <Image
                      source={{ uri: plant.image }}
                      style={styles.listImage}
                    />
                    <View style={styles.listInfo}>
                      <View style={styles.listHeader}>
                        <View style={styles.listTitles}>
                          <Text style={styles.listName}>{plant.name}</Text>
                          <Text style={styles.listHindi}>{plant.hindi}</Text>
                        </View>
                        <TouchableOpacity
                          onPress={() => toggleBookmark(plant.id)}
                        >
                          <Ionicons
                            name={
                              bookmarkedPlants.includes(plant.id)
                                ? "bookmark"
                                : "bookmark-outline"
                            }
                            size={24}
                            color={Colors.sacred.saffron}
                          />
                        </TouchableOpacity>
                      </View>
                      <Text style={styles.listScientific}>
                        {plant.scientificName}
                      </Text>
                      <View style={styles.listMeta}>
                        <View style={styles.listRating}>
                          <Ionicons
                            name="star"
                            size={16}
                            color={Colors.sacred.turmeric}
                          />
                          <Text style={styles.listRatingText}>
                            {plant.rating}
                          </Text>
                        </View>
                        <View style={styles.listDoshas}>
                          {plant.doshas.map((dosha) => (
                            <Text key={dosha} style={styles.listDoshaText}>
                              {dosha}
                            </Text>
                          ))}
                        </View>
                        <View style={styles.listDifficultyBadge}>
                          <Text style={styles.listDifficultyText}>
                            {plant.difficulty}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </Card>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Filter Modal */}
      <Modal
        visible={filterModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter Plants</Text>
              <TouchableOpacity onPress={() => setFilterModalVisible(false)}>
                <Ionicons name="close" size={24} color={Colors.neutral[900]} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              {/* Dosha Filter */}
              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Dosha Balance</Text>
                <View style={styles.filterOptions}>
                  {["Vata", "Pitta", "Kapha"].map((dosha) => (
                    <TouchableOpacity
                      key={dosha}
                      style={[
                        styles.filterChip,
                        selectedDoshas.includes(dosha) &&
                          styles.filterChipActive,
                      ]}
                      onPress={() => toggleDosha(dosha)}
                    >
                      <Text
                        style={[
                          styles.filterChipText,
                          selectedDoshas.includes(dosha) &&
                            styles.filterChipTextActive,
                        ]}
                      >
                        {dosha}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Benefits Filter */}
              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Health Benefits</Text>
                <View style={styles.filterOptions}>
                  {allBenefits.map((benefit) => (
                    <TouchableOpacity
                      key={benefit}
                      style={[
                        styles.filterChip,
                        selectedBenefits.includes(benefit) &&
                          styles.filterChipActive,
                      ]}
                      onPress={() => toggleBenefit(benefit)}
                    >
                      <Text
                        style={[
                          styles.filterChipText,
                          selectedBenefits.includes(benefit) &&
                            styles.filterChipTextActive,
                        ]}
                      >
                        {benefit}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Difficulty Filter */}
              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Growing Difficulty</Text>
                <View style={styles.filterOptions}>
                  {difficulties.map((difficulty) => (
                    <TouchableOpacity
                      key={difficulty}
                      style={[
                        styles.filterChip,
                        selectedDifficulty.includes(difficulty) &&
                          styles.filterChipActive,
                      ]}
                      onPress={() => toggleDifficulty(difficulty)}
                    >
                      <Text
                        style={[
                          styles.filterChipText,
                          selectedDifficulty.includes(difficulty) &&
                            styles.filterChipTextActive,
                        ]}
                      >
                        {difficulty}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Rating Filter */}
              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Minimum Rating</Text>
                <View style={styles.ratingOptions}>
                  {[0, 4.0, 4.5, 4.8].map((rating) => (
                    <TouchableOpacity
                      key={rating}
                      style={[
                        styles.ratingChip,
                        minRating === rating && styles.ratingChipActive,
                      ]}
                      onPress={() => setMinRating(rating)}
                    >
                      <Ionicons
                        name="star"
                        size={16}
                        color={
                          minRating === rating
                            ? Colors.white
                            : Colors.sacred.turmeric
                        }
                      />
                      <Text
                        style={[
                          styles.ratingChipText,
                          minRating === rating && styles.ratingChipTextActive,
                        ]}
                      >
                        {rating === 0 ? "All" : `${rating}+`}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.clearButton}
                onPress={clearFilters}
              >
                <Text style={styles.clearButtonText}>Clear All</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.applyButton}
                onPress={() => setFilterModalVisible(false)}
              >
                <Text style={styles.applyButtonText}>
                  Apply Filters ({filteredAndSortedPlants.length})
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  headerActions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  sortButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  viewModeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    position: "relative",
  },
  filterBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: Colors.sacred.kumkum,
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  filterBadgeText: {
    fontSize: 10,
    fontWeight: "bold",
    color: Colors.white,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.neutral[600],
    marginTop: 2,
    fontWeight: "500",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  headerIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.sacred.saffron + "15",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: Colors.sacred.saffron + "30",
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  iconButtonActive: {
    backgroundColor: Colors.sacred.saffron,
    shadowColor: Colors.sacred.saffron,
    shadowOpacity: 0.3,
  },
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
    shadowColor: Colors.sacred.saffron,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 2,
    borderColor: Colors.sacred.saffron + "20",
  },
  searchInput: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.neutral[900],
    fontWeight: "500",
  },
  categoriesContainer: {
    marginBottom: Spacing.lg,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.pill,
    gap: Spacing.xs,
    marginRight: Spacing.sm,
    borderWidth: 2,
    borderColor: Colors.neutral[200],
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryChipActive: {
    backgroundColor: Colors.sacred.saffron,
    borderColor: Colors.sacred.saffron,
    shadowColor: Colors.sacred.saffron,
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
    transform: [{ scale: 1.02 }],
  },
  categoryText: {
    fontSize: FontSize.sm,
    fontWeight: "600",
    color: Colors.neutral[600],
  },
  categoryTextActive: {
    color: Colors.white,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSize.xl,
    fontWeight: "700",
    color: Colors.neutral[900],
  },
  seeAll: {
    fontSize: FontSize.md,
    color: Colors.sacred.saffron,
    fontWeight: "700",
  },
  clearFilters: {
    fontSize: FontSize.sm,
    color: Colors.sacred.kumkum,
    fontWeight: "700",
  },
  featuredContainer: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  featuredCard: {
    width: 300,
    marginRight: Spacing.md,
    padding: 0,
    overflow: "hidden",
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.white,
    shadowColor: Colors.sacred.saffron,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: Colors.neutral[100],
  },
  featuredImage: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
  },
  featuredImageGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  featuredOverlay: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 6,
    borderRadius: BorderRadius.md,
    gap: 4,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  ratingText: {
    fontSize: FontSize.sm,
    fontWeight: "700",
    color: Colors.neutral[900],
  },
  featuredInfo: {
    padding: Spacing.lg,
  },
  featuredName: {
    fontSize: FontSize.xl,
    fontWeight: "700",
    color: Colors.neutral[900],
    marginBottom: 4,
  },
  featuredHindi: {
    fontSize: FontSize.md,
    color: Colors.neutral[600],
    marginTop: 2,
    fontWeight: "500",
  },
  featuredScientific: {
    fontSize: FontSize.sm,
    fontStyle: "italic",
    color: Colors.neutral[500],
    marginTop: 6,
  },
  doshaContainer: {
    flexDirection: "row",
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  doshaBadge: {
    backgroundColor: Colors.vata[50],
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 5,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.vata[100],
  },
  doshaText: {
    fontSize: FontSize.xs,
    fontWeight: "600",
    color: Colors.vata[700],
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  gridItem: {
    width: "48%",
  },
  plantCard: {
    padding: 0,
    overflow: "hidden",
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.white,
    shadowColor: Colors.sacred.saffron,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: Colors.neutral[100],
  },
  plantImage: {
    width: "100%",
    height: 140,
    resizeMode: "cover",
  },
  plantImageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.05)",
  },
  plantInfo: {
    padding: Spacing.md,
  },
  plantName: {
    fontSize: FontSize.md,
    fontWeight: "700",
    color: Colors.neutral[900],
    marginBottom: 2,
  },
  plantHindi: {
    fontSize: FontSize.sm - 1,
    color: Colors.neutral[500],
    marginTop: 2,
    fontWeight: "500",
  },
  benefitsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
    marginTop: Spacing.xs,
  },
  benefitTag: {
    backgroundColor: Colors.pitta[50],
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: Colors.pitta[100],
  },
  benefitText: {
    fontSize: 10,
    color: Colors.pitta[700],
    fontWeight: "600",
  },
  plantFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Spacing.sm,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  plantRating: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.neutral[700],
  },
  bookmarkButton: {
    padding: 4,
  },
  bookmarkIconOverlay: {
    position: "absolute",
    top: Spacing.sm + 2,
    right: Spacing.sm + 2,
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 8,
    shadowColor: Colors.sacred.saffron,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
    borderWidth: 1,
    borderColor: Colors.neutral[100],
  },
  difficultyBadge: {
    backgroundColor: Colors.kapha[50],
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: 4,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: "600",
    color: Colors.kapha[700],
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.xxl * 3,
    paddingHorizontal: Spacing.xl,
    backgroundColor: Colors.sacred.saffron + "05",
    borderRadius: BorderRadius.xl,
    marginHorizontal: Spacing.lg,
  },
  emptyStateText: {
    fontSize: FontSize.lg,
    fontWeight: "700",
    color: Colors.neutral[700],
    marginTop: Spacing.lg,
  },
  emptyStateSubtext: {
    fontSize: FontSize.md,
    color: Colors.neutral[500],
    marginTop: Spacing.sm,
    textAlign: "center",
    lineHeight: 22,
  },
  listContainer: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  listItem: {
    flexDirection: "row",
    padding: Spacing.md,
    marginBottom: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    shadowColor: Colors.sacred.saffron,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 1,
    borderColor: Colors.neutral[100],
  },
  listImage: {
    width: 110,
    height: 110,
    borderRadius: BorderRadius.lg,
    resizeMode: "cover",
  },
  listInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  listTitles: {
    flex: 1,
  },
  listName: {
    fontSize: FontSize.lg,
    fontWeight: "700",
    color: Colors.neutral[900],
  },
  listHindi: {
    fontSize: FontSize.sm,
    color: Colors.neutral[600],
    marginTop: 2,
    fontWeight: "500",
  },
  listScientific: {
    fontSize: FontSize.xs,
    fontStyle: "italic",
    color: Colors.neutral[500],
    marginTop: 5,
  },
  listMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
  listRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  listRatingText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[700],
  },
  listDoshas: {
    flexDirection: "row",
    gap: Spacing.xs,
  },
  listDoshaText: {
    fontSize: 11,
    color: Colors.vata[600],
    fontWeight: "500",
  },
  listDifficultyBadge: {
    backgroundColor: Colors.kapha[50],
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: 4,
  },
  listDifficultyText: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.kapha[700],
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: "85%",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.xl,
    borderBottomWidth: 2,
    borderBottomColor: Colors.neutral[100],
    backgroundColor: Colors.sacred.saffron + "08",
  },
  modalTitle: {
    fontSize: FontSize.xl + 2,
    fontWeight: "700",
    color: Colors.neutral[900],
  },
  modalBody: {
    padding: Spacing.xl,
  },
  filterSection: {
    marginBottom: Spacing.xl + Spacing.sm,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[100],
  },
  filterLabel: {
    fontSize: FontSize.md + 1,
    fontWeight: "700",
    color: Colors.neutral[900],
    marginBottom: Spacing.md,
  },
  filterOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.pill,
    borderWidth: 2,
    borderColor: Colors.neutral[300],
    backgroundColor: Colors.white,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  filterChipActive: {
    backgroundColor: Colors.sacred.saffron,
    borderColor: Colors.sacred.saffron,
    shadowColor: Colors.sacred.saffron,
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
    transform: [{ scale: 1.03 }],
  },
  filterChipText: {
    fontSize: FontSize.sm + 1,
    fontWeight: "600",
    color: Colors.neutral[700],
  },
  filterChipTextActive: {
    color: Colors.white,
  },
  ratingOptions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  ratingChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.pill,
    borderWidth: 1.5,
    borderColor: Colors.neutral[300],
    backgroundColor: Colors.white,
  },
  ratingChipActive: {
    backgroundColor: Colors.sacred.saffron,
    borderColor: Colors.sacred.saffron,
  },
  ratingChipText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[700],
  },
  ratingChipTextActive: {
    color: Colors.white,
  },
  modalFooter: {
    flexDirection: "row",
    gap: Spacing.md,
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[200],
  },
  clearButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderColor: Colors.sacred.saffron,
    alignItems: "center",
    justifyContent: "center",
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.sacred.saffron,
  },
  applyButton: {
    flex: 2,
    paddingVertical: Spacing.md + 2,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.sacred.saffron,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.sacred.saffron,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  applyButtonText: {
    fontSize: FontSize.md + 1,
    fontWeight: "700",
    color: Colors.white,
  },
});
