import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Modal,
  Dimensions,
  Alert,
  TextInput,
  Pressable,
  Animated,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useRouter } from "expo-router";
import { DesignTokens } from "@/constants/DesignTokens";
import CustomDrawer from "@/components/common/CustomDrawer";
import { useUserStore } from "@/store/useUserStore";
import { useRemediesStore } from "@/store/useRemediesStore";
import { usePlantsStore } from "@/store/usePlantsStore";

const { width, height } = Dimensions.get("window");

export default function ProfileScreen() {
  const { t } = useTranslation();
  const router = useRouter();

  // Global state
  const { user, setUser, updateDoshaResult } = useUserStore();
  const {
    bookmarkedRemedies,
    getBookmarkedRemedies,
    triedRemedies,
    toggleBookmark,
  } = useRemediesStore();
  const {
    favoritePlants,
    getFavoritePlants,
    grownPlants,
    toggleFavorite,
    getPlantById,
  } = usePlantsStore();

  // Compute saved items from stores with realistic timestamps
  const savedItems = React.useMemo(() => {
    const now = Date.now();
    const getRelativeTime = (index: number) => {
      const daysAgo = index * 2 + 1; // Stagger by days
      if (daysAgo === 1) return "Yesterday";
      if (daysAgo < 7) return `${daysAgo} days ago`;
      const weeksAgo = Math.floor(daysAgo / 7);
      if (weeksAgo === 1) return "1 week ago";
      if (weeksAgo < 4) return `${weeksAgo} weeks ago`;
      return "Recently";
    };

    const bookmarkedRemediesList = getBookmarkedRemedies().map(
      (remedy, index) => ({
        id: remedy.id,
        name: remedy.title,
        type: "remedy" as const,
        saved: getRelativeTime(index),
      })
    );

    const favoritePlantsList = getFavoritePlants().map((plant, index) => ({
      id: plant.id,
      name: plant.name,
      type: "plant" as const,
      saved: getRelativeTime(index + bookmarkedRemediesList.length),
    }));

    return [...bookmarkedRemediesList, ...favoritePlantsList];
  }, [bookmarkedRemedies, favoritePlants]);

  const [drawerVisible, setDrawerVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(-320)).current;
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoBackup, setAutoBackup] = useState(true);

  // Modal states
  const [editProfileModal, setEditProfileModal] = useState(false);
  const [doshaModal, setDoshaModal] = useState(false);
  const [healthGoalsModal, setHealthGoalsModal] = useState(false);
  const [unitsModal, setUnitsModal] = useState(false);
  const [savedItemsModal, setSavedItemsModal] = useState(false);
  const [historyModal, setHistoryModal] = useState(false);
  const [notesModal, setNotesModal] = useState(false);
  const [helpModal, setHelpModal] = useState(false);
  const [feedbackModal, setFeedbackModal] = useState(false);

  // Drawer animation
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

  // Initialize user if not exists with more realistic data
  useEffect(() => {
    if (!user) {
      const now = new Date();
      const joinDate = new Date(now.getFullYear(), now.getMonth() - 2, 15); // 2 months ago
      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      setUser({
        name: "Priya Sharma",
        email: "priya.sharma@ayurspace.com",
        phone: "+91 98765 43210",
        doshaType: "Vata-Pitta",
        joinedDate: `${
          monthNames[joinDate.getMonth()]
        } ${joinDate.getFullYear()}`,
      });
    }
  }, [user, setUser]);

  const [selectedUnit, setSelectedUnit] = useState("Metric");
  const [feedbackText, setFeedbackText] = useState("");
  const [noteText, setNoteText] = useState("");

  const [healthGoals, setHealthGoals] = useState([
    { id: 1, title: "Better Sleep", icon: "moon-outline", selected: true },
    { id: 2, title: "Reduce Stress", icon: "heart-outline", selected: true },
    {
      id: 3,
      title: "Improve Digestion",
      icon: "restaurant-outline",
      selected: false,
    },
    {
      id: 4,
      title: "Boost Immunity",
      icon: "shield-checkmark-outline",
      selected: false,
    },
    {
      id: 5,
      title: "Weight Management",
      icon: "fitness-outline",
      selected: false,
    },
    { id: 6, title: "Mental Clarity", icon: "bulb-outline", selected: true },
  ]);

  const [searchHistory, setSearchHistory] = useState([
    { id: 1, query: "Turmeric benefits", time: "2 hours ago" },
    { id: 2, query: "Sleep remedies", time: "1 day ago" },
    { id: 3, query: "Stress relief herbs", time: "3 days ago" },
    { id: 4, query: "Ginger tea recipe", time: "1 week ago" },
  ]);

  const helpArticles = [
    { id: 1, title: "Getting Started with AyurSpace", category: "Basics" },
    { id: 2, title: "Understanding Doshas", category: "Ayurveda" },
    { id: 3, title: "How to Scan Plants", category: "Features" },
    { id: 4, title: "Creating Custom Remedies", category: "Features" },
    { id: 5, title: "Account & Privacy", category: "Settings" },
  ];

  const menuSections = [
    {
      title: t("profile.account"),
      items: [
        {
          id: "personal-info",
          label: t("profile.personalInfo"),
          icon: "person-outline",
          onPress: () => setEditProfileModal(true),
        },
        {
          id: "dosha",
          label: t("profile.doshaProfile"),
          icon: "analytics-outline",
          badge: user?.doshaType || "Not Set",
          onPress: () => setDoshaModal(true),
        },
        {
          id: "health",
          label: t("profile.healthGoalsSection"),
          icon: "fitness-outline",
          onPress: () => setHealthGoalsModal(true),
        },
      ],
    },
    {
      title: "Preferences",
      items: [
        {
          id: "notifications",
          label: t("profile.notifications"),
          icon: "notifications-outline",
          toggle: true,
          value: notifications,
          onToggle: setNotifications,
        },
        {
          id: "dark-mode",
          label: "Dark Mode",
          icon: "moon-outline",
          toggle: true,
          value: darkMode,
          onToggle: setDarkMode,
        },
        {
          id: "auto-backup",
          label: "Auto Backup",
          icon: "cloud-upload-outline",
          toggle: true,
          value: autoBackup,
          onToggle: setAutoBackup,
        },
        {
          id: "units",
          label: t("profile.unitsLabel"),
          icon: "speedometer-outline",
          badge: selectedUnit,
          onPress: () => setUnitsModal(true),
        },
      ],
    },
    {
      title: t("profile.content"),
      items: [
        {
          id: "saved",
          label: t("profile.savedPlants"),
          icon: "bookmark-outline",
          badge: (bookmarkedRemedies.length + favoritePlants.length).toString(),
          onPress: () => setSavedItemsModal(true),
        },
        {
          id: "history",
          label: t("profile.searchHistory"),
          icon: "time-outline",
          onPress: () => setHistoryModal(true),
        },
        {
          id: "notes",
          label: t("profile.myNotes"),
          icon: "document-text-outline",
          onPress: () => setNotesModal(true),
        },
      ],
    },
    {
      title: t("profile.support"),
      items: [
        {
          id: "help",
          label: t("profile.helpCenter"),
          icon: "help-circle-outline",
          onPress: () => setHelpModal(true),
        },
        {
          id: "feedback",
          label: t("profile.sendFeedback"),
          icon: "chatbox-ellipses-outline",
          onPress: () => setFeedbackModal(true),
        },
        {
          id: "about",
          label: t("profile.about"),
          icon: "information-circle-outline",
          onPress: () =>
            Alert.alert(
              "About AyurSpace",
              "Version 1.0.0\n\nYour holistic wellness companion powered by ancient Ayurvedic wisdom.\n\n© 2025 AyurSpace\nAll rights reserved."
            ),
        },
      ],
    },
  ];

  const handleLogout = useCallback(() => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          setUser(null);
          Alert.alert("Logged Out", "You have been logged out successfully");
        },
      },
    ]);
  }, [setUser]);

  const handleSaveFeedback = useCallback(() => {
    if (feedbackText.trim()) {
      Alert.alert(
        "Thank You!",
        "Your feedback has been submitted successfully."
      );
      setFeedbackText("");
      setFeedbackModal(false);
    } else {
      Alert.alert(
        "Empty Feedback",
        "Please enter your feedback before submitting."
      );
    }
  }, [feedbackText]);

  const handleSaveNote = useCallback(() => {
    if (noteText.trim()) {
      Alert.alert("Note Saved", "Your note has been saved successfully.");
      setNoteText("");
      setNotesModal(false);
    } else {
      Alert.alert("Empty Note", "Please enter some text before saving.");
    }
  }, [noteText]);

  const toggleHealthGoal = useCallback((goalId: number) => {
    setHealthGoals((prevGoals) =>
      prevGoals.map((goal) =>
        goal.id === goalId ? { ...goal, selected: !goal.selected } : goal
      )
    );
  }, []);

  const deleteSavedItem = useCallback(
    (itemId: string) => {
      const item = savedItems.find((i) => i.id === itemId);
      if (item) {
        if (item.type === "remedy") {
          toggleBookmark(itemId);
        } else {
          toggleFavorite(itemId);
        }
        Alert.alert("Removed", "Item removed from saved items");
      }
    },
    [savedItems, toggleBookmark, toggleFavorite]
  );

  const deleteHistoryItem = useCallback((itemId: number) => {
    setSearchHistory((prevHistory) =>
      prevHistory.filter((item) => item.id !== itemId)
    );
  }, []);

  const clearAllHistory = useCallback(() => {
    Alert.alert(
      "Clear History",
      "Are you sure you want to clear all search history?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: () => {
            setSearchHistory([]);
            Alert.alert("Cleared", "Search history cleared successfully");
          },
        },
      ]
    );
  }, []);

  // Render modal helper with keyboard support
  const renderModal = useCallback(
    (
      visible: boolean,
      onClose: () => void,
      title: string,
      children: React.ReactNode
    ) => (
      <Modal
        visible={visible}
        animationType="slide"
        transparent={true}
        onRequestClose={onClose}
        statusBarTranslucent
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <View style={styles.modalOverlay}>
            <Pressable style={styles.modalBackdrop} onPress={onClose} />
            <View style={styles.modalContainer}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{title}</Text>
                <TouchableOpacity
                  onPress={onClose}
                  style={styles.modalCloseButton}
                >
                  <Ionicons
                    name="close"
                    size={24}
                    color={DesignTokens.colors.text.primary}
                  />
                </TouchableOpacity>
              </View>
              <ScrollView
                style={styles.modalContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                {children}
              </ScrollView>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    ),
    []
  );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>{t("profile.title")}</Text>
          <Text style={styles.headerSubtitle}>{t("profile.subtitle")}</Text>
        </View>
        <TouchableOpacity
          onPress={() => setDrawerVisible(true)}
          style={styles.menuButton}
          activeOpacity={0.7}
        >
          <Ionicons
            name="menu"
            size={24}
            color={DesignTokens.colors.text.primary}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={48}
                color={DesignTokens.colors.primary[600]}
              />
            </View>
            <TouchableOpacity
              style={styles.editAvatarButton}
              activeOpacity={0.7}
            >
              <Ionicons
                name="camera"
                size={16}
                color={DesignTokens.colors.background.default}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{user?.name || "Guest User"}</Text>
            <Text style={styles.userEmail}>
              {user?.email || "guest@ayurspace.com"}
            </Text>
            <View style={styles.userMeta}>
              <Ionicons
                name="calendar-outline"
                size={14}
                color={DesignTokens.colors.text.tertiary}
              />
              <Text style={styles.userMetaText}>
                {t("profile.stats.joined")} {user?.joinedDate || "Recently"}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.editProfileButton}
            activeOpacity={0.7}
            onPress={() => setEditProfileModal(true)}
          >
            <Text style={styles.editProfileText}>
              {t("profile.editProfile")}
            </Text>
            <Ionicons
              name="chevron-forward"
              size={16}
              color={DesignTokens.colors.primary[600]}
            />
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View
              style={[
                styles.statIcon,
                { backgroundColor: DesignTokens.colors.primary[100] },
              ]}
            >
              <MaterialCommunityIcons
                name="flower-tulip"
                size={24}
                color={DesignTokens.colors.primary[600]}
              />
            </View>
            <Text style={styles.statValue}>{favoritePlants.length}</Text>
            <Text style={styles.statLabel}>
              {t("profile.plantsDiscovered")}
            </Text>
          </View>

          <View style={styles.statCard}>
            <View
              style={[
                styles.statIcon,
                { backgroundColor: DesignTokens.colors.secondary[100] },
              ]}
            >
              <Ionicons
                name="medical"
                size={24}
                color={DesignTokens.colors.secondary[600]}
              />
            </View>
            <Text style={styles.statValue}>{triedRemedies.length}</Text>
            <Text style={styles.statLabel}>{t("profile.remediesTried")}</Text>
          </View>

          <View style={styles.statCard}>
            <View
              style={[
                styles.statIcon,
                { backgroundColor: DesignTokens.colors.warning[100] },
              ]}
            >
              <Ionicons
                name="flame"
                size={24}
                color={DesignTokens.colors.warning[600]}
              />
            </View>
            <Text style={styles.statValue}>
              {bookmarkedRemedies.length + favoritePlants.length}
            </Text>
            <Text style={styles.statLabel}>{t("profile.savedItems")}</Text>
          </View>
        </View>

        {/* Menu Sections */}
        {menuSections.map((section) => (
          <View key={section.title} style={styles.menuSection}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.menuCard}>
              {section.items.map((item, itemIndex) => (
                <React.Fragment key={item.id}>
                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={"toggle" in item ? undefined : item.onPress}
                    activeOpacity={"toggle" in item ? 1 : 0.7}
                    disabled={"toggle" in item}
                  >
                    <View style={styles.menuItemLeft}>
                      <View style={styles.menuItemIcon}>
                        <Ionicons
                          name={item.icon as any}
                          size={22}
                          color={DesignTokens.colors.text.secondary}
                        />
                      </View>
                      <Text style={styles.menuItemLabel}>{item.label}</Text>
                    </View>

                    <View style={styles.menuItemRight}>
                      {item.badge && (
                        <View style={styles.badge}>
                          <Text style={styles.badgeText}>{item.badge}</Text>
                        </View>
                      )}
                      {"toggle" in item ? (
                        <Switch
                          value={item.value}
                          onValueChange={item.onToggle}
                          trackColor={{
                            false: DesignTokens.colors.border.light,
                            true: DesignTokens.colors.primary[300],
                          }}
                          thumbColor={
                            item.value
                              ? DesignTokens.colors.primary[600]
                              : DesignTokens.colors.background.secondary
                          }
                        />
                      ) : (
                        <Ionicons
                          name="chevron-forward"
                          size={20}
                          color={DesignTokens.colors.text.tertiary}
                        />
                      )}
                    </View>
                  </TouchableOpacity>
                  {itemIndex < section.items.length - 1 && (
                    <View style={styles.menuDivider} />
                  )}
                </React.Fragment>
              ))}
            </View>
          </View>
        ))}

        {/* Logout Button */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.7}
        >
          <Ionicons
            name="log-out-outline"
            size={22}
            color={DesignTokens.colors.error[600]}
          />
          <Text style={styles.logoutText}>{t("profile.logout")}</Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>AyurSpace v1.0.0</Text>
          <Text style={styles.footerSubtext}>
            Made with ❤️ for holistic wellness
          </Text>
        </View>

        <View style={{ height: DesignTokens.spacing.xl }} />
      </ScrollView>

      {/* Edit Profile Modal */}
      {renderModal(
        editProfileModal,
        () => setEditProfileModal(false),
        "Edit Profile",
        <View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Name</Text>
            <TextInput
              style={styles.formInput}
              value={user?.name || ""}
              onChangeText={(text) => setUser({ ...user, name: text })}
              placeholder="Enter your name"
            />
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Email</Text>
            <TextInput
              style={styles.formInput}
              value={user?.email || ""}
              onChangeText={(text) => setUser({ ...user, email: text })}
              placeholder="Enter your email"
              keyboardType="email-address"
            />
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Phone</Text>
            <TextInput
              style={styles.formInput}
              value={user?.phone || ""}
              onChangeText={(text) => setUser({ ...user, phone: text })}
              placeholder="Enter your phone"
              keyboardType="phone-pad"
            />
          </View>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => {
              Alert.alert("Success", "Profile updated successfully!");
              setEditProfileModal(false);
            }}
          >
            <Text style={styles.primaryButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Dosha Profile Modal */}
      {renderModal(
        doshaModal,
        () => setDoshaModal(false),
        "Dosha Profile",
        <View>
          <View style={styles.doshaCard}>
            <Text style={styles.doshaTitle}>Your Dosha Type</Text>
            <Text style={styles.doshaType}>{user?.doshaType || "Not Set"}</Text>
            <Text style={styles.doshaDescription}>
              Vata-Pitta types are creative, energetic, and quick-thinking. They
              benefit from grounding practices and cooling foods.
            </Text>
          </View>
          <View style={styles.doshaInfo}>
            <Text style={styles.doshaInfoTitle}>Characteristics:</Text>
            <Text style={styles.doshaInfoText}>• Creative and innovative</Text>
            <Text style={styles.doshaInfoText}>• Quick learner</Text>
            <Text style={styles.doshaInfoText}>• Energetic and active</Text>
            <Text style={styles.doshaInfoText}>• Sometimes anxious</Text>
          </View>
          <View style={styles.doshaInfo}>
            <Text style={styles.doshaInfoTitle}>Recommendations:</Text>
            <Text style={styles.doshaInfoText}>• Regular meal times</Text>
            <Text style={styles.doshaInfoText}>• Cooling foods</Text>
            <Text style={styles.doshaInfoText}>• Calming activities</Text>
            <Text style={styles.doshaInfoText}>• Adequate rest</Text>
          </View>
          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Retake Dosha Quiz</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Health Goals Modal */}
      {renderModal(
        healthGoalsModal,
        () => setHealthGoalsModal(false),
        "Health Goals",
        <View>
          <Text style={styles.modalDescription}>
            Select your wellness goals to get personalized recommendations
          </Text>
          {healthGoals.map((goal) => (
            <TouchableOpacity
              key={goal.id}
              style={styles.goalItem}
              onPress={() => toggleHealthGoal(goal.id)}
              activeOpacity={0.7}
            >
              <View style={styles.goalLeft}>
                <Ionicons
                  name={goal.icon as any}
                  size={24}
                  color={DesignTokens.colors.primary[600]}
                />
                <Text style={styles.goalTitle}>{goal.title}</Text>
              </View>
              <Ionicons
                name={goal.selected ? "checkbox" : "square-outline"}
                size={24}
                color={
                  goal.selected
                    ? DesignTokens.colors.primary[600]
                    : DesignTokens.colors.text.tertiary
                }
              />
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => {
              Alert.alert("Success", "Health goals updated successfully!");
              setHealthGoalsModal(false);
            }}
          >
            <Text style={styles.primaryButtonText}>Update Goals</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Units Modal */}
      {renderModal(
        unitsModal,
        () => setUnitsModal(false),
        "Units",
        <View>
          <Text style={styles.modalDescription}>
            Choose your preferred measurement system
          </Text>
          {["Metric", "Imperial"].map((unit) => (
            <TouchableOpacity
              key={unit}
              style={styles.unitOption}
              onPress={() => {
                setSelectedUnit(unit);
                setTimeout(() => setUnitsModal(false), 300);
              }}
            >
              <Text style={styles.unitText}>{unit}</Text>
              {selectedUnit === unit && (
                <Ionicons
                  name="checkmark-circle"
                  size={24}
                  color={DesignTokens.colors.primary[600]}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Saved Items Modal */}
      {renderModal(
        savedItemsModal,
        () => setSavedItemsModal(false),
        "Saved Items",
        <View>
          {savedItems.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons
                name="bookmark-outline"
                size={64}
                color={DesignTokens.colors.text.tertiary}
              />
              <Text style={styles.emptyStateText}>No saved items yet</Text>
            </View>
          ) : (
            savedItems.map((item) => (
              <View key={item.id} style={styles.savedItem}>
                <View style={styles.savedItemIcon}>
                  <Ionicons
                    name={item.type === "plant" ? "leaf" : "medical"}
                    size={24}
                    color={
                      item.type === "plant"
                        ? DesignTokens.colors.secondary[600]
                        : DesignTokens.colors.primary[600]
                    }
                  />
                </View>
                <View style={styles.savedItemInfo}>
                  <Text style={styles.savedItemName}>{item.name}</Text>
                  <Text style={styles.savedItemMeta}>Saved {item.saved}</Text>
                </View>
                <TouchableOpacity
                  onPress={() => deleteSavedItem(item.id)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="trash-outline"
                    size={20}
                    color={DesignTokens.colors.error[600]}
                  />
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>
      )}

      {/* History Modal */}
      {renderModal(
        historyModal,
        () => setHistoryModal(false),
        "Search History",
        <View>
          {searchHistory.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons
                name="time-outline"
                size={64}
                color={DesignTokens.colors.text.tertiary}
              />
              <Text style={styles.emptyStateText}>No search history</Text>
            </View>
          ) : (
            <>
              {searchHistory.map((item) => (
                <View key={item.id} style={styles.historyItem}>
                  <Ionicons
                    name="search"
                    size={20}
                    color={DesignTokens.colors.text.tertiary}
                  />
                  <View style={styles.historyInfo}>
                    <Text style={styles.historyQuery}>{item.query}</Text>
                    <Text style={styles.historyTime}>{item.time}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => deleteHistoryItem(item.id)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name="close"
                      size={20}
                      color={DesignTokens.colors.text.tertiary}
                    />
                  </TouchableOpacity>
                </View>
              ))}
              <TouchableOpacity
                style={styles.dangerButton}
                onPress={clearAllHistory}
                activeOpacity={0.7}
              >
                <Text style={styles.dangerButtonText}>Clear All History</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      )}

      {/* Notes Modal */}
      {renderModal(
        notesModal,
        () => setNotesModal(false),
        "My Notes",
        <View>
          <Text style={styles.modalDescription}>Add a new note</Text>
          <TextInput
            style={styles.noteInput}
            value={noteText}
            onChangeText={setNoteText}
            placeholder="Write your note here..."
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleSaveNote}
          >
            <Text style={styles.primaryButtonText}>Save Note</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Help Modal */}
      {renderModal(
        helpModal,
        () => setHelpModal(false),
        "Help Center",
        <View>
          <Text style={styles.modalDescription}>
            Browse help articles and FAQs
          </Text>
          {helpArticles.map((article) => (
            <TouchableOpacity key={article.id} style={styles.helpArticle}>
              <View style={styles.helpArticleIcon}>
                <Ionicons
                  name="document-text"
                  size={20}
                  color={DesignTokens.colors.primary[600]}
                />
              </View>
              <View style={styles.helpArticleInfo}>
                <Text style={styles.helpArticleTitle}>{article.title}</Text>
                <Text style={styles.helpArticleCategory}>
                  {article.category}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={DesignTokens.colors.text.tertiary}
              />
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Feedback Modal */}
      {renderModal(
        feedbackModal,
        () => setFeedbackModal(false),
        "Send Feedback",
        <View>
          <Text style={styles.modalDescription}>
            We'd love to hear from you!
          </Text>
          <TextInput
            style={styles.feedbackInput}
            value={feedbackText}
            onChangeText={setFeedbackText}
            placeholder="Share your thoughts, suggestions, or report issues..."
            multiline
            numberOfLines={8}
            textAlignVertical="top"
          />
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleSaveFeedback}
          >
            <Text style={styles.primaryButtonText}>Submit Feedback</Text>
          </TouchableOpacity>
        </View>
      )}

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
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Math.min(DesignTokens.spacing.xl, width * 0.05),
    paddingVertical: DesignTokens.spacing.md,
    backgroundColor: DesignTokens.colors.background.default,
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.border.light,
  },
  headerTitle: {
    fontSize: Math.min(DesignTokens.typography.size["2xl"], width * 0.06),
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    maxWidth: width * 0.6,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: DesignTokens.radius.base,
    backgroundColor: DesignTokens.colors.background.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: DesignTokens.spacing.md,
    paddingHorizontal: Math.min(DesignTokens.spacing.xl, width * 0.05),
    paddingBottom: 100, // Space for tab bar + extra padding
  },
  profileCard: {
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.xl,
    padding: DesignTokens.spacing.lg,
    marginBottom: DesignTokens.spacing.lg,
    ...DesignTokens.elevation.md,
    alignItems: "center",
  },
  avatarContainer: {
    position: "relative",
    marginBottom: DesignTokens.spacing.md,
  },
  avatar: {
    width: Math.min(96, width * 0.24),
    height: Math.min(96, width * 0.24),
    borderRadius: Math.min(48, width * 0.12),
    backgroundColor: DesignTokens.colors.primary[50],
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: DesignTokens.colors.primary[200],
  },
  editAvatarButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: DesignTokens.colors.primary[600],
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: DesignTokens.colors.background.default,
  },
  profileInfo: {
    alignItems: "center",
    marginBottom: DesignTokens.spacing.lg,
  },
  userName: {
    fontSize: DesignTokens.typography.size["2xl"],
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.xs,
  },
  userEmail: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    marginBottom: DesignTokens.spacing.sm,
  },
  userMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.xs,
  },
  userMetaText: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.tertiary,
  },
  editProfileButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.xs,
    paddingVertical: DesignTokens.spacing.sm,
    paddingHorizontal: DesignTokens.spacing.lg,
    borderRadius: DesignTokens.radius.full,
    backgroundColor: DesignTokens.colors.primary[50],
    borderWidth: 1,
    borderColor: DesignTokens.colors.primary[200],
  },
  editProfileText: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.primary[600],
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: DesignTokens.spacing.md,
    marginBottom: DesignTokens.spacing.xl,
  },
  statCard: {
    flex: 1,
    minWidth:
      width < 375
        ? "100%"
        : (width - DesignTokens.spacing.xl * 2 - DesignTokens.spacing.md * 2) /
          3,
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.lg,
    padding: DesignTokens.spacing.lg,
    alignItems: "center",
    borderWidth: 1,
    borderColor: DesignTokens.colors.border.light,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: DesignTokens.radius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: DesignTokens.spacing.sm,
  },
  statValue: {
    fontSize: DesignTokens.typography.size["2xl"],
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.xs,
  },
  statLabel: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.tertiary,
    textAlign: "center",
  },
  menuSection: {
    marginBottom: DesignTokens.spacing.xl,
  },
  sectionTitle: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.text.tertiary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: DesignTokens.spacing.md,
  },
  menuCard: {
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.lg,
    borderWidth: 1,
    borderColor: DesignTokens.colors.border.light,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: DesignTokens.spacing.lg,
    paddingVertical: DesignTokens.spacing.lg,
    minHeight: 64,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.md,
    flex: 1,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: DesignTokens.radius.md,
    backgroundColor: DesignTokens.colors.background.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  menuItemLabel: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "500",
    color: DesignTokens.colors.text.primary,
    flex: 1,
    flexWrap: "wrap",
  },
  menuItemRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.sm,
  },
  badge: {
    paddingHorizontal: DesignTokens.spacing.sm,
    paddingVertical: 4,
    borderRadius: DesignTokens.radius.full,
    backgroundColor: DesignTokens.colors.primary[50],
  },
  badgeText: {
    fontSize: DesignTokens.typography.size.xs,
    fontWeight: "600",
    color: DesignTokens.colors.primary[600],
  },
  menuDivider: {
    height: 1,
    backgroundColor: DesignTokens.colors.border.light,
    marginLeft: DesignTokens.spacing.lg + 40 + DesignTokens.spacing.md,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: DesignTokens.spacing.sm,
    backgroundColor: DesignTokens.colors.error[50],
    borderRadius: DesignTokens.radius.lg,
    paddingVertical: DesignTokens.spacing.md,
    paddingHorizontal: DesignTokens.spacing.lg,
    marginBottom: DesignTokens.spacing.xl,
    borderWidth: 1,
    borderColor: DesignTokens.colors.error[200],
  },
  logoutText: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.error[600],
  },
  footer: {
    alignItems: "center",
    paddingVertical: DesignTokens.spacing.xl,
  },
  footerText: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.text.tertiary,
    marginBottom: DesignTokens.spacing.xs,
  },
  footerSubtext: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.tertiary,
  },
  drawerOverlay: {
    flex: 1,
    flexDirection: "row",
  },
  drawerBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  drawerContainer: {
    width: width * 0.85,
    maxWidth: 400,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalBackdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContainer: {
    backgroundColor: DesignTokens.colors.background.default,
    borderTopLeftRadius: DesignTokens.radius.xl,
    borderTopRightRadius: DesignTokens.radius.xl,
    maxHeight: height * 0.9,
    minHeight: height * 0.5,
    ...DesignTokens.elevation.lg,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: DesignTokens.spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.border.light,
  },
  modalTitle: {
    fontSize: DesignTokens.typography.size.xl,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
  },
  modalCloseButton: {
    width: 40,
    height: 40,
    borderRadius: DesignTokens.radius.base,
    backgroundColor: DesignTokens.colors.background.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  modalContent: {
    padding: DesignTokens.spacing.xl,
  },
  modalDescription: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    marginBottom: DesignTokens.spacing.lg,
  },
  // Form Styles
  formGroup: {
    marginBottom: DesignTokens.spacing.lg,
  },
  formLabel: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.sm,
  },
  formInput: {
    backgroundColor: DesignTokens.colors.background.secondary,
    borderRadius: DesignTokens.radius.md,
    paddingHorizontal: DesignTokens.spacing.md,
    paddingVertical:
      Platform.OS === "ios" ? DesignTokens.spacing.md : DesignTokens.spacing.sm,
    fontSize: DesignTokens.typography.size.base,
    color: DesignTokens.colors.text.primary,
    borderWidth: 1,
    borderColor: DesignTokens.colors.border.light,
    minHeight: 48,
  },
  noteInput: {
    backgroundColor: DesignTokens.colors.background.secondary,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.md,
    fontSize: DesignTokens.typography.size.base,
    color: DesignTokens.colors.text.primary,
    borderWidth: 1,
    borderColor: DesignTokens.colors.border.light,
    minHeight: 120,
    maxHeight: 200,
    marginBottom: DesignTokens.spacing.lg,
  },
  feedbackInput: {
    backgroundColor: DesignTokens.colors.background.secondary,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.md,
    fontSize: DesignTokens.typography.size.base,
    color: DesignTokens.colors.text.primary,
    borderWidth: 1,
    borderColor: DesignTokens.colors.border.light,
    minHeight: 160,
    maxHeight: 250,
    marginBottom: DesignTokens.spacing.lg,
  },
  // Button Styles
  primaryButton: {
    backgroundColor: DesignTokens.colors.primary[600],
    borderRadius: DesignTokens.radius.md,
    paddingVertical: DesignTokens.spacing.md,
    paddingHorizontal: DesignTokens.spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    marginTop: DesignTokens.spacing.md,
    minHeight: 48,
    ...DesignTokens.elevation.sm,
  },
  primaryButtonText: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.background.default,
  },
  secondaryButton: {
    backgroundColor: DesignTokens.colors.background.secondary,
    borderRadius: DesignTokens.radius.md,
    paddingVertical: DesignTokens.spacing.md,
    paddingHorizontal: DesignTokens.spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    marginTop: DesignTokens.spacing.md,
    minHeight: 48,
    borderWidth: 1,
    borderColor: DesignTokens.colors.border.light,
  },
  secondaryButtonText: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
  },
  dangerButton: {
    backgroundColor: DesignTokens.colors.error[50],
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.md,
    alignItems: "center",
    marginTop: DesignTokens.spacing.lg,
    borderWidth: 1,
    borderColor: DesignTokens.colors.error[200],
  },
  dangerButtonText: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.error[600],
  },
  // Dosha Styles
  doshaCard: {
    backgroundColor: DesignTokens.colors.primary[50],
    borderRadius: DesignTokens.radius.lg,
    padding: DesignTokens.spacing.lg,
    marginBottom: DesignTokens.spacing.lg,
    alignItems: "center",
  },
  doshaTitle: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    marginBottom: DesignTokens.spacing.xs,
  },
  doshaType: {
    fontSize: DesignTokens.typography.size["3xl"],
    fontWeight: "700",
    color: DesignTokens.colors.primary[600],
    marginBottom: DesignTokens.spacing.md,
  },
  doshaDescription: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    textAlign: "center",
    lineHeight: 20,
  },
  doshaInfo: {
    marginBottom: DesignTokens.spacing.lg,
  },
  doshaInfoTitle: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.sm,
  },
  doshaInfoText: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    marginBottom: DesignTokens.spacing.xs,
  },
  // Goal Styles
  goalItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: DesignTokens.colors.background.secondary,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.md,
    marginBottom: DesignTokens.spacing.sm,
  },
  goalLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.md,
  },
  goalTitle: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "500",
    color: DesignTokens.colors.text.primary,
  },
  // Unit Styles
  unitOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: DesignTokens.colors.background.secondary,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.lg,
    marginBottom: DesignTokens.spacing.sm,
  },
  unitText: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "500",
    color: DesignTokens.colors.text.primary,
  },
  // Saved Item Styles
  savedItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.md,
    backgroundColor: DesignTokens.colors.background.secondary,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.md,
    marginBottom: DesignTokens.spacing.sm,
  },
  savedItemIcon: {
    width: 40,
    height: 40,
    borderRadius: DesignTokens.radius.md,
    backgroundColor: DesignTokens.colors.background.default,
    alignItems: "center",
    justifyContent: "center",
  },
  savedItemInfo: {
    flex: 1,
  },
  savedItemName: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
    marginBottom: 2,
  },
  savedItemMeta: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.tertiary,
  },
  // History Styles
  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.md,
    backgroundColor: DesignTokens.colors.background.secondary,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.md,
    marginBottom: DesignTokens.spacing.sm,
  },
  historyInfo: {
    flex: 1,
  },
  historyQuery: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "500",
    color: DesignTokens.colors.text.primary,
    marginBottom: 2,
  },
  historyTime: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.tertiary,
  },
  // Help Styles
  helpArticle: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.md,
    backgroundColor: DesignTokens.colors.background.secondary,
    borderRadius: DesignTokens.radius.md,
    padding: DesignTokens.spacing.md,
    marginBottom: DesignTokens.spacing.sm,
  },
  helpArticleIcon: {
    width: 40,
    height: 40,
    borderRadius: DesignTokens.radius.md,
    backgroundColor: DesignTokens.colors.primary[50],
    alignItems: "center",
    justifyContent: "center",
  },
  helpArticleInfo: {
    flex: 1,
  },
  helpArticleTitle: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
    marginBottom: 2,
  },
  helpArticleCategory: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.tertiary,
  },
  // Empty State Styles
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: DesignTokens.spacing.xxxl,
  },
  emptyStateText: {
    fontSize: DesignTokens.typography.size.base,
    color: DesignTokens.colors.text.tertiary,
    marginTop: DesignTokens.spacing.md,
  },
});
