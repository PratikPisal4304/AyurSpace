import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  Image,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize, BorderRadius } from "@/constants/Colors";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

const quickStats = [
  { label: "Plants", value: "150+", icon: "leaf", color: Colors.pitta[500] },
  {
    label: "Remedies",
    value: "200+",
    icon: "medical",
    color: Colors.sacred.saffron,
  },
  { label: "Articles", value: "50+", icon: "book", color: Colors.vata[500] },
];

const popularCategories = [
  {
    id: "1",
    name: "Immunity",
    icon: "shield-checkmark",
    count: 45,
    color: Colors.sacred.tulsi,
  },
  {
    id: "2",
    name: "Digestion",
    icon: "fitness",
    count: 38,
    color: Colors.sacred.turmeric,
  },
  {
    id: "3",
    name: "Stress Relief",
    icon: "leaf",
    count: 52,
    color: Colors.pitta[500],
  },
  { id: "4", name: "Sleep", icon: "moon", count: 28, color: Colors.vata[500] },
];

const quickActions = [
  {
    id: "1",
    title: "Scan Plant",
    subtitle: "Identify instantly",
    icon: "camera",
    color: Colors.sacred.saffron,
    route: "/camera" as const,
  },
  {
    id: "2",
    title: "Chat with AI",
    subtitle: "Get expert advice",
    icon: "chatbubbles",
    color: Colors.pitta[500],
    route: "/chat" as const,
  },
  {
    id: "3",
    title: "Browse Remedies",
    subtitle: "Natural solutions",
    icon: "medical",
    color: Colors.sacred.tulsi,
    route: "/remedies" as const,
  },
  {
    id: "4",
    title: "Discover Plants",
    subtitle: "Explore 150+ herbs",
    icon: "leaf",
    color: Colors.kapha[500],
    route: "/discover" as const,
  },
];

const featuredArticles = [
  {
    id: "1",
    title: "Benefits of Tulsi for Respiratory Health",
    image: "https://picsum.photos/seed/tulsi-article/400/250",
    category: "Herbs",
    readTime: "5 min",
    author: "Dr. Priya Sharma",
  },
  {
    id: "2",
    title: "Understanding Your Dosha Type",
    image: "https://picsum.photos/seed/dosha/400/250",
    category: "Ayurveda",
    readTime: "8 min",
    author: "Dr. Raj Kumar",
  },
  {
    id: "3",
    title: "Seasonal Eating Guide for Optimal Health",
    image: "https://picsum.photos/seed/seasonal/400/250",
    category: "Nutrition",
    readTime: "6 min",
    author: "Dr. Anjali Mehta",
  },
];

const recentActivity = [
  {
    id: "1",
    type: "scan",
    plant: "Ashwagandha",
    time: "2 hours ago",
    icon: "camera",
  },
  {
    id: "2",
    type: "bookmark",
    plant: "Brahmi",
    time: "1 day ago",
    icon: "bookmark",
  },
  {
    id: "3",
    type: "remedy",
    plant: "Turmeric Milk",
    time: "2 days ago",
    icon: "heart",
  },
];

const todayHerbSpotlight = {
  name: "Tulsi",
  hindiName: "तुलसी",
  scientificName: "Ocimum sanctum",
  tagline: "The Queen of Herbs",
  benefits: ["Immunity Booster", "Stress Relief", "Respiratory Health"],
  image: "https://picsum.photos/seed/tulsi-special/500/300",
  rating: 4.9,
};

const healthScore = {
  overall: 85,
  categories: [
    { name: "Activity", score: 90, color: Colors.sacred.saffron },
    { name: "Nutrition", score: 80, color: Colors.pitta[500] },
    { name: "Sleep", score: 85, color: Colors.vata[500] },
  ],
};

const seasonalTips = [
  {
    id: "1",
    season: "Winter",
    icon: "snow",
    tip: "Consume warming spices like ginger and cinnamon",
    color: Colors.vata[500],
  },
  {
    id: "2",
    season: "Current",
    icon: "sunny",
    tip: "Stay hydrated with cooling herbs like mint",
    color: Colors.pitta[500],
  },
];

