import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Animated,
  Dimensions,
  FlatList,
  Platform,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize, BorderRadius } from "@/constants/Colors";
import { Card } from "@/components/common/Card";

const { width, height } = Dimensions.get("window");

interface Remedy {
  id: string;
  title: string;
  category: string;
  ingredients: string[];
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  difficulty: "Easy" | "Medium" | "Advanced";
  duration: string;
  dosha: string[];
  steps: string[];
  benefits: string[];
  precautions?: string[];
  bestTime?: string;
  rating: number;
  usageCount: number;
}

const REMEDIES: Remedy[] = [
  {
    id: "1",
    title: "Immunity Booster",
    category: "General Health",
    ingredients: ["Tulsi", "Ginger", "Turmeric", "Honey"],
    description:
      "A powerful blend to strengthen your immune system naturally. Consume daily for best results.",
    icon: "shield-checkmark",
    difficulty: "Easy",
    duration: "5 mins",
    dosha: ["Vata", "Kapha"],
    steps: [
      "Boil 2 cups of water with 5-6 tulsi leaves",
      "Add 1 inch grated ginger and let it simmer for 3 minutes",
      "Add 1/4 tsp turmeric powder and mix well",
      "Strain into a cup and add 1 tsp honey when lukewarm",
      "Drink warm, preferably on empty stomach in the morning",
    ],
    benefits: [
      "Strengthens immune system",
      "Natural anti-inflammatory",
      "Rich in antioxidants",
      "Boosts metabolism",
    ],
    precautions: [
      "Avoid if allergic to honey",
      "Not for children under 1 year",
    ],
    bestTime: "Morning on empty stomach",
    rating: 4.8,
    usageCount: 2456,
  },
  {
    id: "2",
    title: "Digestive Tea",
    category: "Digestion",
    ingredients: ["Cumin", "Coriander", "Fennel", "Mint"],
    description:
      "Traditional CCF tea helps improve digestion and reduces bloating. Drink after meals.",
    icon: "nutrition",
    difficulty: "Easy",
    duration: "10 mins",
    dosha: ["Pitta", "Kapha"],
    steps: [
      "Take 1 tsp each of cumin, coriander, and fennel seeds",
      "Dry roast the seeds lightly until fragrant",
      "Add to 3 cups of boiling water",
      "Simmer for 5-7 minutes",
      "Add fresh mint leaves and steep for 2 minutes",
      "Strain and drink warm after meals",
    ],
    benefits: [
      "Improves digestion",
      "Reduces bloating and gas",
      "Detoxifies the body",
      "Balances digestive fire (Agni)",
    ],
    precautions: ["Avoid during pregnancy without consultation"],
    bestTime: "After lunch and dinner",
    rating: 4.6,
    usageCount: 1823,
  },
  {
    id: "3",
    title: "Stress Relief",
    category: "Mental Health",
    ingredients: ["Ashwagandha", "Brahmi", "Warm Milk"],
    description:
      "Calming herbs to reduce stress and anxiety. Best taken before bedtime.",
    icon: "flower",
    difficulty: "Easy",
    duration: "3 mins",
    dosha: ["Vata", "Pitta"],
    steps: [
      "Warm 1 cup of milk (dairy or plant-based)",
      "Add 1/2 tsp ashwagandha powder",
      "Add 1/4 tsp brahmi powder",
      "Mix well and let it steep for 2 minutes",
      "Add a pinch of cardamom for taste (optional)",
      "Drink warm 30 minutes before bed",
    ],
    benefits: [
      "Reduces stress and anxiety",
      "Promotes better sleep",
      "Enhances cognitive function",
      "Balances cortisol levels",
    ],
    precautions: [
      "Avoid during pregnancy",
      "Not recommended with sedative medications",
    ],
    bestTime: "Before bedtime",
    rating: 4.9,
    usageCount: 3102,
  },
  {
    id: "4",
    title: "Cold & Cough Relief",
    category: "Respiratory",
    ingredients: ["Tulsi", "Black Pepper", "Honey", "Ginger"],
    description:
      "Natural remedy for cold, cough and sore throat. Take 2-3 times daily.",
    icon: "water",
    difficulty: "Easy",
    duration: "15 mins",
    dosha: ["Kapha", "Vata"],
    steps: [
      "Boil 2 cups water with 10 tulsi leaves and 1 inch ginger",
      "Simmer for 10 minutes until reduced to 1 cup",
      "Add a pinch of crushed black pepper",
      "Strain into a cup and let it cool slightly",
      "Add 1-2 tsp honey when lukewarm",
      "Sip slowly while warm",
    ],
    benefits: [
      "Relieves cough and cold symptoms",
      "Soothes sore throat",
      "Clears congestion",
      "Natural expectorant",
    ],
    precautions: [
      "Avoid excessive black pepper if you have acidity",
      "Not for infants under 1 year",
    ],
    bestTime: "3 times daily after meals",
    rating: 4.7,
    usageCount: 2891,
  },
  {
    id: "5",
    title: "Skin Glow Pack",
    category: "Beauty",
    ingredients: ["Turmeric", "Sandalwood", "Rose Water", "Honey"],
    description:
      "Natural face pack for radiant, glowing skin. Apply 2-3 times weekly.",
    icon: "sparkles",
    difficulty: "Easy",
    duration: "20 mins",
    dosha: ["Pitta", "Kapha"],
    steps: [
      "Mix 1 tsp turmeric powder with 2 tsp sandalwood powder",
      "Add enough rose water to make a smooth paste",
      "Add 1/2 tsp honey and mix well",
      "Cleanse face with warm water",
      "Apply paste evenly, avoiding eye area",
      "Leave for 15-20 minutes until dry",
      "Rinse with lukewarm water and pat dry",
    ],
    benefits: [
      "Brightens complexion",
      "Reduces dark spots",
      "Anti-aging properties",
      "Evens skin tone",
    ],
    precautions: [
      "Do a patch test first",
      "May temporarily stain fair skin",
      "Avoid if allergic to any ingredient",
    ],
    bestTime: "Evening before bath",
    rating: 4.5,
    usageCount: 1654,
  },
  {
    id: "6",
    title: "Joint Pain Relief",
    category: "Pain Management",
    ingredients: ["Turmeric", "Ginger", "Castor Oil", "Garlic"],
    description:
      "Anti-inflammatory remedy for joint pain and arthritis. Massage gently on affected areas.",
    icon: "fitness",
    difficulty: "Medium",
    duration: "10 mins",
    dosha: ["Vata", "Kapha"],
    steps: [
      "Warm 2 tbsp castor oil on low heat",
      "Add 1 tsp turmeric powder and 1 tsp ginger powder",
      "Add 2 crushed garlic cloves",
      "Mix well and let it cool to bearable warmth",
      "Massage gently on affected joints for 5-7 minutes",
      "Leave for 30 minutes, then wash with warm water",
    ],
    benefits: [
      "Reduces inflammation",
      "Relieves joint pain",
      "Improves mobility",
      "Increases blood circulation",
    ],
    precautions: [
      "Avoid on broken skin",
      "Test temperature before applying",
      "Not for acute injuries",
    ],
    bestTime: "Before bedtime",
    rating: 4.4,
    usageCount: 1432,
  },
  {
    id: "7",
    title: "Hair Growth Oil",
    category: "Beauty",
    ingredients: ["Coconut Oil", "Curry Leaves", "Fenugreek", "Bhringraj"],
    description:
      "Nourishing oil blend to promote hair growth and prevent hair fall.",
    icon: "cut",
    difficulty: "Medium",
    duration: "45 mins",
    dosha: ["Vata", "Pitta"],
    steps: [
      "Heat 1 cup coconut oil in a pan",
      "Add 20 fresh curry leaves and 1 tbsp fenugreek seeds",
      "Add 2 tbsp dried bhringraj leaves",
      "Simmer on low heat for 30 minutes",
      "Let it cool and strain into a glass bottle",
      "Massage into scalp and hair, leave for 1 hour before washing",
    ],
    benefits: [
      "Promotes hair growth",
      "Reduces hair fall",
      "Prevents premature graying",
      "Nourishes scalp",
    ],
    precautions: ["Store in cool, dry place", "Use within 2 months"],
    bestTime: "2-3 times weekly",
    rating: 4.6,
    usageCount: 987,
  },
  {
    id: "8",
    title: "Energy Booster Drink",
    category: "General Health",
    ingredients: ["Dates", "Almonds", "Saffron", "Milk"],
    description:
      "Natural energy drink for sustained vitality throughout the day.",
    icon: "flash",
    difficulty: "Easy",
    duration: "10 mins",
    dosha: ["Vata", "Pitta"],
    steps: [
      "Soak 5 dates and 10 almonds overnight",
      "Peel almonds in the morning",
      "Blend dates and almonds with 1 cup warm milk",
      "Add a pinch of saffron and cardamom powder",
      "Blend until smooth and creamy",
      "Drink fresh in the morning",
    ],
    benefits: [
      "Boosts energy levels",
      "Rich in nutrients",
      "Improves stamina",
      "Enhances brain function",
    ],
    bestTime: "Morning breakfast",
    rating: 4.7,
    usageCount: 1245,
  },
];

