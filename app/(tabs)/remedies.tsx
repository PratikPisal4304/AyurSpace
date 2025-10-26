// @ts-nocheck
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Dimensions,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useRouter } from "expo-router";
import { DesignTokens } from "@/constants/DesignTokens";
import CustomDrawer from "@/components/common/CustomDrawer";

const REMEDIES = [
  {
    id: "1",
    title: "Immunity Booster",
    category: "General Health",
    ingredients: ["Tulsi", "Ginger", "Turmeric", "Honey"],
    description: "Strengthen immune system naturally",
    icon: "shield-checkmark",
    difficulty: "Easy",
    duration: "5 mins",
    rating: 4.8,
  },
  {
    id: "2",
    title: "Digestive Tea",
    category: "Digestion",
    ingredients: ["Cumin", "Coriander", "Fennel", "Mint"],
    description: "Improve digestion and reduce bloating",
    icon: "nutrition",
    difficulty: "Easy",
    duration: "10 mins",
    rating: 4.6,
  },
  {
    id: "3",
    title: "Stress Relief",
    category: "Mental Health",
    ingredients: ["Ashwagandha", "Milk", "Cardamom"],
    description: "Reduce stress and promote better sleep",
    icon: "moon",
    difficulty: "Medium",
    duration: "8 mins",
    rating: 4.7,
  },
  {
    id: "4",
    title: "Joint Pain Relief",
    category: "Pain Relief",
    ingredients: ["Turmeric", "Ginger", "Black Pepper"],
    description: "Natural remedy for joint pain",
    icon: "accessibility",
    difficulty: "Medium",
    duration: "15 mins",
    rating: 4.5,
  },
  {
    id: "5",
    title: "Hair Growth Oil",
    category: "Beauty",
    ingredients: ["Curry Leaves", "Coconut Oil", "Fenugreek"],
    description: "Promote healthy hair growth",
    icon: "cut",
    difficulty: "Hard",
    duration: "30 mins",
    rating: 4.9,
  },
  {
    id: "6",
    title: "Skin Glow Pack",
    category: "Beauty",
    ingredients: ["Turmeric", "Yogurt", "Honey", "Rose Water"],
    description: "Natural face pack for glowing skin",
    icon: "sparkles",
    difficulty: "Easy",
    duration: "20 mins",
    rating: 4.7,
  },
  {
    id: "7",
    title: "Cold & Cough Relief",
    category: "General Health",
    ingredients: ["Ginger", "Tulsi", "Black Pepper", "Honey"],
    description: "Natural remedy for cough and cold symptoms",
    icon: "medkit",
    difficulty: "Easy",
    duration: "12 mins",
    rating: 4.8,
  },
  {
    id: "8",
    title: "Headache Relief Oil",
    category: "Pain Relief",
    ingredients: ["Peppermint Oil", "Eucalyptus", "Coconut Oil"],
    description: "Soothing oil for tension headaches",
    icon: "fitness-outline",
    difficulty: "Easy",
    duration: "5 mins",
    rating: 4.4,
  },
  {
    id: "9",
    title: "Sleep Aid Tea",
    category: "Mental Health",
    ingredients: ["Chamomile", "Lavender", "Valerian Root", "Honey"],
    description: "Promote deep, restful sleep naturally",
    icon: "bed-outline",
    difficulty: "Easy",
    duration: "8 mins",
    rating: 4.6,
  },
  {
    id: "10",
    title: "Acne Treatment",
    category: "Beauty",
    ingredients: ["Neem", "Tea Tree Oil", "Aloe Vera", "Sandalwood"],
    description: "Clear acne and prevent breakouts",
    icon: "water-outline",
    difficulty: "Medium",
    duration: "15 mins",
    rating: 4.7,
  },
  {
    id: "11",
    title: "Constipation Relief",
    category: "Digestion",
    ingredients: ["Triphala", "Warm Water", "Psyllium Husk"],
    description: "Natural laxative for digestive health",
    icon: "body-outline",
    difficulty: "Easy",
    duration: "5 mins",
    rating: 4.5,
  },
  {
    id: "12",
    title: "Energy Booster",
    category: "General Health",
    ingredients: ["Dates", "Almonds", "Walnuts", "Honey"],
    description: "Natural energy balls for instant vitality",
    icon: "flash",
    difficulty: "Medium",
    duration: "20 mins",
    rating: 4.9,
  },
  {
    id: "13",
    title: "Anxiety Relief",
    category: "Mental Health",
    ingredients: ["Brahmi", "Shankhpushpi", "Jatamansi", "Milk"],
    description: "Calm anxiety and reduce nervousness",
    icon: "heart-outline",
    difficulty: "Medium",
    duration: "10 mins",
    rating: 4.6,
  },
  {
    id: "14",
    title: "Anti-Aging Serum",
    category: "Beauty",
    ingredients: ["Rosehip Oil", "Vitamin E", "Saffron", "Almond Oil"],
    description: "Reduce wrinkles and fine lines naturally",
    icon: "time-outline",
    difficulty: "Medium",
    duration: "25 mins",
    rating: 4.8,
  },
  {
    id: "15",
    title: "Acid Reflux Relief",
    category: "Digestion",
    ingredients: ["Jeera", "Ajwain", "Rock Salt", "Warm Water"],
    description: "Soothe heartburn and acid reflux",
    icon: "flame-outline",
    difficulty: "Easy",
    duration: "7 mins",
    rating: 4.4,
  },
  {
    id: "16",
    title: "Muscle Pain Relief",
    category: "Pain Relief",
    ingredients: ["Camphor", "Menthol", "Clove Oil", "Eucalyptus"],
    description: "Relieve sore muscles and inflammation",
    icon: "barbell-outline",
    difficulty: "Medium",
    duration: "15 mins",
    rating: 4.7,
  },
  {
    id: "17",
    title: "Memory Booster",
    category: "Mental Health",
    ingredients: ["Brahmi", "Shankhpushpi", "Almonds", "Ghee"],
    description: "Enhance memory and cognitive function",
    icon: "bulb-outline",
    difficulty: "Hard",
    duration: "30 mins",
    rating: 4.8,
  },
  {
    id: "18",
    title: "Dark Circle Remedy",
    category: "Beauty",
    ingredients: ["Cucumber", "Rose Water", "Almond Oil", "Vitamin E"],
    description: "Reduce dark circles and eye bags",
    icon: "eye-outline",
    difficulty: "Easy",
    duration: "10 mins",
    rating: 4.5,
  },
  {
    id: "19",
    title: "Blood Purifier",
    category: "General Health",
    ingredients: ["Neem", "Turmeric", "Amla", "Giloy"],
    description: "Detoxify blood and improve skin health",
    icon: "water",
    difficulty: "Medium",
    duration: "15 mins",
    rating: 4.7,
  },
  {
    id: "20",
    title: "Gas Relief Drink",
    category: "Digestion",
    ingredients: ["Hing", "Ginger", "Lemon", "Rock Salt"],
    description: "Quick relief from bloating and gas",
    icon: "balloon-outline",
    difficulty: "Easy",
    duration: "5 mins",
    rating: 4.3,
  },
  {
    id: "21",
    title: "Toothache Relief",
    category: "Pain Relief",
    ingredients: ["Clove Oil", "Salt", "Turmeric", "Garlic"],
    description: "Natural pain relief for tooth pain",
    icon: "happy-outline",
    difficulty: "Easy",
    duration: "3 mins",
    rating: 4.6,
  },
  {
    id: "22",
    title: "Depression Relief",
    category: "Mental Health",
    ingredients: ["St. John's Wort", "Saffron", "Cardamom", "Milk"],
    description: "Natural mood enhancer and antidepressant",
    icon: "sunny-outline",
    difficulty: "Medium",
    duration: "12 mins",
    rating: 4.5,
  },
  {
    id: "23",
    title: "Lip Care Balm",
    category: "Beauty",
    ingredients: ["Beeswax", "Coconut Oil", "Shea Butter", "Vitamin E"],
    description: "Heal chapped lips naturally",
    icon: "chatbubble-ellipses-outline",
    difficulty: "Hard",
    duration: "35 mins",
    rating: 4.8,
  },
  {
    id: "24",
    title: "Liver Detox",
    category: "General Health",
    ingredients: ["Dandelion Root", "Milk Thistle", "Turmeric", "Lemon"],
    description: "Cleanse and support liver function",
    icon: "leaf",
    difficulty: "Medium",
    duration: "10 mins",
    rating: 4.6,
  },
  {
    id: "25",
    title: "Nausea Relief",
    category: "Digestion",
    ingredients: ["Ginger", "Lemon", "Mint", "Cardamom"],
    description: "Soothe upset stomach and nausea",
    icon: "medical-outline",
    difficulty: "Easy",
    duration: "6 mins",
    rating: 4.5,
  },
  {
    id: "26",
    title: "Back Pain Oil",
    category: "Pain Relief",
    ingredients: [
      "Wintergreen Oil",
      "Ginger Oil",
      "Black Pepper",
      "Sesame Oil",
    ],
    description: "Relief for lower back pain",
    icon: "body",
    difficulty: "Medium",
    duration: "18 mins",
    rating: 4.7,
  },
  {
    id: "27",
    title: "Focus & Concentration",
    category: "Mental Health",
    ingredients: ["Gotu Kola", "Bacopa", "Green Tea", "Honey"],
    description: "Enhance focus and mental clarity",
    icon: "telescope-outline",
    difficulty: "Easy",
    duration: "8 mins",
    rating: 4.6,
  },
  {
    id: "28",
    title: "Nail Strengthener",
    category: "Beauty",
    ingredients: ["Biotin", "Castor Oil", "Lemon Juice", "Garlic"],
    description: "Strengthen brittle nails naturally",
    icon: "hand-left-outline",
    difficulty: "Easy",
    duration: "10 mins",
    rating: 4.4,
  },
  {
    id: "29",
    title: "Weight Loss Tea",
    category: "General Health",
    ingredients: ["Green Tea", "Cinnamon", "Honey", "Lemon"],
    description: "Boost metabolism and aid weight loss",
    icon: "speedometer-outline",
    difficulty: "Easy",
    duration: "7 mins",
    rating: 4.7,
  },
  {
    id: "30",
    title: "Hemorrhoid Relief",
    category: "Digestion",
    ingredients: ["Witch Hazel", "Aloe Vera", "Coconut Oil", "Turmeric"],
    description: "Soothe and heal hemorrhoids",
    icon: "fitness",
    difficulty: "Medium",
    duration: "12 mins",
    rating: 4.5,
  },
  {
    id: "31",
    title: "Menstrual Cramp Relief",
    category: "Pain Relief",
    ingredients: ["Fenugreek", "Ginger", "Cinnamon", "Jaggery"],
    description: "Natural relief for period pain",
    icon: "calendar-outline",
    difficulty: "Easy",
    duration: "10 mins",
    rating: 4.8,
  },
  {
    id: "32",
    title: "Insomnia Treatment",
    category: "Mental Health",
    ingredients: ["Valerian Root", "Nutmeg", "Saffron", "Warm Milk"],
    description: "Combat chronic sleeplessness",
    icon: "moon-outline",
    difficulty: "Medium",
    duration: "15 mins",
    rating: 4.7,
  },
  {
    id: "33",
    title: "Anti-Dandruff Oil",
    category: "Beauty",
    ingredients: ["Neem Oil", "Tea Tree", "Coconut Oil", "Lemon"],
    description: "Eliminate dandruff and scalp issues",
    icon: "snow-outline",
    difficulty: "Medium",
    duration: "25 mins",
    rating: 4.6,
  },
  {
    id: "34",
    title: "Fever Reducer",
    category: "General Health",
    ingredients: ["Tulsi", "Black Pepper", "Ginger", "Cinnamon"],
    description: "Natural fever relief and immune support",
    icon: "thermometer-outline",
    difficulty: "Easy",
    duration: "8 mins",
    rating: 4.5,
  },
  {
    id: "35",
    title: "Indigestion Relief",
    category: "Digestion",
    ingredients: ["Ajwain", "Jeera", "Hing", "Lemon"],
    description: "Quick relief from indigestion",
    icon: "restaurant-outline",
    difficulty: "Easy",
    duration: "5 mins",
    rating: 4.4,
  },
  {
    id: "36",
    title: "Arthritis Relief",
    category: "Pain Relief",
    ingredients: ["Turmeric", "Ginger", "Boswellia", "Garlic"],
    description: "Reduce arthritis inflammation and pain",
    icon: "hand-right-outline",
    difficulty: "Hard",
    duration: "30 mins",
    rating: 4.8,
  },
  {
    id: "37",
    title: "Mood Stabilizer",
    category: "Mental Health",
    ingredients: ["Ashwagandha", "Holy Basil", "Brahmi", "Ghee"],
    description: "Balance emotions and mood swings",
    icon: "heart-circle-outline",
    difficulty: "Medium",
    duration: "12 mins",
    rating: 4.6,
  },
  {
    id: "38",
    title: "Stretch Mark Cream",
    category: "Beauty",
    ingredients: ["Cocoa Butter", "Vitamin E", "Aloe Vera", "Olive Oil"],
    description: "Reduce appearance of stretch marks",
    icon: "bandage-outline",
    difficulty: "Medium",
    duration: "20 mins",
    rating: 4.7,
  },
  {
    id: "39",
    title: "Kidney Stone Relief",
    category: "General Health",
    ingredients: ["Lemon Juice", "Apple Cider Vinegar", "Basil", "Water"],
    description: "Help dissolve kidney stones naturally",
    icon: "shield-outline",
    difficulty: "Easy",
    duration: "5 mins",
    rating: 4.5,
  },
  {
    id: "40",
    title: "Diarrhea Relief",
    category: "Digestion",
    ingredients: ["Pomegranate", "Cumin", "Yogurt", "Rock Salt"],
    description: "Stop diarrhea and restore gut health",
    icon: "medkit-outline",
    difficulty: "Easy",
    duration: "8 mins",
    rating: 4.4,
  },
];