const achievements = [
  { id: "1", title: "7-Day Streak", icon: "flame", unlocked: true },
  { id: "2", title: "Plant Expert", icon: "leaf", unlocked: true },
  { id: "3", title: "Wellness Guru", icon: "trophy", unlocked: false },
  { id: "4", title: "Knowledge Seeker", icon: "book", unlocked: true },
];

const dailyTips = [
  {
    id: "1",
    title: "Morning Routine",
    tip: "Start your day with warm water and lemon to cleanse your system",
    hindi:
      "अपने सिस्टम को साफ करने के लिए गर्म पानी और नींबू के साथ दिन की शुरुआत करें",
    icon: "sunny-outline",
  },
  {
    id: "2",
    title: "Digestive Health",
    tip: "Chew your food slowly and mindfully for better digestion",
    hindi: "बेहतर पाचन के लिए अपने भोजन को धीरे-धीरे और सावधानी से चबाएं",
    icon: "restaurant-outline",
  },
  {
    id: "3",
    title: "Evening Wind Down",
    tip: "Practice deep breathing before bed to calm your mind",
    hindi: "अपने मन को शांत करने के लिए सोने से पहले गहरी सांस लें",
    icon: "moon-outline",
  },
];

export default function EncyclopediaScreen() {
  const router = useRouter();
  const [selectedDosha, setSelectedDosha] = useState<string | null>(null);
  const [streakDays, setStreakDays] = useState(7);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [showHealthScore, setShowHealthScore] = useState(true);

  const handleQuickAction = (route: string) => {
    router.push(route as any);
  };

  const nextTip = () => {
    setCurrentTipIndex((prev) => (prev + 1) % dailyTips.length);
  };

  const prevTip = () => {
    setCurrentTipIndex(
      (prev) => (prev - 1 + dailyTips.length) % dailyTips.length
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Namaste 🙏</Text>
            <Text style={styles.title}>AyurSpace</Text>
            <Text style={styles.subtitle}>Your Ayurvedic Companion</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons
              name="notifications-outline"
              size={24}
              color={Colors.neutral[700]}
            />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        {/* Today's Herb Spotlight */}
        <TouchableOpacity
          style={styles.spotlightCard}
          activeOpacity={0.9}
          onPress={() => router.push("/plant-detail")}
        >
          <Image
            source={{ uri: todayHerbSpotlight.image }}
            style={styles.spotlightImage}
          />
          <View style={styles.spotlightOverlay}>
            <View style={styles.spotlightBadge}>
              <Ionicons name="star" size={16} color={Colors.sacred.turmeric} />
              <Text style={styles.spotlightBadgeText}>Today's Spotlight</Text>
            </View>
            <View style={styles.spotlightContent}>
              <View style={styles.spotlightHeader}>
                <View style={styles.spotlightTitles}>
                  <Text style={styles.spotlightName}>
                    {todayHerbSpotlight.name}
                  </Text>
                  <Text style={styles.spotlightHindi}>
                    {todayHerbSpotlight.hindiName}
                  </Text>
                </View>
                <View style={styles.spotlightRating}>
                  <Ionicons
                    name="star"
                    size={18}
                    color={Colors.sacred.turmeric}
                  />
                  <Text style={styles.spotlightRatingText}>
                    {todayHerbSpotlight.rating}
                  </Text>
                </View>
              </View>
              <Text style={styles.spotlightTagline}>
                {todayHerbSpotlight.tagline}
              </Text>
              <View style={styles.spotlightBenefits}>
                {todayHerbSpotlight.benefits.map((benefit, index) => (
                  <View key={index} style={styles.benefitPill}>
                    <Text style={styles.benefitPillText}>{benefit}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.spotlightAction}>
                <Text style={styles.spotlightActionText}>Learn More</Text>
                <Ionicons name="arrow-forward" size={18} color={Colors.white} />
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* Health Score Dashboard */}
        {showHealthScore && (
          <Card style={styles.healthScoreCard}>
            <View style={styles.healthScoreHeader}>
              <View>
                <Text style={styles.healthScoreTitle}>Your Health Score</Text>
                <Text style={styles.healthScoreSubtitle}>
                  Based on your activity
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setShowHealthScore(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={20} color={Colors.neutral[500]} />
              </TouchableOpacity>
            </View>
            <View style={styles.healthScoreContent}>
              <View style={styles.overallScore}>
                <View style={styles.scoreCircle}>
                  <Text style={styles.scoreValue}>{healthScore.overall}</Text>
                  <Text style={styles.scoreLabel}>Score</Text>
                </View>
              </View>
              <View style={styles.categoryScores}>
                {healthScore.categories.map((category, index) => (
                  <View key={index} style={styles.categoryScore}>
                    <View style={styles.categoryScoreBar}>
                      <View
                        style={[
                          styles.categoryScoreFill,
                          {
                            width: `${category.score}%`,
                            backgroundColor: category.color,
                          },
                        ]}
                      />
                    </View>
                    <Text style={styles.categoryScoreName}>
                      {category.name}
                    </Text>
                    <Text style={styles.categoryScoreValue}>
                      {category.score}%
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </Card>
        )}

        {/* Wellness Streak Card */}
        <Card style={styles.streakCard}>
          <View style={styles.streakContent}>
            <View style={styles.streakLeft}>
              <View style={styles.flameIcon}>
                <Ionicons
                  name="flame"
                  size={32}
                  color={Colors.sacred.saffron}
                />
              </View>
              <View>
                <Text style={styles.streakDays}>{streakDays} Days</Text>
                <Text style={styles.streakLabel}>Wellness Streak 🎯</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.streakButton}>
              <Text style={styles.streakButtonText}>Keep Going!</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.streakProgress}>
            <View
              style={[
                styles.streakBar,
                { width: `${(streakDays / 30) * 100}%` },
              ]}
            />
          </View>
          <Text style={styles.streakGoal}>Goal: 30 days</Text>
        </Card>

        {/* Quick Actions Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.quickActionCard}
                onPress={() => handleQuickAction(action.route)}
              >
                <View
                  style={[
                    styles.quickActionIcon,
                    { backgroundColor: action.color + "20" },
                  ]}
                >
                  <Ionicons
                    name={action.icon as any}
                    size={28}
                    color={action.color}
                  />
                </View>
                <Text style={styles.quickActionTitle}>{action.title}</Text>
                <Text style={styles.quickActionSubtitle}>
                  {action.subtitle}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          {quickStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View
                style={[
                  styles.statIcon,
                  { backgroundColor: stat.color + "20" },
                ]}
              >
                <Ionicons
                  name={stat.icon as any}
                  size={24}
                  color={stat.color}
                />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Welcome Card */}
        <Card style={styles.welcomeCard}>
          <View style={styles.welcomeContent}>
            <MaterialCommunityIcons
              name="spa"
              size={48}
              color={Colors.sacred.saffron}
            />
            <View style={styles.welcomeText}>
              <Text style={styles.cardTitle}>Welcome to AyurSpace</Text>
              <Text style={styles.cardDescription}>
                Discover the healing power of nature through ancient Ayurvedic
                wisdom
              </Text>
            </View>
          </View>
          <Button
            title="Start Exploring"
            variant="primary"
            onPress={() => console.log("Explore pressed")}
            style={styles.button}
          />
        </Card>

        {/* Browse by Dosha */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Browse by Dosha</Text>
          <Text style={styles.sectionSubtitle}>अपना दोष चुनें</Text>
          <View style={styles.doshaGrid}>
            {[
              {
                name: "Vata",
                icon: "wind",
                color: Colors.vata[500],
                description: "Air + Space",
              },
              {
                name: "Pitta",
                icon: "flame",
                color: Colors.pitta[500],
                description: "Fire + Water",
              },
              {
                name: "Kapha",
                icon: "water",
                color: Colors.kapha[500],
                description: "Earth + Water",
              },
            ].map((dosha) => (
              <TouchableOpacity
                key={dosha.name}
                onPress={() =>
                  setSelectedDosha(
                    selectedDosha === dosha.name ? null : dosha.name
                  )
                }
              >
                <Card
                  style={[
                    styles.doshaCard,
                    selectedDosha === dosha.name && {
                      borderColor: dosha.color,
                      borderWidth: 2,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.doshaIcon,
                      { backgroundColor: dosha.color + "20" },
                    ]}
                  >
                    <Ionicons
                      name={dosha.icon as any}
                      size={32}
                      color={dosha.color}
                    />
                  </View>
                  <Text style={styles.doshaName}>{dosha.name}</Text>
                  <Text style={styles.doshaDescription}>
                    {dosha.description}
                  </Text>
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Popular Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Categories</Text>
          <View style={styles.categoriesGrid}>
            {popularCategories.map((category) => (
              <TouchableOpacity key={category.id} style={styles.categoryCard}>
                <View
                  style={[
                    styles.categoryIcon,
                    { backgroundColor: category.color + "20" },
                  ]}
                >
                  <Ionicons
                    name={category.icon as any}
                    size={28}
                    color={category.color}
                  />
                </View>
                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryName}>{category.name}</Text>
                  <Text style={styles.categoryCount}>
                    {category.count} plants
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={Colors.neutral[400]}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Interactive Daily Tips Carousel */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Wellness Tips</Text>
          <Card style={styles.tipsCarousel}>
            <View style={styles.tipCarouselContent}>
              <View style={styles.tipIconContainer}>
                <View
                  style={[
                    styles.tipIconCircle,
                    { backgroundColor: Colors.sacred.turmeric + "20" },
                  ]}
                >
                  <Ionicons
                    name={dailyTips[currentTipIndex].icon as any}
                    size={32}
                    color={Colors.sacred.turmeric}
                  />
                </View>
              </View>
              <Text style={styles.tipCarouselTitle}>
                {dailyTips[currentTipIndex].title}
              </Text>
              <Text style={styles.tipCarouselText}>
                {dailyTips[currentTipIndex].tip}
              </Text>
              <Text style={styles.tipCarouselHindi}>
                {dailyTips[currentTipIndex].hindi}
              </Text>
              <View style={styles.tipCarouselNav}>
                <TouchableOpacity onPress={prevTip} style={styles.tipNavButton}>
                  <Ionicons
                    name="chevron-back"
                    size={20}
                    color={Colors.sacred.saffron}
                  />
                </TouchableOpacity>
                <View style={styles.tipDots}>
                  {dailyTips.map((_, index) => (
                    <View
                      key={index}
                      style={[
                        styles.tipDot,
                        currentTipIndex === index && styles.tipDotActive,
                      ]}
                    />
                  ))}
                </View>
                <TouchableOpacity onPress={nextTip} style={styles.tipNavButton}>
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={Colors.sacred.saffron}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </Card>
        </View>

        {/* Achievements & Badges */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Achievements</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.achievementsGrid}>
            {achievements.map((achievement) => (
              <TouchableOpacity
                key={achievement.id}
                style={[
                  styles.achievementCard,
                  !achievement.unlocked && styles.achievementLocked,
                ]}
              >
                <View
                  style={[
                    styles.achievementIcon,
                    {
                      backgroundColor: achievement.unlocked
                        ? Colors.sacred.saffron + "20"
                        : Colors.neutral[200],
                    },
                  ]}
                >
                  <Ionicons
                    name={achievement.icon as any}
                    size={28}
                    color={
                      achievement.unlocked
                        ? Colors.sacred.saffron
                        : Colors.neutral[400]
                    }
                  />
                </View>
                <Text
                  style={[
                    styles.achievementTitle,
                    !achievement.unlocked && styles.achievementTitleLocked,
                  ]}
                >
                  {achievement.title}
                </Text>
                {achievement.unlocked && (
                  <View style={styles.unlockedBadge}>
                    <Ionicons
                      name="checkmark-circle"
                      size={16}
                      color={Colors.sacred.tulsi}
                    />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Seasonal Recommendations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Seasonal Wellness</Text>
          <View style={styles.seasonalGrid}>
            {seasonalTips.map((tip) => (
              <Card key={tip.id} style={styles.seasonalCard}>
                <View
                  style={[
                    styles.seasonalIcon,
                    { backgroundColor: tip.color + "20" },
                  ]}
                >
                  <Ionicons
                    name={tip.icon as any}
                    size={24}
                    color={tip.color}
                  />
                </View>
                <View style={styles.seasonalContent}>
                  <Text style={styles.seasonalSeason}>{tip.season}</Text>
                  <Text style={styles.seasonalTip}>{tip.tip}</Text>
                </View>
              </Card>
            ))}
          </View>
        </View>

        {/* Featured Articles */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Articles</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.articlesScroll}
          >
            {featuredArticles.map((article) => (
              <TouchableOpacity key={article.id} style={styles.articleCard}>
                <Image
                  source={{ uri: article.image }}
                  style={styles.articleImage}
                />
                <View style={styles.articleContent}>
                  <View style={styles.articleMeta}>
                    <View style={styles.categoryBadge}>
                      <Text style={styles.categoryBadgeText}>
                        {article.category}
                      </Text>
                    </View>
                    <View style={styles.readTime}>
                      <Ionicons
                        name="time-outline"
                        size={14}
                        color={Colors.neutral[500]}
                      />
                      <Text style={styles.readTimeText}>
                        {article.readTime}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.articleTitle} numberOfLines={2}>
                    {article.title}
                  </Text>
                  <Text style={styles.articleAuthor}>By {article.author}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <Card style={styles.activityCard}>
            {recentActivity.map((activity, index) => (
              <View key={activity.id}>
                <View style={styles.activityItem}>
                  <View
                    style={[
                      styles.activityIcon,
                      { backgroundColor: Colors.sacred.saffron + "20" },
                    ]}
                  >
                    <Ionicons
                      name={activity.icon as any}
                      size={20}
                      color={Colors.sacred.saffron}
                    />
                  </View>
                  <View style={styles.activityInfo}>
                    <Text style={styles.activityPlant}>{activity.plant}</Text>
                    <Text style={styles.activityTime}>{activity.time}</Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={Colors.neutral[400]}
                  />
                </View>
                {index < recentActivity.length - 1 && (
                  <View style={styles.activityDivider} />
                )}
              </View>
            ))}
          </Card>
        </View>

        {/* Personalized Recommendations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>For Your Vata Dosha</Text>
          <Text style={styles.sectionSubtitle}>
            Personalized plant recommendations
          </Text>
          <View style={styles.recommendationsGrid}>
            {["Ashwagandha", "Brahmi", "Tulsi"].map((plant, index) => (
              <TouchableOpacity key={index} style={styles.recommendationCard}>
                <Image
                  source={{
                    uri: `https://picsum.photos/seed/${plant}/200/150`,
                  }}
                  style={styles.recommendationImage}
                />
                <View style={styles.recommendationOverlay}>
                  <Text style={styles.recommendationName}>{plant}</Text>
                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color={Colors.white}
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.lotus,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.md,
    paddingTop: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.sacred.saffron,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.neutral[600],
  },
  greeting: {
    fontSize: 16,
    color: Colors.neutral[700],
    marginBottom: 4,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  notificationBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.sacred.kumkum,
  },
  statsContainer: {
    flexDirection: "row",
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: Colors.neutral[100],
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xs,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  statLabel: {
    fontSize: 11,
    color: Colors.neutral[600],
    marginTop: 2,
  },
  welcomeCard: {
    backgroundColor: Colors.white,
    marginBottom: Spacing.xl,
    marginHorizontal: Spacing.lg,
    padding: Spacing.xl,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  welcomeContent: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  welcomeText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.sacred.saffron,
    marginBottom: Spacing.sm,
  },
  cardDescription: {
    fontSize: FontSize.md,
    color: Colors.neutral[700],
    lineHeight: 22,
  },
  button: {
    marginTop: Spacing.sm,
  },
  section: {
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: Colors.neutral[600],
    marginBottom: Spacing.md,
  },
  doshaGrid: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  doshaCard: {
    flex: 1,
    padding: Spacing.lg,
    backgroundColor: Colors.white,
    alignItems: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  doshaIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  doshaName: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: 4,
  },
  doshaDescription: {
    fontSize: 12,
    color: Colors.neutral[600],
    textAlign: "center",
  },
  doshaText: {
    fontSize: FontSize.lg,
    fontWeight: "700",
    color: Colors.sacred.turmeric,
    textAlign: "center",
  },
  categoriesGrid: {
    gap: Spacing.sm,
  },
  categoryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    gap: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.neutral[900],
  },
  categoryCount: {
    fontSize: 13,
    color: Colors.neutral[600],
    marginTop: 2,
  },
  tipCard: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    padding: Spacing.lg,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  tipHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  tipText: {
    fontSize: 14,
    color: Colors.neutral[700],
    lineHeight: 22,
    marginBottom: Spacing.sm,
  },
  tipHindi: {
    fontSize: 13,
    color: Colors.neutral[600],
    lineHeight: 20,
    fontStyle: "italic",
  },
  streakCard: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    padding: Spacing.lg,
    shadowColor: Colors.sacred.saffron,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
    borderLeftWidth: 4,
    borderLeftColor: Colors.sacred.saffron,
  },
  streakContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  streakLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  flameIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.sacred.saffron + "20",
    alignItems: "center",
    justifyContent: "center",
  },
  streakDays: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  streakLabel: {
    fontSize: 14,
    color: Colors.neutral[600],
    marginTop: 2,
  },
  streakButton: {
    backgroundColor: Colors.sacred.saffron,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  streakButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.white,
  },
  streakProgress: {
    height: 6,
    backgroundColor: Colors.neutral[200],
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: Spacing.xs,
  },
  streakBar: {
    height: "100%",
    backgroundColor: Colors.sacred.saffron,
    borderRadius: 3,
  },
  streakGoal: {
    fontSize: 12,
    color: Colors.neutral[500],
    textAlign: "right",
  },
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  quickActionCard: {
    width: (width - Spacing.lg * 2 - Spacing.md) / 2,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    alignItems: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: Colors.neutral[100],
  },
  quickActionIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  quickActionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: Colors.neutral[900],
    textAlign: "center",
    marginBottom: 4,
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: Colors.neutral[600],
    textAlign: "center",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.sacred.saffron,
  },
  articlesScroll: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  articleCard: {
    width: 280,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginRight: Spacing.md,
  },
  articleImage: {
    width: "100%",
    height: 160,
    resizeMode: "cover",
  },
  articleContent: {
    padding: Spacing.md,
  },
  articleMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  categoryBadge: {
    backgroundColor: Colors.pitta[50],
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  categoryBadgeText: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.pitta[700],
  },
  readTime: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  readTimeText: {
    fontSize: 12,
    color: Colors.neutral[500],
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
    lineHeight: 22,
    marginBottom: Spacing.xs,
  },
  articleAuthor: {
    fontSize: 12,
    color: Colors.neutral[600],
  },
  activityCard: {
    backgroundColor: Colors.white,
    padding: Spacing.md,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  activityInfo: {
    flex: 1,
  },
  activityPlant: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.neutral[900],
  },
  activityTime: {
    fontSize: 12,
    color: Colors.neutral[500],
    marginTop: 2,
  },
  activityDivider: {
    height: 1,
    backgroundColor: Colors.neutral[200],
    marginVertical: Spacing.xs,
  },
  recommendationsGrid: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  recommendationCard: {
    flex: 1,
    height: 120,
    borderRadius: BorderRadius.md,
    overflow: "hidden",
    position: "relative",
  },
  recommendationImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  recommendationOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    padding: Spacing.sm,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  recommendationName: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.white,
  },
  spotlightCard: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    borderRadius: BorderRadius.xl,
    overflow: "hidden",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  spotlightImage: {
    width: "100%",
    height: 280,
    resizeMode: "cover",
  },
  spotlightOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "space-between",
    padding: Spacing.lg,
  },
  spotlightBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.pill,
    alignSelf: "flex-start",
    gap: 4,
  },
  spotlightBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.neutral[900],
  },
  spotlightContent: {
    gap: Spacing.sm,
  },
  spotlightHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  spotlightTitles: {
    flex: 1,
  },
  spotlightName: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.white,
  },
  spotlightHindi: {
    fontSize: 18,
    color: Colors.white,
    opacity: 0.9,
    marginTop: 2,
  },
  spotlightRating: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    gap: 4,
  },
  spotlightRatingText: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.white,
  },
  spotlightTagline: {
    fontSize: 15,
    color: Colors.white,
    fontStyle: "italic",
    opacity: 0.95,
  },
  spotlightBenefits: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.xs,
    marginTop: Spacing.xs,
  },
  benefitPill: {
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.4)",
  },
  benefitPillText: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.white,
  },
  spotlightAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginTop: Spacing.xs,
  },
  spotlightActionText: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.white,
  },
  healthScoreCard: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    padding: Spacing.lg,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  healthScoreHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.lg,
  },
  healthScoreTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  healthScoreSubtitle: {
    fontSize: 13,
    color: Colors.neutral[600],
    marginTop: 2,
  },
  closeButton: {
    padding: 4,
  },
  healthScoreContent: {
    flexDirection: "row",
    gap: Spacing.lg,
  },
  overallScore: {
    alignItems: "center",
    justifyContent: "center",
  },
  scoreCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 8,
    borderColor: Colors.sacred.saffron,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.sacred.saffron + "10",
  },
  scoreValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.sacred.saffron,
  },
  scoreLabel: {
    fontSize: 12,
    color: Colors.neutral[600],
    marginTop: 2,
  },
  categoryScores: {
    flex: 1,
    gap: Spacing.md,
    justifyContent: "center",
  },
  categoryScore: {
    gap: Spacing.xs,
  },
  categoryScoreBar: {
    height: 8,
    backgroundColor: Colors.neutral[200],
    borderRadius: 4,
    overflow: "hidden",
  },
  categoryScoreFill: {
    height: "100%",
    borderRadius: 4,
  },
  categoryScoreName: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.neutral[700],
  },
  categoryScoreValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  tipsCarousel: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    padding: Spacing.xl,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  tipCarouselContent: {
    alignItems: "center",
  },
  tipIconContainer: {
    marginBottom: Spacing.md,
  },
  tipIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  tipCarouselTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.neutral[900],
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  tipCarouselText: {
    fontSize: 15,
    color: Colors.neutral[700],
    textAlign: "center",
    lineHeight: 22,
    marginBottom: Spacing.sm,
  },
  tipCarouselHindi: {
    fontSize: 13,
    color: Colors.neutral[600],
    textAlign: "center",
    lineHeight: 20,
    fontStyle: "italic",
    marginBottom: Spacing.lg,
  },
  tipCarouselNav: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
  tipNavButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.sacred.saffron + "15",
    alignItems: "center",
    justifyContent: "center",
  },
  tipDots: {
    flexDirection: "row",
    gap: Spacing.xs,
  },
  tipDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.neutral[300],
  },
  tipDotActive: {
    backgroundColor: Colors.sacred.saffron,
    width: 24,
  },
  achievementsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  achievementCard: {
    width: (width - Spacing.lg * 2 - Spacing.md) / 2,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    position: "relative",
  },
  achievementLocked: {
    opacity: 0.6,
  },
  achievementIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  achievementTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.neutral[900],
    textAlign: "center",
  },
  achievementTitleLocked: {
    color: Colors.neutral[500],
  },
  unlockedBadge: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
  },
  seasonalGrid: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  seasonalCard: {
    backgroundColor: Colors.white,
    padding: Spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  seasonalIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  seasonalContent: {
    flex: 1,
  },
  seasonalSeason: {
    fontSize: 15,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: 4,
  },
  seasonalTip: {
    fontSize: 13,
    color: Colors.neutral[700],
    lineHeight: 18,
  },
});
