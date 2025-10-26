// @ts-nocheck
import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useRouter } from "expo-router";
import { DesignTokens } from "@/constants/DesignTokens";
import plantsData from "@/data/plants.json";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - DesignTokens.spacing.lg * 3) / 2;

const categories = [
  { id: "all", name: "All" },
  { id: "herbs", name: "Herbs" },
  { id: "roots", name: "Roots" },
  { id: "flowers", name: "Flowers" },
  { id: "seeds", name: "Seeds" },
];

export default function DiscoverScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [bookmarkedPlants, setBookmarkedPlants] = useState([]);

  const filteredPlants = useMemo(() => {
    return plantsData.filter((plant) => {
      const matchesSearch =
        plant.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plant.scientificName?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" ||
        plant.category?.toLowerCase() === selectedCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const toggleBookmark = (plantId) => {
    setBookmarkedPlants((prev) =>
      prev.includes(plantId)
        ? prev.filter((id) => id !== plantId)
        : [...prev, plantId]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>{t("discover.title")}</Text>
          <Text style={styles.headerSubtitle}>
            {filteredPlants.length} {t("discover.plants")}
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.searchContainer}>
          <Ionicons
            name="search"
            size={20}
            color={DesignTokens.colors.text.tertiary}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder={t("common.search")}
            placeholderTextColor={DesignTokens.colors.text.tertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery("")}
              style={styles.clearButton}
            >
              <Ionicons
                name="close-circle"
                size={20}
                color={DesignTokens.colors.text.tertiary}
              />
            </TouchableOpacity>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryPill,
                selectedCategory === category.id && styles.categoryPillActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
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

        {filteredPlants.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons
              name="search-outline"
              size={64}
              color={DesignTokens.colors.text.tertiary}
            />
            <Text style={styles.emptyTitle}>{t("discover.noResults")}</Text>
            <Text style={styles.emptySubtitle}>
              {t("discover.noResultsSubtitle")}
            </Text>
          </View>
        ) : (
          <View style={styles.plantsGrid}>
            {filteredPlants.map((plant) => (
              <TouchableOpacity
                key={plant.id}
                style={styles.plantCard}
                onPress={() => router.push(`/plant-detail?id=${plant.id}`)}
              >
                {plant.image ? (
                  <Image
                    source={{ uri: plant.image }}
                    style={styles.plantImage}
                  />
                ) : (
                  <View
                    style={[styles.plantImage, styles.plantImagePlaceholder]}
                  >
                    <Ionicons
                      name="leaf"
                      size={40}
                      color={DesignTokens.colors.secondary[300]}
                    />
                  </View>
                )}
                <TouchableOpacity
                  style={styles.bookmarkButton}
                  onPress={(e) => {
                    e.stopPropagation();
                    toggleBookmark(plant.id);
                  }}
                >
                  <Ionicons
                    name={
                      bookmarkedPlants.includes(plant.id)
                        ? "bookmark"
                        : "bookmark-outline"
                    }
                    size={20}
                    color={
                      bookmarkedPlants.includes(plant.id)
                        ? DesignTokens.colors.primary[500]
                        : DesignTokens.colors.background.default
                    }
                  />
                </TouchableOpacity>
                <View style={styles.plantInfo}>
                  <Text style={styles.plantName} numberOfLines={1}>
                    {plant.name}
                  </Text>
                  <Text style={styles.plantScientificName} numberOfLines={1}>
                    {plant.scientificName}
                  </Text>
                  <View style={styles.plantFooter}>
                    <View style={styles.ratingContainer}>
                      <Ionicons
                        name="star"
                        size={12}
                        color={DesignTokens.colors.warning[500]}
                      />
                      <Text style={styles.ratingText}>
                        {plant.rating || "4.5"}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.difficultyBadge,
                        {
                          backgroundColor:
                            DesignTokens.colors.success[500] + "15",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.difficultyText,
                          { color: DesignTokens.colors.success[500] },
                        ]}
                      >
                        Easy
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={{ height: DesignTokens.spacing.xxxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DesignTokens.colors.background.secondary,
  },
  header: {
    paddingHorizontal: DesignTokens.spacing.lg,
    paddingVertical: DesignTokens.spacing.md,
    backgroundColor: DesignTokens.colors.background.default,
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.border.light,
  },
  headerContent: {},
  headerTitle: {
    fontSize: DesignTokens.typography.size["2xl"],
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
  },
  scrollView: { flex: 1 },
  content: { padding: DesignTokens.spacing.lg, paddingBottom: 80 },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.base,
    paddingHorizontal: DesignTokens.spacing.md,
    marginBottom: DesignTokens.spacing.md,
    ...DesignTokens.elevation.sm,
  },
  searchIcon: { marginRight: DesignTokens.spacing.sm },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: DesignTokens.typography.size.base,
    color: DesignTokens.colors.text.primary,
  },
  clearButton: { padding: DesignTokens.spacing.xs },
  categoriesContainer: {
    paddingVertical: DesignTokens.spacing.sm,
    gap: DesignTokens.spacing.sm,
    marginBottom: DesignTokens.spacing.md,
  },
  categoryPill: {
    paddingHorizontal: DesignTokens.spacing.lg,
    paddingVertical: DesignTokens.spacing.sm,
    borderRadius: DesignTokens.radius.full,
    backgroundColor: DesignTokens.colors.background.default,
    marginRight: DesignTokens.spacing.sm,
    ...DesignTokens.elevation.xs,
  },
  categoryPillActive: {
    backgroundColor: DesignTokens.colors.primary[500],
    ...DesignTokens.elevation.sm,
  },
  categoryText: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.text.secondary,
  },
  categoryTextActive: { color: DesignTokens.colors.background.default },
  plantsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: DesignTokens.spacing.md,
  },
  plantCard: {
    width: CARD_WIDTH,
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.md,
    overflow: "hidden",
    ...DesignTokens.elevation.sm,
  },
  plantImage: {
    width: "100%",
    height: 140,
    backgroundColor: DesignTokens.colors.secondary[50],
  },
  plantImagePlaceholder: { alignItems: "center", justifyContent: "center" },
  bookmarkButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: DesignTokens.colors.neutral[900] + "80",
    alignItems: "center",
    justifyContent: "center",
  },
  plantInfo: { padding: DesignTokens.spacing.md },
  plantName: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: 4,
  },
  plantScientificName: {
    fontSize: DesignTokens.typography.size.xs,
    fontStyle: "italic",
    color: DesignTokens.colors.text.secondary,
    marginBottom: DesignTokens.spacing.sm,
  },
  plantFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  ratingContainer: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingText: {
    fontSize: DesignTokens.typography.size.xs,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: DesignTokens.radius.base,
  },
  difficultyText: { fontSize: 10, fontWeight: "600" },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: DesignTokens.spacing.xxxl * 2,
  },
  emptyTitle: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginTop: DesignTokens.spacing.md,
    marginBottom: DesignTokens.spacing.xs,
  },
  emptySubtitle: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
  },
});