const CATEGORIES = [
  { id: "all", label: "All", icon: "apps" },
  { id: "general", label: "General Health", icon: "shield-checkmark" },
  { id: "digestion", label: "Digestion", icon: "nutrition" },
  { id: "mental", label: "Mental Health", icon: "moon" },
  { id: "pain", label: "Pain Relief", icon: "accessibility" },
  { id: "beauty", label: "Beauty", icon: "sparkles" },
];

export default function RemediesScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [bookmarkedRemedies, setBookmarkedRemedies] = useState([]);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(-320)).current;

  useEffect(() => {
    if (drawerVisible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -320,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [drawerVisible]);

  const filteredRemedies = REMEDIES.filter((remedy) => {
    const matchesSearch =
      remedy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      remedy.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      remedy.ingredients.some((ing) =>
        ing.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesCategory =
      selectedCategory === "all" ||
      remedy.category.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  const toggleBookmark = (remedyId) => {
    setBookmarkedRemedies((prev) =>
      prev.includes(remedyId)
        ? prev.filter((id) => id !== remedyId)
        : [...prev, remedyId]
    );
  };

  const getDifficultyColor = (difficulty) => {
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

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>{t("remedies.title")}</Text>
          <Text style={styles.headerSubtitle}>
            {filteredRemedies.length} {t("remedies.remedies")}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setDrawerVisible(true)}
        >
          <Ionicons
            name="menu"
            size={28}
            color={DesignTokens.colors.text.primary}
          />
        </TouchableOpacity>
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
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryPill,
                selectedCategory === category.id && styles.categoryPillActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Ionicons
                name={category.icon}
                size={16}
                color={
                  selectedCategory === category.id
                    ? DesignTokens.colors.background.default
                    : DesignTokens.colors.text.secondary
                }
                style={{ marginRight: 6 }}
              />
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.categoryTextActive,
                ]}
              >
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.remediesContainer}>
          {filteredRemedies.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons
                name="flask-outline"
                size={64}
                color={DesignTokens.colors.text.tertiary}
              />
              <Text style={styles.emptyTitle}>{t("remedies.noResults")}</Text>
              <Text style={styles.emptySubtitle}>
                {t("remedies.noResultsSubtitle")}
              </Text>
            </View>
          ) : (
            filteredRemedies.map((remedy) => (
              <TouchableOpacity
                key={remedy.id}
                style={styles.remedyCard}
                activeOpacity={0.7}
                onPress={() => router.push(`/remedy-detail?id=${remedy.id}`)}
              >
                <View style={styles.remedyHeader}>
                  <View
                    style={[
                      styles.remedyIconContainer,
                      { backgroundColor: DesignTokens.colors.primary[50] },
                    ]}
                  >
                    <Ionicons
                      name={remedy.icon}
                      size={24}
                      color={DesignTokens.colors.primary[500]}
                    />
                  </View>
                  <View style={styles.remedyHeaderContent}>
                    <Text style={styles.remedyTitle} numberOfLines={1}>
                      {remedy.title}
                    </Text>
                    <Text style={styles.remedyCategory}>{remedy.category}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => toggleBookmark(remedy.id)}
                    style={styles.bookmarkButton}
                  >
                    <Ionicons
                      name={
                        bookmarkedRemedies.includes(remedy.id)
                          ? "bookmark"
                          : "bookmark-outline"
                      }
                      size={22}
                      color={
                        bookmarkedRemedies.includes(remedy.id)
                          ? DesignTokens.colors.primary[500]
                          : DesignTokens.colors.text.tertiary
                      }
                    />
                  </TouchableOpacity>
                </View>

                <Text style={styles.remedyDescription} numberOfLines={2}>
                  {remedy.description}
                </Text>

                <View style={styles.ingredientsContainer}>
                  <Ionicons
                    name="leaf-outline"
                    size={14}
                    color={DesignTokens.colors.text.secondary}
                  />
                  <Text style={styles.ingredientsText} numberOfLines={1}>
                    {remedy.ingredients.join(", ")}
                  </Text>
                </View>

                <View style={styles.remedyFooter}>
                  <View style={styles.remedyMetadata}>
                    <View style={styles.metadataItem}>
                      <Ionicons
                        name="time-outline"
                        size={14}
                        color={DesignTokens.colors.text.secondary}
                      />
                      <Text style={styles.metadataText}>{remedy.duration}</Text>
                    </View>
                    <View
                      style={[
                        styles.difficultyBadge,
                        {
                          backgroundColor:
                            getDifficultyColor(remedy.difficulty) + "15",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.difficultyText,
                          { color: getDifficultyColor(remedy.difficulty) },
                        ]}
                      >
                        {remedy.difficulty}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.ratingContainer}>
                    <Ionicons
                      name="star"
                      size={14}
                      color={DesignTokens.colors.warning[500]}
                    />
                    <Text style={styles.ratingText}>{remedy.rating}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>

        <View style={{ height: DesignTokens.spacing.xxxl }} />
      </ScrollView>

      <Modal
        visible={drawerVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setDrawerVisible(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            flexDirection: "row",
          }}
        >
          <TouchableOpacity
            style={{ flex: 1 }}
            activeOpacity={1}
            onPress={() => setDrawerVisible(false)}
          />
          <Animated.View
            style={{
              width: "80%",
              maxWidth: 320,
              backgroundColor: "#fff",
              height: "100%",
              transform: [{ translateX: slideAnim }],
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
            }}
          >
            <CustomDrawer onClose={() => setDrawerVisible(false)} />
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DesignTokens.colors.background.secondary,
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
  },
  headerContent: { flex: 1 },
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
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: DesignTokens.radius.base,
    backgroundColor: DesignTokens.colors.background.secondary,
    alignItems: "center",
    justifyContent: "center",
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
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: DesignTokens.spacing.md,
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
  remediesContainer: { gap: DesignTokens.spacing.md },
  remedyCard: {
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.lg,
    ...DesignTokens.elevation.sm,
  },
  remedyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: DesignTokens.spacing.md,
  },
  remedyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: DesignTokens.radius.base,
    alignItems: "center",
    justifyContent: "center",
    marginRight: DesignTokens.spacing.md,
  },
  remedyHeaderContent: { flex: 1 },
  remedyTitle: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: 4,
  },
  remedyCategory: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.secondary,
  },
  bookmarkButton: { padding: DesignTokens.spacing.xs },
  remedyDescription: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    lineHeight: 20,
    marginBottom: DesignTokens.spacing.sm,
  },
  ingredientsContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: DesignTokens.colors.secondary[50],
    paddingHorizontal: DesignTokens.spacing.sm,
    paddingVertical: DesignTokens.spacing.xs,
    borderRadius: DesignTokens.spacing.base,
    marginBottom: DesignTokens.spacing.md,
    gap: 6,
  },
  ingredientsText: {
    flex: 1,
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.secondary,
  },
  remedyFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  remedyMetadata: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.md,
  },
  metadataItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  metadataText: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.secondary,
  },
  difficultyBadge: {
    paddingHorizontal: DesignTokens.spacing.sm,
    paddingVertical: 4,
    borderRadius: DesignTokens.radius.base,
  },
  difficultyText: {
    fontSize: DesignTokens.typography.size.xs,
    fontWeight: "600",
  },
  ratingContainer: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingText: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
  },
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
