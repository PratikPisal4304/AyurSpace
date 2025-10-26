// @ts-nocheck
import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Modal,
  Platform,
  Alert,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useRouter } from "expo-router";
import { DesignTokens } from "@/constants/DesignTokens";
import CustomDrawer from "@/components/common/CustomDrawer";
import { REMEDIES_DATA } from "../../src/data/remediesData";
import { WELLNESS_TIPS } from "../../src/data/wellnessData";
import { useUserStore } from "@/store/useUserStore";
import { useRemediesStore } from "@/store/useRemediesStore";
import { usePlantsStore } from "@/store/usePlantsStore";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - DesignTokens.spacing.lg * 3) / 2;

export default function HomeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(-320)).current;

  // Global state
  const { user } = useUserStore();
  const { triedRemedies } = useRemediesStore();
  const { favoritePlants } = usePlantsStore();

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

  // Dynamic greeting based on time of day
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    const firstName = user?.name ? user.name.split(" ")[0] : "";

    if (hour < 12)
      return `Good Morning${firstName ? ", " + firstName : ""}! ☀️`;
    if (hour < 17)
      return `Good Afternoon${firstName ? ", " + firstName : ""}! 🌤️`;
    if (hour < 21)
      return `Good Evening${firstName ? ", " + firstName : ""}! 🌅`;
    return `Good Night${firstName ? ", " + firstName : ""}! 🌙`;
  }, [user?.name]);

  // Calculate days streak (mock calculation based on usage)
  const daysStreak = useMemo(() => {
    const totalActivity = triedRemedies.length + favoritePlants.length;
    return Math.max(1, Math.floor(totalActivity / 3) + 1); // Rough estimation
  }, [triedRemedies.length, favoritePlants.length]);

  const quickActions = [
    {
      id: "scan",
      title: t("home.scanPlant"),
      icon: "camera-outline",
      iconType: "ionicons" as const,
      color: DesignTokens.colors.primary[500],
      route: "/(tabs)/camera",
    },
    {
      id: "chat",
      title: t("home.askAI"),
      icon: "chatbubble-ellipses-outline",
      iconType: "ionicons" as const,
      color: DesignTokens.colors.secondary[500],
      route: "/(tabs)/chat",
    },
    {
      id: "explore",
      title: t("home.explore"),
      icon: "compass-outline",
      iconType: "ionicons" as const,
      color: DesignTokens.colors.primary[400],
      route: "/(tabs)/discover",
    },
    {
      id: "remedies",
      title: t("home.myRemedy"),
      icon: "bottle-tonic-plus-outline",
      iconType: "material" as const,
      color: DesignTokens.colors.secondary[400],
      route: "/(tabs)/remedies",
    },
  ];

  const stats = [
    {
      id: "remedies",
      label: t("home.stats.remediesTried"),
      value: triedRemedies.length.toString(),
      icon: "checkmark-done",
      color: DesignTokens.colors.success.main,
    },
    {
      id: "plants",
      label: t("home.stats.plantsScanned"),
      value: favoritePlants.length.toString(),
      icon: "leaf",
      color: DesignTokens.colors.secondary.main,
    },
    {
      id: "streak",
      label: t("home.stats.daysStreak"),
      value: daysStreak.toString(),
      icon: "flame",
      color: DesignTokens.colors.warning.main,
    },
  ];

  // Calculate notification count based on recent activity
  const notificationCount = useMemo(() => {
    // Show notifications for: new remedies tried, new plants favorited
    const recentActivity =
      (triedRemedies.length % 5) + (favoritePlants.length % 3);
    return Math.min(recentActivity, 9); // Cap at 9
  }, [triedRemedies.length, favoritePlants.length]);

  const handleNavigation = (route: string) => {
    router.push(route as any);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setDrawerVisible(true)}
          activeOpacity={0.7}
        >
          <Ionicons
            name="menu"
            size={28}
            color={DesignTokens.colors.text.primary}
          />
        </TouchableOpacity>

        <View style={styles.headerContent}>
          <Text style={styles.greeting}>{greeting}</Text>
          <Text style={styles.welcomeText}>{t("home.welcome")}</Text>
        </View>

        <TouchableOpacity
          style={styles.notificationButton}
          onPress={() =>
            Alert.alert("Notifications", "You have no new notifications")
          }
          activeOpacity={0.7}
        >
          <Ionicons
            name="notifications-outline"
            size={24}
            color={DesignTokens.colors.text.primary}
          />
          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notificationCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats Cards */}
        <View style={styles.section}>
          <View style={styles.statsContainer}>
            {stats.map((stat) => (
              <View key={stat.id} style={styles.statCard}>
                <View
                  style={[
                    styles.statIconContainer,
                    { backgroundColor: stat.color + "15" },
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
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("home.quickActions")}</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => {
              const Icon =
                action.iconType === "ionicons"
                  ? Ionicons
                  : MaterialCommunityIcons;
              return (
                <TouchableOpacity
                  key={action.id}
                  style={styles.actionCard}
                  onPress={() => handleNavigation(action.route)}
                  activeOpacity={0.7}
                >
                  <View
                    style={[
                      styles.actionIconContainer,
                      { backgroundColor: action.color + "15" },
                    ]}
                  >
                    <Icon
                      name={action.icon as any}
                      size={28}
                      color={action.color}
                    />
                  </View>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Popular Remedies */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t("home.popularRemedies")}</Text>
            <TouchableOpacity
              onPress={() => handleNavigation("/(tabs)/remedies")}
            >
              <Text style={styles.seeAllText}>{t("common.search")}</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {REMEDIES_DATA.slice(0, 5).map((remedy) => (
              <TouchableOpacity
                key={remedy.id}
                style={styles.remedyCard}
                onPress={() => router.push(`/remedy-detail?id=${remedy.id}`)}
                activeOpacity={0.7}
              >
                <View style={styles.remedyIconContainer}>
                  <Ionicons
                    name={remedy.icon as any}
                    size={32}
                    color={DesignTokens.colors.primary[500]}
                  />
                </View>
                <Text style={styles.remedyTitle} numberOfLines={2}>
                  {remedy.title}
                </Text>
                <Text style={styles.remedyCategory}>{remedy.category}</Text>
                <View style={styles.remedyRating}>
                  <Ionicons
                    name="star"
                    size={14}
                    color={DesignTokens.colors.warning.main}
                  />
                  <Text style={styles.remedyRatingText}>{remedy.rating}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Today's Tip */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("home.todayTip")}</Text>
          <View style={styles.tipCard}>
            <View style={styles.tipIconContainer}>
              <MaterialCommunityIcons
                name="lightbulb-on"
                size={24}
                color={DesignTokens.colors.warning.main}
              />
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>
                Drink warm water in the morning
              </Text>
              <Text style={styles.tipText}>
                Start your day with warm water to aid digestion and boost
                metabolism.
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: DesignTokens.spacing.xxxl }} />
      </ScrollView>

      {/* Drawer Modal */}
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
  } as const,
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: DesignTokens.spacing.lg,
    paddingVertical: DesignTokens.spacing.md,
    backgroundColor: DesignTokens.colors.background.default,
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.border.light,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: DesignTokens.radius.base,
    backgroundColor: DesignTokens.colors.background.secondary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: DesignTokens.spacing.md,
  },
  headerContent: {
    flex: 1,
  },
  greeting: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    marginBottom: 2,
  },
  welcomeText: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: DesignTokens.typography.weight.bold,
    color: DesignTokens.colors.text.primary,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: DesignTokens.radius.base,
    backgroundColor: DesignTokens.colors.background.secondary,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: 8,
    right: 8,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: DesignTokens.colors.error.main,
    borderWidth: 2,
    borderColor: DesignTokens.colors.background.default,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: DesignTokens.colors.background.default,
    fontSize: 10,
    fontWeight: "700",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 80, // Space for tab bar
  },
  section: {
    marginTop: DesignTokens.spacing.xl,
    paddingHorizontal: DesignTokens.spacing.lg,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: DesignTokens.spacing.md,
  },
  sectionTitle: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: DesignTokens.typography.weight.bold,
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.md,
  },
  seeAllText: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: DesignTokens.typography.weight.semibold,
    color: DesignTokens.colors.primary[500],
  },
  statsContainer: {
    flexDirection: "row",
    gap: DesignTokens.spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.lg,
    alignItems: "center",
    ...DesignTokens.elevation.sm,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: DesignTokens.radius.base,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: DesignTokens.spacing.sm,
  },
  statValue: {
    fontSize: DesignTokens.typography.size["2xl"],
    fontWeight: DesignTokens.typography.weight.bold,
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.xs,
  },
  statLabel: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.secondary,
    textAlign: "center",
  },
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: DesignTokens.spacing.md,
  },
  actionCard: {
    width: CARD_WIDTH,
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.lg,
    alignItems: "center",
    ...DesignTokens.elevation.sm,
  },
  actionIconContainer: {
    width: 64,
    height: 64,
    borderRadius: DesignTokens.radius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: DesignTokens.spacing.md,
  },
  actionTitle: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: DesignTokens.typography.weight.semibold,
    color: DesignTokens.colors.text.primary,
    textAlign: "center",
  },
  horizontalScroll: {
    paddingRight: DesignTokens.spacing.lg,
  },
  remedyCard: {
    width: 160,
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.lg,
    marginRight: DesignTokens.spacing.md,
    ...DesignTokens.elevation.sm,
  },
  remedyIconContainer: {
    width: 56,
    height: 56,
    borderRadius: DesignTokens.radius.base,
    backgroundColor: DesignTokens.colors.primary[50],
    alignItems: "center",
    justifyContent: "center",
    marginBottom: DesignTokens.spacing.md,
  },
  remedyTitle: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: DesignTokens.typography.weight.semibold,
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.xs,
  },
  remedyCategory: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    marginBottom: DesignTokens.spacing.sm,
  },
  remedyRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  remedyRatingText: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: DesignTokens.typography.weight.semibold,
    color: DesignTokens.colors.text.primary,
  },
  tipCard: {
    flexDirection: "row",
    backgroundColor: DesignTokens.colors.warning.light,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.lg,
    gap: DesignTokens.spacing.md,
  },
  tipIconContainer: {
    width: 48,
    height: 48,
    borderRadius: DesignTokens.radius.base,
    backgroundColor: DesignTokens.colors.background.default,
    alignItems: "center",
    justifyContent: "center",
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: DesignTokens.typography.weight.semibold,
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.xs,
  },
  tipText: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    lineHeight: 20,
  },
});