const CATEGORIES = [
  "All",
  "General Health",
  "Digestion",
  "Mental Health",
  "Respiratory",
  "Beauty",
  "Pain Management",
];

export default function RemediesScreen() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRemedy, setSelectedRemedy] = useState<Remedy | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"popular" | "rating" | "duration">(
    "popular"
  );
  const [viewMode, setViewMode] = useState<"card" | "list">("card");
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedDoshas, setSelectedDoshas] = useState<string[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string[]>([]);

  // New Enhanced Features State
  const [userNotes, setUserNotes] = useState<{ [key: string]: string }>({});
  const [reminderModalVisible, setReminderModalVisible] = useState(false);
  const [selectedReminderRemedy, setSelectedReminderRemedy] =
    useState<Remedy | null>(null);
  const [quickFilter, setQuickFilter] = useState<
    "all" | "trending" | "seasonal" | "tried"
  >("all");
  const [triedRemedies, setTriedRemedies] = useState<string[]>([]);
  const [showIngredientSubstitutes, setShowIngredientSubstitutes] =
    useState(false);

  // Animation values
  const scrollY = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 50],
    outputRange: [1, 0.9],
    extrapolate: "clamp",
  });

  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, 50],
    outputRange: [0, -10],
    extrapolate: "clamp",
  });

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const openRemedyDetails = (remedy: Remedy) => {
    setSelectedRemedy(remedy);
    setModalVisible(true);
  };

  const markAsTried = (id: string) => {
    setTriedRemedies((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const saveNote = (remedyId: string, note: string) => {
    setUserNotes((prev) => ({ ...prev, [remedyId]: note }));
  };

  const openReminderModal = (remedy: Remedy) => {
    setSelectedReminderRemedy(remedy);
    setReminderModalVisible(true);
  };

  const shareRemedy = (remedy: Remedy) => {
    // Share functionality placeholder
    console.log("Sharing remedy:", remedy.title);
  };

  const getTrendingRemedies = () => {
    return REMEDIES.sort((a, b) => b.usageCount - a.usageCount).slice(0, 4);
  };

  const getSeasonalRemedies = () => {
    const month = new Date().getMonth();
    // Winter (Nov-Feb): Immunity boosters
    // Spring (Mar-May): Detox and allergy
    // Summer (Jun-Aug): Cooling remedies
    // Fall (Sep-Oct): Digestive health
    if (month >= 2 && month <= 4) {
      return REMEDIES.filter(
        (r) =>
          r.category.includes("General Health") ||
          r.category.includes("Respiratory")
      );
    } else if (month >= 5 && month <= 7) {
      return REMEDIES.filter(
        (r) => r.category.includes("Digestion") || r.category.includes("Beauty")
      );
    } else if (month >= 8 && month <= 9) {
      return REMEDIES.filter((r) => r.category.includes("Digestion"));
    } else {
      return REMEDIES.filter(
        (r) =>
          r.category.includes("General Health") ||
          r.category.includes("Respiratory")
      );
    }
  };

  const filteredAndSortedRemedies = useMemo(() => {
    let filtered = REMEDIES;

    // Apply quick filters first
    if (quickFilter === "trending") {
      filtered = getTrendingRemedies();
    } else if (quickFilter === "seasonal") {
      filtered = getSeasonalRemedies();
    } else if (quickFilter === "tried") {
      filtered = REMEDIES.filter((r) => triedRemedies.includes(r.id));
    }

    // Then apply regular filters
    filtered = filtered.filter((remedy) => {
      const matchesCategory =
        selectedCategory === "All" || remedy.category === selectedCategory;
      const matchesSearch =
        remedy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        remedy.ingredients.some((ing) =>
          ing.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesDosha =
        selectedDoshas.length === 0 ||
        remedy.dosha.some((d) => selectedDoshas.includes(d));
      const matchesDifficulty =
        selectedDifficulty.length === 0 ||
        selectedDifficulty.includes(remedy.difficulty);

      return (
        matchesCategory && matchesSearch && matchesDosha && matchesDifficulty
      );
    });

    // Sort remedies
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "popular":
          return b.usageCount - a.usageCount;
        case "rating":
          return b.rating - a.rating;
        case "duration":
          return parseInt(a.duration) - parseInt(b.duration);
        default:
          return 0;
      }
    });

    return filtered;
  }, [
    selectedCategory,
    searchQuery,
    selectedDoshas,
    selectedDifficulty,
    sortBy,
    quickFilter,
    triedRemedies,
  ]);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      {/* Animated Header */}
      <Animated.View
        style={[
          styles.header,
          {
            opacity: headerOpacity,
            transform: [{ translateY: headerTranslateY }],
          },
        ]}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.title}>🌿 Ayurvedic Remedies</Text>
            <View style={styles.subtitleRow}>
              <View style={styles.statsItem}>
                <Ionicons
                  name="flask"
                  size={16}
                  color={Colors.sacred.saffron}
                />
                <Text style={styles.subtitle}>
                  {filteredAndSortedRemedies.length} remedies
                </Text>
              </View>
              <View style={styles.statsDivider} />
              <View style={styles.statsItem}>
                <Ionicons
                  name="heart"
                  size={16}
                  color={Colors.sacred.lotuspink}
                />
                <Text style={styles.subtitle}>{favoriteIds.length} saved</Text>
              </View>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[
                styles.iconButton,
                (selectedDoshas.length > 0 || selectedDifficulty.length > 0) &&
                  styles.iconButtonActive,
              ]}
              onPress={() => setFilterModalVisible(true)}
              activeOpacity={0.7}
            >
              <Ionicons
                name="options-outline"
                size={24}
                color={
                  selectedDoshas.length > 0 || selectedDifficulty.length > 0
                    ? Colors.white
                    : Colors.neutral[700]
                }
              />
              {(selectedDoshas.length > 0 || selectedDifficulty.length > 0) && (
                <View style={styles.filterBadge}>
                  <Text style={styles.filterBadgeText}>
                    {selectedDoshas.length + selectedDifficulty.length}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => setViewMode(viewMode === "card" ? "list" : "card")}
              activeOpacity={0.7}
            >
              <Ionicons
                name={viewMode === "card" ? "list" : "grid"}
                size={24}
                color={Colors.neutral[700]}
              />
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={20}
          color={Colors.neutral[400]}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search remedies or ingredients..."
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

      {/* Quick Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.quickFiltersContainer}
        contentContainerStyle={styles.quickFiltersContent}
      >
        <TouchableOpacity
          style={[
            styles.quickFilterChip,
            quickFilter === "all" && styles.quickFilterChipActive,
          ]}
          onPress={() => setQuickFilter("all")}
          activeOpacity={0.7}
        >
          <Ionicons
            name="apps"
            size={16}
            color={quickFilter === "all" ? Colors.white : Colors.neutral[600]}
          />
          <Text
            style={[
              styles.quickFilterText,
              quickFilter === "all" && styles.quickFilterTextActive,
            ]}
          >
            All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.quickFilterChip,
            quickFilter === "trending" && styles.quickFilterChipActive,
          ]}
          onPress={() => setQuickFilter("trending")}
          activeOpacity={0.7}
        >
          <Ionicons
            name="trending-up"
            size={16}
            color={
              quickFilter === "trending" ? Colors.white : Colors.neutral[600]
            }
          />
          <Text
            style={[
              styles.quickFilterText,
              quickFilter === "trending" && styles.quickFilterTextActive,
            ]}
          >
            Trending
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.quickFilterChip,
            quickFilter === "seasonal" && styles.quickFilterChipActive,
          ]}
          onPress={() => setQuickFilter("seasonal")}
          activeOpacity={0.7}
        >
          <Ionicons
            name="leaf"
            size={16}
            color={
              quickFilter === "seasonal" ? Colors.white : Colors.neutral[600]
            }
          />
          <Text
            style={[
              styles.quickFilterText,
              quickFilter === "seasonal" && styles.quickFilterTextActive,
            ]}
          >
            Seasonal
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.quickFilterChip,
            quickFilter === "tried" && styles.quickFilterChipActive,
          ]}
          onPress={() => setQuickFilter("tried")}
          activeOpacity={0.7}
        >
          <Ionicons
            name="checkmark-circle"
            size={16}
            color={quickFilter === "tried" ? Colors.white : Colors.neutral[600]}
          />
          <Text
            style={[
              styles.quickFilterText,
              quickFilter === "tried" && styles.quickFilterTextActive,
            ]}
          >
            Tried ({triedRemedies.length})
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {CATEGORIES.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Sort Options */}
      <View style={styles.sortContainer}>
        <Text style={styles.sortLabel}>Sort by:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[
            { key: "popular", label: "Most Popular", icon: "flame" },
            { key: "rating", label: "Highest Rated", icon: "star" },
            { key: "duration", label: "Quick & Easy", icon: "time" },
          ].map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[
                styles.sortButton,
                sortBy === option.key && styles.sortButtonActive,
              ]}
              onPress={() => setSortBy(option.key as any)}
            >
              <Ionicons
                name={option.icon as any}
                size={16}
                color={
                  sortBy === option.key ? Colors.white : Colors.neutral[600]
                }
              />
              <Text
                style={[
                  styles.sortButtonText,
                  sortBy === option.key && styles.sortButtonTextActive,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Remedies List */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
      >
        {viewMode === "card" ? (
          <View style={styles.gridContainer}>
            {filteredAndSortedRemedies.map((remedy) => (
              <TouchableOpacity
                key={remedy.id}
                style={styles.remedyCardCompact}
                onPress={() => openRemedyDetails(remedy)}
                activeOpacity={0.7}
              >
                <View style={styles.cardHeader}>
                  <View
                    style={[
                      styles.iconContainerCompact,
                      { backgroundColor: Colors.vata[100] },
                    ]}
                  >
                    <Ionicons
                      name={remedy.icon}
                      size={24}
                      color={Colors.vata[600]}
                    />
                  </View>
                  <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={() => toggleFavorite(remedy.id)}
                  >
                    <Ionicons
                      name={
                        favoriteIds.includes(remedy.id)
                          ? "heart"
                          : "heart-outline"
                      }
                      size={22}
                      color={
                        favoriteIds.includes(remedy.id)
                          ? Colors.sacred.vermillion
                          : Colors.neutral[400]
                      }
                    />
                  </TouchableOpacity>

                  {triedRemedies.includes(remedy.id) && (
                    <View style={styles.triedBadge}>
                      <Ionicons
                        name="checkmark-circle"
                        size={16}
                        color={Colors.white}
                      />
                      <Text style={styles.triedBadgeText}>Tried</Text>
                    </View>
                  )}
                </View>

                <Text style={styles.remedyTitleCompact} numberOfLines={2}>
                  {remedy.title}
                </Text>
                <Text style={styles.remedyCategoryCompact} numberOfLines={1}>
                  {remedy.category}
                </Text>

                <View style={styles.cardMeta}>
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={14} color="#FFA500" />
                    <Text style={styles.ratingText}>{remedy.rating}</Text>
                  </View>
                  <View style={styles.metaItemCompact}>
                    <Ionicons
                      name="time-outline"
                      size={14}
                      color={Colors.neutral[500]}
                    />
                    <Text style={styles.metaTextCompact}>
                      {remedy.duration}
                    </Text>
                  </View>
                </View>

                <View style={styles.difficultyBadge}>
                  <Text style={styles.difficultyText}>{remedy.difficulty}</Text>
                </View>

                <TouchableOpacity
                  style={styles.tryItButton}
                  onPress={() => openRemedyDetails(remedy)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="play-circle" size={13} color={Colors.white} />
                  <Text style={styles.tryItText}>Try it</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          filteredAndSortedRemedies.map((remedy) => (
            <TouchableOpacity
              key={remedy.id}
              onPress={() => openRemedyDetails(remedy)}
              activeOpacity={0.7}
            >
              <Card style={styles.remedyCard}>
                <View style={styles.remedyHeader}>
                  <View
                    style={[
                      styles.iconContainer,
                      { backgroundColor: Colors.vata[100] },
                    ]}
                  >
                    <Ionicons
                      name={remedy.icon}
                      size={28}
                      color={Colors.vata[600]}
                    />
                  </View>
                  <View style={styles.remedyTitleContainer}>
                    <Text style={styles.remedyTitle}>{remedy.title}</Text>
                    <Text style={styles.remedyCategory}>{remedy.category}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={() => toggleFavorite(remedy.id)}
                  >
                    <Ionicons
                      name={
                        favoriteIds.includes(remedy.id)
                          ? "heart"
                          : "heart-outline"
                      }
                      size={24}
                      color={
                        favoriteIds.includes(remedy.id)
                          ? Colors.sacred.vermillion
                          : Colors.neutral[400]
                      }
                    />
                  </TouchableOpacity>
                </View>

                <Text style={styles.remedyDescription} numberOfLines={2}>
                  {remedy.description}
                </Text>

                <View style={styles.metaContainer}>
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={16} color="#FFA500" />
                    <Text style={styles.ratingTextLarge}>{remedy.rating}</Text>
                    <Text style={styles.usageCount}>
                      ({remedy.usageCount.toLocaleString()})
                    </Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Ionicons
                      name="time-outline"
                      size={16}
                      color={Colors.neutral[600]}
                    />
                    <Text style={styles.metaText}>{remedy.duration}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Ionicons
                      name="bar-chart-outline"
                      size={16}
                      color={Colors.neutral[600]}
                    />
                    <Text style={styles.metaText}>{remedy.difficulty}</Text>
                  </View>
                </View>

                <View style={styles.ingredientsContainer}>
                  <Text style={styles.ingredientsTitle}>Key Ingredients:</Text>
                  <View style={styles.ingredientsList}>
                    {remedy.ingredients.slice(0, 3).map((ingredient, index) => (
                      <View key={index} style={styles.ingredientTag}>
                        <Text style={styles.ingredientText}>{ingredient}</Text>
                      </View>
                    ))}
                    {remedy.ingredients.length > 3 && (
                      <View style={styles.ingredientTag}>
                        <Text style={styles.ingredientText}>
                          +{remedy.ingredients.length - 3} more
                        </Text>
                      </View>
                    )}
                  </View>
                </View>

                <View style={styles.actionButtonsContainer}>
                  <TouchableOpacity
                    style={styles.actionButtonSecondary}
                    onPress={() => shareRemedy(remedy)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name="share-social-outline"
                      size={18}
                      color={Colors.sacred.saffron}
                    />
                    <Text style={styles.actionButtonTextSecondary}>Share</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.actionButtonPrimary,
                      triedRemedies.includes(remedy.id) &&
                        styles.actionButtonTried,
                    ]}
                    onPress={() => {
                      markAsTried(remedy.id);
                      openRemedyDetails(remedy);
                    }}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={
                        triedRemedies.includes(remedy.id)
                          ? "checkmark-circle"
                          : "play-circle"
                      }
                      size={18}
                      color={Colors.white}
                    />
                    <Text style={styles.actionButtonTextPrimary}>
                      {triedRemedies.includes(remedy.id) ? "Tried" : "Try Now"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </Card>
            </TouchableOpacity>
          ))
        )}

        {filteredAndSortedRemedies.length === 0 && (
          <Animated.View
            style={[
              styles.emptyState,
              { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
            ]}
          >
            <View style={styles.emptyIconContainer}>
              <Ionicons
                name="flask-outline"
                size={72}
                color={Colors.sacred.saffron}
              />
            </View>
            <Text style={styles.emptyText}>No remedies found</Text>
            <Text style={styles.emptySubtext}>
              Try adjusting your search or filters to discover
            </Text>
            <Text style={styles.emptySubtext}>
              amazing Ayurvedic remedies 🌿
            </Text>
            {(searchQuery ||
              selectedDoshas.length > 0 ||
              selectedDifficulty.length > 0) && (
              <TouchableOpacity
                style={styles.clearFiltersButton}
                onPress={() => {
                  setSearchQuery("");
                  setSelectedDoshas([]);
                  setSelectedDifficulty([]);
                  setSelectedCategory("All");
                }}
              >
                <Ionicons name="refresh" size={20} color={Colors.white} />
                <Text style={styles.clearFiltersText}>Clear All Filters</Text>
              </TouchableOpacity>
            )}
          </Animated.View>
        )}
      </ScrollView>

      {/* Remedy Detail Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer} edges={["top"]}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.closeButton}
            >
              <Ionicons name="close" size={28} color={Colors.neutral[900]} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Remedy Details</Text>
            <TouchableOpacity
              onPress={() =>
                selectedRemedy && toggleFavorite(selectedRemedy.id)
              }
            >
              <Ionicons
                name={
                  selectedRemedy && favoriteIds.includes(selectedRemedy.id)
                    ? "heart"
                    : "heart-outline"
                }
                size={28}
                color={
                  selectedRemedy && favoriteIds.includes(selectedRemedy.id)
                    ? Colors.sacred.vermillion
                    : Colors.neutral[400]
                }
              />
            </TouchableOpacity>
          </View>

          {selectedRemedy && (
            <ScrollView style={styles.modalContent}>
              {/* Hero Section */}
              <View style={styles.heroSection}>
                <View
                  style={[
                    styles.heroIcon,
                    { backgroundColor: Colors.vata[100] },
                  ]}
                >
                  <Ionicons
                    name={selectedRemedy.icon}
                    size={48}
                    color={Colors.vata[600]}
                  />
                </View>
                <Text style={styles.heroTitle}>{selectedRemedy.title}</Text>
                <Text style={styles.heroCategory}>
                  {selectedRemedy.category}
                </Text>

                <View style={styles.heroMeta}>
                  <View style={styles.heroMetaItem}>
                    <Ionicons name="star" size={20} color="#FFA500" />
                    <Text style={styles.heroMetaText}>
                      {selectedRemedy.rating}
                    </Text>
                  </View>
                  <View style={styles.heroMetaItem}>
                    <Ionicons
                      name="people-outline"
                      size={20}
                      color={Colors.neutral[600]}
                    />
                    <Text style={styles.heroMetaText}>
                      {selectedRemedy.usageCount.toLocaleString()} used
                    </Text>
                  </View>
                  <View style={styles.heroMetaItem}>
                    <Ionicons
                      name="time-outline"
                      size={20}
                      color={Colors.neutral[600]}
                    />
                    <Text style={styles.heroMetaText}>
                      {selectedRemedy.duration}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Description */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>About</Text>
                <Text style={styles.sectionText}>
                  {selectedRemedy.description}
                </Text>
              </View>

              {/* Quick Info */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Quick Info</Text>
                <View style={styles.infoGrid}>
                  <View style={styles.infoItem}>
                    <Ionicons
                      name="bar-chart-outline"
                      size={20}
                      color={Colors.vata[600]}
                    />
                    <Text style={styles.infoLabel}>Difficulty</Text>
                    <Text style={styles.infoValue}>
                      {selectedRemedy.difficulty}
                    </Text>
                  </View>
                  <View style={styles.infoItem}>
                    <Ionicons
                      name="time-outline"
                      size={20}
                      color={Colors.vata[600]}
                    />
                    <Text style={styles.infoLabel}>Duration</Text>
                    <Text style={styles.infoValue}>
                      {selectedRemedy.duration}
                    </Text>
                  </View>
                  <View style={styles.infoItem}>
                    <Ionicons
                      name="sunny-outline"
                      size={20}
                      color={Colors.vata[600]}
                    />
                    <Text style={styles.infoLabel}>Best Time</Text>
                    <Text style={styles.infoValue}>
                      {selectedRemedy.bestTime || "Anytime"}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Dosha Balance */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Balances Doshas</Text>
                <View style={styles.doshaContainer}>
                  {selectedRemedy.dosha.map((dosha) => (
                    <View key={dosha} style={styles.doshaTag}>
                      <Ionicons
                        name="fitness-outline"
                        size={16}
                        color={Colors.vata[700]}
                      />
                      <Text style={styles.doshaTagText}>{dosha}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Ingredients */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Ingredients</Text>
                <View style={styles.ingredientsListModal}>
                  {selectedRemedy.ingredients.map((ingredient, index) => (
                    <View key={index} style={styles.ingredientItemModal}>
                      <View style={styles.ingredientBullet} />
                      <Text style={styles.ingredientTextModal}>
                        {ingredient}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Steps */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Preparation Steps</Text>
                {selectedRemedy.steps.map((step, index) => (
                  <View key={index} style={styles.stepItem}>
                    <View style={styles.stepNumber}>
                      <Text style={styles.stepNumberText}>{index + 1}</Text>
                    </View>
                    <Text style={styles.stepText}>{step}</Text>
                  </View>
                ))}
              </View>

              {/* Benefits */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Health Benefits</Text>
                {selectedRemedy.benefits.map((benefit, index) => (
                  <View key={index} style={styles.benefitItem}>
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color={Colors.sacred.lotuspink}
                    />
                    <Text style={styles.benefitText}>{benefit}</Text>
                  </View>
                ))}
              </View>

              {/* Precautions */}
              {selectedRemedy.precautions &&
                selectedRemedy.precautions.length > 0 && (
                  <View style={[styles.section, styles.warningSection]}>
                    <View style={styles.warningSectionHeader}>
                      <Ionicons
                        name="alert-circle"
                        size={24}
                        color={Colors.sacred.vermillion}
                      />
                      <Text style={styles.sectionTitleWarning}>
                        Precautions
                      </Text>
                    </View>
                    {selectedRemedy.precautions.map((precaution, index) => (
                      <View key={index} style={styles.precautionItem}>
                        <Text style={styles.precautionBullet}>•</Text>
                        <Text style={styles.precautionText}>{precaution}</Text>
                      </View>
                    ))}
                  </View>
                )}

              {/* Notes Section */}
              <View style={styles.notesSection}>
                <View style={styles.notesSectionHeader}>
                  <View style={styles.sectionHeaderLeft}>
                    <Ionicons
                      name="document-text"
                      size={20}
                      color={Colors.sacred.saffron}
                    />
                    <Text style={styles.notesSectionTitle}>My Notes</Text>
                  </View>
                </View>
                <TextInput
                  style={styles.notesInput}
                  placeholder="Add your personal notes, observations, or modifications..."
                  placeholderTextColor={Colors.neutral[400]}
                  multiline
                  numberOfLines={4}
                  value={userNotes[selectedRemedy.id] || ""}
                  onChangeText={(text) => saveNote(selectedRemedy.id, text)}
                  textAlignVertical="top"
                />
              </View>

              {/* Action Buttons */}
              <View style={styles.modalActionButtons}>
                <TouchableOpacity
                  style={styles.modalActionButtonOutline}
                  onPress={() => openReminderModal(selectedRemedy)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="alarm-outline"
                    size={20}
                    color={Colors.sacred.saffron}
                  />
                  <Text style={styles.modalActionButtonOutlineText}>
                    Set Reminder
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.modalActionButtonOutline}
                  onPress={() => shareRemedy(selectedRemedy)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="share-social-outline"
                    size={20}
                    color={Colors.sacred.saffron}
                  />
                  <Text style={styles.modalActionButtonOutlineText}>
                    Share Recipe
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={[
                  styles.modalActionButtonFilled,
                  triedRemedies.includes(selectedRemedy.id) &&
                    styles.modalActionButtonTried,
                ]}
                onPress={() => {
                  markAsTried(selectedRemedy.id);
                  setModalVisible(false);
                }}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={
                    triedRemedies.includes(selectedRemedy.id)
                      ? "checkmark-circle"
                      : "rocket"
                  }
                  size={22}
                  color={Colors.white}
                />
                <Text style={styles.modalActionButtonFilledText}>
                  {triedRemedies.includes(selectedRemedy.id)
                    ? "Marked as Tried ✓"
                    : "Start This Remedy"}
                </Text>
              </TouchableOpacity>

              <View style={{ height: 40 }} />
            </ScrollView>
          )}
        </SafeAreaView>
      </Modal>

      {/* Filter Modal */}
      <Modal
        visible={filterModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer} edges={["top"]}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              onPress={() => setFilterModalVisible(false)}
              style={styles.closeButton}
            >
              <Ionicons name="close" size={28} color={Colors.neutral[900]} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Filter Remedies</Text>
            <TouchableOpacity
              onPress={() => {
                setSelectedDoshas([]);
                setSelectedDifficulty([]);
              }}
            >
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.filterContent}>
            {/* Dosha Filter */}
            <View style={styles.filterSection}>
              <Text style={styles.filterTitle}>Dosha Balance</Text>
              <View style={styles.filterOptions}>
                {["Vata", "Pitta", "Kapha"].map((dosha) => (
                  <TouchableOpacity
                    key={dosha}
                    style={[
                      styles.filterOption,
                      selectedDoshas.includes(dosha) &&
                        styles.filterOptionActive,
                    ]}
                    onPress={() =>
                      setSelectedDoshas((prev) =>
                        prev.includes(dosha)
                          ? prev.filter((d) => d !== dosha)
                          : [...prev, dosha]
                      )
                    }
                  >
                    <Text
                      style={[
                        styles.filterOptionText,
                        selectedDoshas.includes(dosha) &&
                          styles.filterOptionTextActive,
                      ]}
                    >
                      {dosha}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Difficulty Filter */}
            <View style={styles.filterSection}>
              <Text style={styles.filterTitle}>Difficulty Level</Text>
              <View style={styles.filterOptions}>
                {["Easy", "Medium", "Advanced"].map((diff) => (
                  <TouchableOpacity
                    key={diff}
                    style={[
                      styles.filterOption,
                      selectedDifficulty.includes(diff) &&
                        styles.filterOptionActive,
                    ]}
                    onPress={() =>
                      setSelectedDifficulty((prev) =>
                        prev.includes(diff)
                          ? prev.filter((d) => d !== diff)
                          : [...prev, diff]
                      )
                    }
                  >
                    <Text
                      style={[
                        styles.filterOptionText,
                        selectedDifficulty.includes(diff) &&
                          styles.filterOptionTextActive,
                      ]}
                    >
                      {diff}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Active Filters Summary */}
            {(selectedDoshas.length > 0 || selectedDifficulty.length > 0) && (
              <View style={styles.filterSummary}>
                <Text style={styles.filterSummaryTitle}>Active Filters:</Text>
                <View style={styles.activeFilters}>
                  {selectedDoshas.map((dosha) => (
                    <View key={dosha} style={styles.activeFilterTag}>
                      <Text style={styles.activeFilterText}>{dosha}</Text>
                      <TouchableOpacity
                        onPress={() =>
                          setSelectedDoshas((prev) =>
                            prev.filter((d) => d !== dosha)
                          )
                        }
                      >
                        <Ionicons
                          name="close-circle"
                          size={18}
                          color={Colors.neutral[600]}
                        />
                      </TouchableOpacity>
                    </View>
                  ))}
                  {selectedDifficulty.map((diff) => (
                    <View key={diff} style={styles.activeFilterTag}>
                      <Text style={styles.activeFilterText}>{diff}</Text>
                      <TouchableOpacity
                        onPress={() =>
                          setSelectedDifficulty((prev) =>
                            prev.filter((d) => d !== diff)
                          )
                        }
                      >
                        <Ionicons
                          name="close-circle"
                          size={18}
                          color={Colors.neutral[600]}
                        />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </ScrollView>

          <View style={styles.filterFooter}>
            <TouchableOpacity
              style={styles.applyButton}
              onPress={() => setFilterModalVisible(false)}
            >
              <Text style={styles.applyButtonText}>
                Apply Filters ({filteredAndSortedRemedies.length} results)
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>

      {/* Reminder Modal */}
      <Modal
        visible={reminderModalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setReminderModalVisible(false)}
      >
        <View style={styles.reminderModalOverlay}>
          <View style={styles.reminderModalContent}>
            <View style={styles.reminderModalHeader}>
              <Ionicons name="alarm" size={32} color={Colors.sacred.saffron} />
              <Text style={styles.reminderModalTitle}>Set Reminder</Text>
            </View>

            {selectedReminderRemedy && (
              <Text style={styles.reminderModalSubtitle}>
                {selectedReminderRemedy.title}
              </Text>
            )}

            <Text style={styles.reminderModalDescription}>
              Get notified at the best time to prepare this remedy.
            </Text>

            <View style={styles.reminderOptions}>
              <TouchableOpacity
                style={styles.reminderOption}
                onPress={() => {
                  // Set morning reminder logic
                  setReminderModalVisible(false);
                }}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="sunny"
                  size={24}
                  color={Colors.sacred.saffron}
                />
                <Text style={styles.reminderOptionText}>Morning</Text>
                <Text style={styles.reminderOptionTime}>8:00 AM</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.reminderOption}
                onPress={() => {
                  // Set afternoon reminder logic
                  setReminderModalVisible(false);
                }}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="partly-sunny"
                  size={24}
                  color={Colors.sacred.saffron}
                />
                <Text style={styles.reminderOptionText}>Afternoon</Text>
                <Text style={styles.reminderOptionTime}>2:00 PM</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.reminderOption}
                onPress={() => {
                  // Set evening reminder logic
                  setReminderModalVisible(false);
                }}
                activeOpacity={0.7}
              >
                <Ionicons name="moon" size={24} color={Colors.sacred.saffron} />
                <Text style={styles.reminderOptionText}>Evening</Text>
                <Text style={styles.reminderOptionTime}>7:00 PM</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.reminderModalClose}
              onPress={() => setReminderModalVisible(false)}
              activeOpacity={0.7}
            >
              <Text style={styles.reminderModalCloseText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral[50],
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.white,
    borderBottomWidth: 0,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  headerActions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: Colors.neutral[200],
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  iconButtonActive: {
    backgroundColor: Colors.sacred.saffron,
    borderColor: Colors.sacred.saffron,
  },
  filterBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.sacred.vermillion,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: Colors.white,
  },
  filterBadgeText: {
    fontSize: 11,
    fontWeight: "bold",
    color: Colors.white,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: Colors.neutral[900],
    marginBottom: Spacing.xs,
    letterSpacing: -0.5,
  },
  subtitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  statsItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  statsDivider: {
    width: 1,
    height: 14,
    backgroundColor: Colors.neutral[300],
  },
  subtitle: {
    fontSize: 13,
    color: Colors.neutral[600],
    fontWeight: "600",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: Colors.neutral[200],
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: Spacing.md,
    fontSize: FontSize.md,
    color: Colors.neutral[900],
  },
  categoriesContainer: {
    marginBottom: Spacing.md,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  categoryButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.neutral[200],
    minWidth: 80,
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  categoryButtonActive: {
    backgroundColor: Colors.sacred.saffron,
    borderColor: Colors.sacred.saffron,
    ...Platform.select({
      ios: {
        shadowColor: Colors.sacred.saffron,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[700],
  },
  categoryTextActive: {
    color: Colors.white,
    fontWeight: "700",
  },
  sortContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    gap: Spacing.sm,
  },
  sortLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[700],
  },
  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.neutral[200],
    marginRight: Spacing.sm,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  sortButtonActive: {
    backgroundColor: Colors.sacred.saffron,
    borderColor: Colors.sacred.saffron,
    ...Platform.select({
      ios: {
        shadowColor: Colors.sacred.saffron,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  sortButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.neutral[600],
  },
  sortButtonTextActive: {
    color: Colors.white,
    fontWeight: "700",
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
    justifyContent: "space-between",
  },
  remedyCardCompact: {
    width: (width - Spacing.lg * 3) / 2,
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.neutral[100],
    minHeight: 180,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.sm + 2,
  },
  iconContainerCompact: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  favoriteButton: {
    padding: 6,
    borderRadius: 16,
    backgroundColor: Colors.white,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  remedyTitleCompact: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.neutral[900],
    marginBottom: 4,
    lineHeight: 20,
  },
  remedyCategoryCompact: {
    fontSize: 12,
    color: Colors.sacred.saffron,
    fontWeight: "600",
    marginBottom: Spacing.sm,
  },
  cardMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.xs + 2,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.neutral[900],
  },
  ratingTextLarge: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.neutral[900],
  },
  usageCount: {
    fontSize: 12,
    color: Colors.neutral[500],
    marginLeft: 4,
  },
  metaItemCompact: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  metaTextCompact: {
    fontSize: 12,
    color: Colors.neutral[600],
  },
  difficultyBadge: {
    backgroundColor: Colors.vata[100],
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: 10,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: Colors.vata[200],
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: "700",
    color: Colors.vata[700],
    letterSpacing: 0.2,
  },
  remedyCard: {
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.neutral[100],
    backgroundColor: Colors.white,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  remedyHeader: {
    flexDirection: "row",
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  remedyTitleContainer: {
    flex: 1,
    justifyContent: "center",
  },
  remedyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral[900],
    marginBottom: Spacing.xs,
  },
  remedyCategory: {
    fontSize: 13,
    color: Colors.sacred.saffron,
    fontWeight: "600",
  },
  remedyDescription: {
    fontSize: FontSize.md,
    color: Colors.neutral[700],
    lineHeight: 22,
    marginBottom: Spacing.md,
  },
  metaContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
    marginBottom: Spacing.md,
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.neutral[100],
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    color: Colors.neutral[600],
  },
  ingredientsContainer: {
    paddingTop: Spacing.md,
  },
  ingredientsTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[900],
    marginBottom: Spacing.sm,
  },
  ingredientsList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  ingredientTag: {
    backgroundColor: Colors.vata[50],
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 16,
  },
  ingredientText: {
    fontSize: 13,
    color: Colors.vata[700],
    fontWeight: "500",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.xl * 3,
    paddingHorizontal: Spacing.xl,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.vata[50],
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.lg,
    borderWidth: 3,
    borderColor: Colors.vata[100],
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.neutral[800],
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  emptySubtext: {
    fontSize: 15,
    color: Colors.neutral[500],
    textAlign: "center",
    lineHeight: 22,
  },
  clearFiltersButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    backgroundColor: Colors.sacred.saffron,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: 24,
    marginTop: Spacing.xl,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  clearFiltersText: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.white,
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  closeButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  modalContent: {
    flex: 1,
  },
  heroSection: {
    alignItems: "center",
    padding: Spacing.xl,
    backgroundColor: Colors.neutral[50],
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.xs,
    textAlign: "center",
  },
  heroCategory: {
    fontSize: 16,
    color: Colors.vata[600],
    fontWeight: "500",
    marginBottom: Spacing.lg,
  },
  heroMeta: {
    flexDirection: "row",
    gap: Spacing.lg,
  },
  heroMetaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  heroMetaText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[700],
  },
  section: {
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[100],
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.md,
  },
  sectionText: {
    fontSize: FontSize.md,
    color: Colors.neutral[700],
    lineHeight: 22,
  },
  infoGrid: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  infoItem: {
    flex: 1,
    backgroundColor: Colors.neutral[50],
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    gap: Spacing.xs,
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.neutral[600],
    marginTop: Spacing.xs,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[900],
  },
  doshaContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  doshaTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Colors.vata[50],
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
  },
  doshaTagText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.vata[700],
  },
  ingredientsListModal: {
    gap: Spacing.sm,
  },
  ingredientItemModal: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  ingredientBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.vata[600],
  },
  ingredientTextModal: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.neutral[700],
  },
  stepItem: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.vata[600],
    justifyContent: "center",
    alignItems: "center",
  },
  stepNumberText: {
    fontSize: 14,
    fontWeight: "bold",
    color: Colors.white,
  },
  stepText: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.neutral[700],
    lineHeight: 22,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.md,
    marginBottom: Spacing.sm,
  },
  benefitText: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.neutral[700],
    lineHeight: 22,
  },
  warningSection: {
    backgroundColor: "#FFF9F0",
  },
  warningSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  sectionTitleWarning: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#E53E3E",
  },
  precautionItem: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  precautionBullet: {
    fontSize: 16,
    color: "#E53E3E",
    fontWeight: "bold",
  },
  precautionText: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.neutral[700],
    lineHeight: 22,
  },
  // Filter Modal Styles
  filterContent: {
    flex: 1,
    padding: Spacing.lg,
  },
  filterSection: {
    marginBottom: Spacing.xl,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.neutral[900],
    marginBottom: Spacing.md,
  },
  filterOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  filterOption: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
  },
  filterOptionActive: {
    backgroundColor: Colors.vata[600],
    borderColor: Colors.vata[600],
  },
  filterOptionText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.neutral[700],
  },
  filterOptionTextActive: {
    color: Colors.white,
  },
  filterSummary: {
    padding: Spacing.lg,
    backgroundColor: Colors.neutral[50],
    borderRadius: BorderRadius.lg,
  },
  filterSummaryTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[900],
    marginBottom: Spacing.sm,
  },
  activeFilters: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  activeFilterTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    backgroundColor: Colors.white,
    paddingLeft: Spacing.md,
    paddingRight: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
  },
  activeFilterText: {
    fontSize: 13,
    fontWeight: "500",
    color: Colors.neutral[700],
  },
  filterFooter: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[200],
    backgroundColor: Colors.white,
  },
  applyButton: {
    backgroundColor: Colors.sacred.saffron,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: "center",
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.white,
  },
  resetText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.vata[600],
  },
  // Try It Button (Compact Cards)
  tryItButton: {
    position: "absolute",
    bottom: Spacing.sm + 2,
    right: Spacing.sm + 2,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.sacred.saffron,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 0,
    ...Platform.select({
      ios: {
        shadowColor: Colors.sacred.saffron,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  tryItText: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.white,
    letterSpacing: 0.2,
  },
  // Action Buttons Container (List Cards)
  actionButtonsContainer: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[200],
  },
  actionButtonSecondary: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.sacred.saffron,
  },
  actionButtonTextSecondary: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.sacred.saffron,
  },
  actionButtonPrimary: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.sacred.saffron,
    ...Platform.select({
      ios: {
        shadowColor: Colors.sacred.saffron,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  actionButtonTextPrimary: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.white,
  },
  actionButtonTried: {
    backgroundColor: Colors.vata[600],
  },
  // Quick Filters
  quickFiltersContainer: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    marginTop: Spacing.xs,
  },
  quickFiltersContent: {
    paddingRight: Spacing.lg,
  },
  quickFilterChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    marginRight: Spacing.sm,
    borderRadius: 16,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.neutral[300],
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  quickFilterChipActive: {
    backgroundColor: Colors.sacred.saffron,
    borderColor: Colors.sacred.saffron,
    ...Platform.select({
      ios: {
        shadowColor: Colors.sacred.saffron,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  quickFilterText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.neutral[600],
  },
  quickFilterTextActive: {
    color: Colors.white,
  },
  // Notes Section
  notesSection: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    padding: Spacing.lg,
    backgroundColor: Colors.neutral[50],
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
  },
  notesSectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  sectionHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  notesSectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.neutral[900],
  },
  notesInput: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: 14,
    color: Colors.neutral[800],
    minHeight: 100,
    borderWidth: 1,
    borderColor: Colors.neutral[300],
  },
  // Modal Action Buttons
  modalActionButtons: {
    flexDirection: "row",
    gap: Spacing.md,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
  },
  modalActionButtonOutline: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderColor: Colors.sacred.saffron,
  },
  modalActionButtonOutlineText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.sacred.saffron,
  },
  modalActionButtonFilled: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    paddingVertical: Spacing.md + 2,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.sacred.saffron,
    ...Platform.select({
      ios: {
        shadowColor: Colors.sacred.saffron,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  modalActionButtonFilledText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
  },
  modalActionButtonTried: {
    backgroundColor: Colors.vata[600],
    ...Platform.select({
      ios: {
        shadowColor: Colors.vata[600],
      },
    }),
  },
  // Reminder Modal
  reminderModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  reminderModalContent: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    width: "100%",
    maxWidth: 400,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  reminderModalHeader: {
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  reminderModalTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.neutral[900],
    marginTop: Spacing.sm,
  },
  reminderModalSubtitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.sacred.saffron,
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  reminderModalDescription: {
    fontSize: 14,
    color: Colors.neutral[600],
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  reminderOptions: {
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  reminderOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    backgroundColor: Colors.neutral[50],
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.neutral[200],
  },
  reminderOptionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: Colors.neutral[800],
    marginLeft: Spacing.md,
  },
  reminderOptionTime: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.neutral[500],
  },
  reminderModalClose: {
    padding: Spacing.md,
    alignItems: "center",
  },
  reminderModalCloseText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.neutral[600],
  },
  // Tried Badge
  triedBadge: {
    position: "absolute",
    top: Spacing.sm,
    left: Spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: Colors.vata[600],
    paddingHorizontal: Spacing.xs + 2,
    paddingVertical: 3,
    borderRadius: 10,
    ...Platform.select({
      ios: {
        shadowColor: Colors.vata[600],
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.25,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  triedBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: Colors.white,
  },
});
