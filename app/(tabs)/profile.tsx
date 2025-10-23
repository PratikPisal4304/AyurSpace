import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize } from "@/constants/Colors";
import { Card } from "@/components/common/Card";
import { DoshaQuiz } from "@/components/common/DoshaQuiz";

interface MenuItem {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  badge?: string;
  onPress: () => void;
}

interface Achievement {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  unlocked: boolean;
  progress?: number;
}

export default function ProfileScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [doshaResult, setDoshaResult] = useState({
    primary: "Vata",
    secondary: "Pitta",
  });

  const achievements: Achievement[] = [
    {
      id: "1",
      title: "Plant Explorer",
      icon: "leaf",
      unlocked: true,
      progress: 100,
    },
    {
      id: "2",
      title: "Remedy Master",
      icon: "flask",
      unlocked: true,
      progress: 100,
    },
    {
      id: "3",
      title: "Wellness Streak",
      icon: "flame",
      unlocked: false,
      progress: 60,
    },
    {
      id: "4",
      title: "Ayurveda Scholar",
      icon: "school",
      unlocked: false,
      progress: 40,
    },
  ];

  const stats = [
    {
      label: "Plants Scanned",
      value: "24",
      icon: "camera",
      color: Colors.sacred.tulsi,
    },
    {
      label: "Remedies Tried",
      value: "12",
      icon: "flask",
      color: Colors.sacred.turmeric,
    },
    {
      label: "Days Active",
      value: "15",
      icon: "calendar",
      color: Colors.pitta[500],
    },
  ];

  const menuItems: MenuItem[] = [
    {
      id: "1",
      title: "Edit Profile",
      icon: "person-outline",
      color: Colors.sacred.saffron,
      onPress: () => Alert.alert("Edit Profile", "Profile editing coming soon"),
    },
    {
      id: "2",
      title: "My Dosha Assessment",
      icon: "fitness-outline",
      color: Colors.kapha[500],
      badge: "New",
      onPress: () => setShowQuiz(true),
    },
    {
      id: "3",
      title: "Saved Plants",
      icon: "bookmark-outline",
      color: Colors.vata[600],
      badge: "8",
      onPress: () => Alert.alert("Saved Plants", "View your saved plants"),
    },
    {
      id: "4",
      title: "Remedy History",
      icon: "time-outline",
      color: Colors.neutral[600],
      onPress: () =>
        Alert.alert("Remedy History", "View your remedy usage history"),
    },
    {
      id: "5",
      title: "My Wellness Journal",
      icon: "journal-outline",
      color: Colors.pitta[500],
      onPress: () =>
        Alert.alert("Wellness Journal", "Track your daily wellness journey"),
    },
    {
      id: "6",
      title: "Health Goals",
      icon: "trophy-outline",
      color: Colors.sacred.turmeric,
      onPress: () =>
        Alert.alert("Health Goals", "Set and track your health objectives"),
    },
    {
      id: "7",
      title: "Help & Support",
      icon: "help-circle-outline",
      color: Colors.sacred.saffron,
      onPress: () => Alert.alert("Help", "Support documentation coming soon"),
    },
    {
      id: "8",
      title: "About AyurSpace",
      icon: "information-circle-outline",
      color: Colors.neutral[500],
      onPress: () =>
        Alert.alert(
          "About",
          "AyurSpace v1.0.0\nYour digital Ayurveda companion"
        ),
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person" size={48} color={Colors.white} />
          </View>
          <Text style={styles.name}>Ayurveda Enthusiast</Text>
          <Text style={styles.email}>user@ayurspace.com</Text>
          <TouchableOpacity style={styles.editButton}>
            <Ionicons
              name="create-outline"
              size={20}
              color={Colors.sacred.saffron}
            />
          </TouchableOpacity>
        </View>

        {/* Activity Stats */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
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

        {/* Achievements */}
        <Card style={styles.achievementsCard}>
          <TouchableOpacity
            style={styles.achievementsHeader}
            onPress={() => setShowAchievements(!showAchievements)}
          >
            <View style={styles.achievementsLeft}>
              <Ionicons
                name="trophy"
                size={24}
                color={Colors.sacred.turmeric}
              />
              <Text style={styles.achievementsTitle}>Achievements</Text>
              <View style={styles.achievementBadge}>
                <Text style={styles.achievementBadgeText}>2/4</Text>
              </View>
            </View>
            <Ionicons
              name={showAchievements ? "chevron-up" : "chevron-down"}
              size={20}
              color={Colors.neutral[500]}
            />
          </TouchableOpacity>

          {showAchievements && (
            <View style={styles.achievementsList}>
              {achievements.map((achievement) => (
                <View key={achievement.id} style={styles.achievementItem}>
                  <View
                    style={[
                      styles.achievementIcon,
                      achievement.unlocked
                        ? { backgroundColor: Colors.sacred.turmeric + "20" }
                        : { backgroundColor: Colors.neutral[100] },
                    ]}
                  >
                    <Ionicons
                      name={achievement.icon}
                      size={24}
                      color={
                        achievement.unlocked
                          ? Colors.sacred.turmeric
                          : Colors.neutral[400]
                      }
                    />
                  </View>
                  <View style={styles.achievementInfo}>
                    <Text
                      style={[
                        styles.achievementTitle,
                        !achievement.unlocked && styles.achievementTitleLocked,
                      ]}
                    >
                      {achievement.title}
                    </Text>
                    {!achievement.unlocked && (
                      <View style={styles.progressBar}>
                        <View
                          style={[
                            styles.progressFill,
                            { width: `${achievement.progress || 0}%` as any },
                          ]}
                        />
                      </View>
                    )}
                  </View>
                  {achievement.unlocked && (
                    <Ionicons
                      name="checkmark-circle"
                      size={24}
                      color={Colors.sacred.tulsi}
                    />
                  )}
                </View>
              ))}
            </View>
          )}
        </Card>

        <Card style={styles.doshaCard}>
          <View style={styles.doshaHeader}>
            <Ionicons name="fitness" size={24} color={Colors.vata[600]} />
            <Text style={styles.doshaTitle}>Your Dosha Type</Text>
          </View>
          <View style={styles.doshaContent}>
            <View style={styles.doshaItem}>
              <Text style={styles.doshaLabel}>Primary:</Text>
              <Text style={styles.doshaValue}>{doshaResult.primary}</Text>
            </View>
            <View style={styles.doshaItem}>
              <Text style={styles.doshaLabel}>Secondary:</Text>
              <Text style={styles.doshaValue}>{doshaResult.secondary}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.retakeButton}
            onPress={() => setShowQuiz(true)}
          >
            <Text style={styles.retakeButtonText}>Retake Assessment</Text>
            <Ionicons name="arrow-forward" size={16} color={Colors.vata[600]} />
          </TouchableOpacity>
        </Card>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <Card style={styles.settingsCard}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons
                  name="notifications-outline"
                  size={24}
                  color={Colors.neutral[700]}
                />
                <Text style={styles.settingText}>Notifications</Text>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{
                  false: Colors.neutral[300],
                  true: Colors.vata[300],
                }}
                thumbColor={
                  notifications ? Colors.sacred.saffron : Colors.neutral[100]
                }
              />
            </View>

            <View style={[styles.settingItem, styles.settingItemLast]}>
              <View style={styles.settingLeft}>
                <Ionicons
                  name="moon-outline"
                  size={24}
                  color={Colors.neutral[700]}
                />
                <Text style={styles.settingText}>Dark Mode</Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{
                  false: Colors.neutral[300],
                  true: Colors.vata[300],
                }}
                thumbColor={
                  darkMode ? Colors.sacred.saffron : Colors.neutral[100]
                }
              />
            </View>
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>More</Text>
          <Card style={styles.menuCard}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.menuItem,
                  index === menuItems.length - 1 && styles.menuItemLast,
                ]}
                onPress={item.onPress}
              >
                <View style={styles.menuLeft}>
                  <View
                    style={[
                      styles.menuIconContainer,
                      { backgroundColor: item.color + "20" },
                    ]}
                  >
                    <Ionicons name={item.icon} size={22} color={item.color} />
                  </View>
                  <Text style={styles.menuText}>{item.title}</Text>
                </View>
                <View style={styles.settingRight}>
                  {item.badge && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{item.badge}</Text>
                    </View>
                  )}
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={Colors.neutral[400]}
                  />
                </View>
              </TouchableOpacity>
            ))}
          </Card>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() =>
            Alert.alert("Logout", "Logout functionality coming soon")
          }
        >
          <Ionicons name="log-out-outline" size={20} color={Colors.white} />
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>

        <Text style={styles.version}>AyurSpace v1.0.0</Text>
      </ScrollView>

      <DoshaQuiz
        visible={showQuiz}
        onClose={() => setShowQuiz(false)}
        onComplete={(result) => {
          setDoshaResult(result);
          setShowQuiz(false);
          Alert.alert(
            "Dosha Assessment Complete!",
            `Your primary dosha is ${result.primary} with ${result.secondary} as secondary.`
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral[50],
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  header: {
    alignItems: "center",
    padding: Spacing.xl,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.sacred.saffron,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.xs,
  },
  email: {
    fontSize: FontSize.md,
    color: Colors.neutral[500],
  },
  editButton: {
    position: "absolute",
    top: Spacing.lg,
    right: Spacing.lg,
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
    elevation: 3,
  },
  statsContainer: {
    flexDirection: "row",
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
    alignItems: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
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
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  statLabel: {
    fontSize: 11,
    color: Colors.neutral[600],
    textAlign: "center",
    marginTop: 2,
  },
  achievementsCard: {
    margin: Spacing.lg,
    padding: 0,
  },
  achievementsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
  },
  achievementsLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  achievementsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  achievementBadge: {
    backgroundColor: Colors.sacred.turmeric + "20",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  achievementBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.sacred.turmeric,
  },
  achievementsList: {
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[100],
    paddingTop: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  achievementItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.neutral[900],
  },
  achievementTitleLocked: {
    color: Colors.neutral[500],
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.neutral[100],
    borderRadius: 2,
    marginTop: Spacing.xs,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.sacred.turmeric,
    borderRadius: 2,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.neutral[100],
    alignItems: "center",
    justifyContent: "center",
  },
  settingTextContainer: {
    flex: 1,
  },
  settingRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  badge: {
    backgroundColor: Colors.sacred.saffron,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.white,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  doshaCard: {
    margin: Spacing.lg,
    padding: Spacing.lg,
  },
  doshaHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  doshaTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  doshaContent: {
    flexDirection: "row",
    gap: Spacing.xl,
    marginBottom: Spacing.md,
  },
  doshaItem: {
    flex: 1,
  },
  doshaLabel: {
    fontSize: 14,
    color: Colors.neutral[500],
    marginBottom: Spacing.xs,
  },
  doshaValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.vata[600],
  },
  retakeButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
  },
  retakeButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.vata[600],
  },
  section: {
    marginTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.sm,
  },
  settingsCard: {
    padding: 0,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[100],
  },
  settingItemLast: {
    borderBottomWidth: 0,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  settingText: {
    fontSize: FontSize.md,
    color: Colors.neutral[900],
  },
  menuCard: {
    padding: 0,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[100],
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  menuText: {
    fontSize: FontSize.md,
    color: Colors.neutral[900],
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    backgroundColor: Colors.neutral[900],
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
    padding: Spacing.lg,
    borderRadius: 12,
  },
  logoutButtonText: {
    fontSize: FontSize.md,
    fontWeight: "600",
    color: Colors.white,
  },
  version: {
    textAlign: "center",
    marginTop: Spacing.lg,
    fontSize: 12,
    color: Colors.neutral[400],
  },
});
