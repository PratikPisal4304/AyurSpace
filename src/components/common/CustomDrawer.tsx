import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useRouter } from "expo-router";
import { DesignTokens } from "@/constants/DesignTokens";
import { useLanguageStore } from "@/store/useLanguageStore";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

interface DrawerProps {
  onClose: () => void;
}

export default function CustomDrawer({ onClose }: DrawerProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const { currentLanguage, setLanguage } = useLanguageStore();
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] =
    React.useState(false);
  const [pressedItem, setPressedItem] = React.useState<string | null>(null);
  const scaleAnims = React.useRef<{ [key: string]: Animated.Value }>({});

  // Initialize scale animations for each nav item
  const getScaleAnim = (id: string) => {
    if (!scaleAnims.current[id]) {
      scaleAnims.current[id] = new Animated.Value(1);
    }
    return scaleAnims.current[id];
  };

  const handleNavigation = (route: string) => {
    onClose();
    setTimeout(() => router.push(route as any), 300);
  };

  const handlePressIn = (id: string) => {
    setPressedItem(id);
    Animated.spring(getScaleAnim(id), {
      toValue: 0.95,
      useNativeDriver: true,
      tension: 300,
      friction: 10,
    }).start();
  };

  const handlePressOut = (id: string) => {
    setPressedItem(null);
    Animated.spring(getScaleAnim(id), {
      toValue: 1,
      useNativeDriver: true,
      tension: 300,
      friction: 10,
    }).start();
  };

  const handleLanguageChange = async (lang: "en" | "hi" | "mr") => {
    await setLanguage(lang);
    setIsLanguageDropdownOpen(false);
  };

  const toggleLanguageDropdown = () => {
    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
  };

  const mainNavItems = [
    {
      id: "home",
      label: t("navigation.home"),
      icon: "home" as const,
      route: "/(tabs)/home",
      gradient: ["#059669", "#10b981"],
      description: "Your wellness dashboard",
    },
    {
      id: "discover",
      label: t("navigation.discover"),
      icon: "leaf" as const,
      route: "/(tabs)/discover",
      gradient: ["#0891b2", "#06b6d4"],
      description: "Explore Ayurvedic herbs",
    },
    {
      id: "remedies",
      label: t("navigation.remedies"),
      icon: "medical" as const,
      route: "/(tabs)/remedies",
      gradient: ["#d97706", "#f59e0b"],
      description: "Natural healing solutions",
    },
    {
      id: "profile",
      label: t("navigation.profile"),
      icon: "person" as const,
      route: "/(tabs)/profile",
      gradient: ["#7c3aed", "#8b5cf6"],
      description: "Manage your account",
    },
  ];

  const quickAccessItems = [
    {
      id: "camera",
      label: t("navigation.camera"),
      icon: "camera" as const,
      route: "/(tabs)/camera",
      color: DesignTokens.colors.primary[600],
    },
    {
      id: "chat",
      label: t("navigation.chat"),
      icon: "chatbubbles" as const,
      route: "/(tabs)/chat",
      color: DesignTokens.colors.secondary[600],
    },
    {
      id: "wellness",
      label: t("navigation.wellness"),
      icon: "fitness" as const,
      route: "/(tabs)/wellness",
      color: DesignTokens.colors.warning[600],
    },
  ];

  const languages = [
    { code: "en" as const, name: "English", nativeName: "English" },
    { code: "hi" as const, name: "Hindi", nativeName: "हिंदी" },
    { code: "mr" as const, name: "Marathi", nativeName: "मराठी" },
  ];

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoContainer}>
            <MaterialCommunityIcons
              name="flower-tulip"
              size={32}
              color={DesignTokens.colors.primary[600]}
            />
          </View>
          <View>
            <Text style={styles.brandName}>AyurSpace</Text>
            <Text style={styles.brandTagline}>Holistic Wellness</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={onClose}
          style={styles.closeButton}
          activeOpacity={0.7}
        >
          <Ionicons
            name="close"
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
        {/* Main Navigation */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons
              name="compass"
              size={20}
              color={DesignTokens.colors.primary[600]}
            />
            <Text style={styles.sectionTitle}>Navigation</Text>
          </View>
          <View style={styles.mainNavList}>
            {mainNavItems.map((item, index) => (
              <Animated.View
                key={item.id}
                style={{
                  transform: [{ scale: getScaleAnim(item.id) }],
                }}
              >
                <TouchableOpacity
                  style={styles.mainNavCard}
                  onPressIn={() => handlePressIn(item.id)}
                  onPressOut={() => handlePressOut(item.id)}
                  onPress={() => handleNavigation(item.route)}
                  activeOpacity={1}
                >
                  <LinearGradient
                    colors={[item.gradient[0] + "15", item.gradient[1] + "08"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.mainNavGradient}
                  >
                    <View style={styles.mainNavContent}>
                      <View
                        style={[
                          styles.mainNavIconContainer,
                          {
                            backgroundColor: item.gradient[0] + "25",
                            shadowColor: item.gradient[0],
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.3,
                            shadowRadius: 8,
                            elevation: 4,
                          },
                        ]}
                      >
                        <Ionicons
                          name={item.icon}
                          size={26}
                          color={item.gradient[0]}
                        />
                      </View>
                      <View style={styles.mainNavTextContainer}>
                        <Text style={styles.mainNavLabel}>{item.label}</Text>
                        <Text style={styles.mainNavDescription}>
                          {item.description}
                        </Text>
                      </View>
                      <Ionicons
                        name="chevron-forward"
                        size={20}
                        color={item.gradient[0]}
                        style={{ opacity: 0.6 }}
                      />
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* Quick Access */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickAccessList}>
            {quickAccessItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.quickAccessItem}
                onPress={() => handleNavigation(item.route)}
                activeOpacity={0.7}
              >
                <View style={styles.quickAccessLeft}>
                  <View
                    style={[
                      styles.quickAccessIcon,
                      { backgroundColor: item.color + "15" },
                    ]}
                  >
                    <Ionicons name={item.icon} size={22} color={item.color} />
                  </View>
                  <Text style={styles.quickAccessLabel}>{item.label}</Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={DesignTokens.colors.text.tertiary}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Language Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Language / भाषा / भाषा</Text>
          <View style={styles.languageDropdownContainer}>
            {/* Dropdown Trigger */}
            <TouchableOpacity
              style={styles.languageDropdownTrigger}
              onPress={toggleLanguageDropdown}
              activeOpacity={0.7}
            >
              <View style={styles.languageDropdownLeft}>
                <View style={styles.languageIconContainer}>
                  <Ionicons
                    name="language"
                    size={24}
                    color={DesignTokens.colors.primary[600]}
                  />
                </View>
                <View style={styles.languageDropdownInfo}>
                  <Text style={styles.languageDropdownLabel}>
                    {languages.find((l) => l.code === currentLanguage)?.name}
                  </Text>
                  <Text style={styles.languageDropdownNative}>
                    {
                      languages.find((l) => l.code === currentLanguage)
                        ?.nativeName
                    }
                  </Text>
                </View>
              </View>
              <Ionicons
                name={isLanguageDropdownOpen ? "chevron-up" : "chevron-down"}
                size={24}
                color={DesignTokens.colors.text.secondary}
              />
            </TouchableOpacity>

            {/* Dropdown Menu */}
            {isLanguageDropdownOpen && (
              <View style={styles.languageDropdownMenu}>
                {languages.map((lang) => {
                  const isActive = currentLanguage === lang.code;
                  return (
                    <TouchableOpacity
                      key={lang.code}
                      style={[
                        styles.languageDropdownItem,
                        isActive && styles.languageDropdownItemActive,
                      ]}
                      onPress={() => handleLanguageChange(lang.code)}
                      activeOpacity={0.7}
                    >
                      <View style={styles.languageDropdownItemInfo}>
                        <Text
                          style={[
                            styles.languageDropdownItemName,
                            isActive && styles.languageDropdownItemNameActive,
                          ]}
                        >
                          {lang.name}
                        </Text>
                        <Text
                          style={[
                            styles.languageDropdownItemNative,
                            isActive && styles.languageDropdownItemNativeActive,
                          ]}
                        >
                          {lang.nativeName}
                        </Text>
                      </View>
                      {isActive && (
                        <Ionicons
                          name="checkmark-circle"
                          size={24}
                          color={DesignTokens.colors.primary[600]}
                        />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
          </View>
        </View>

        {/* Help & Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Help & Support</Text>
          <View style={styles.supportContainer}>
            <TouchableOpacity
              style={styles.supportItem}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <View style={styles.supportLeft}>
                <Ionicons
                  name="help-circle-outline"
                  size={24}
                  color={DesignTokens.colors.text.secondary}
                />
                <Text style={styles.supportLabel}>{t("navigation.help")}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={DesignTokens.colors.text.tertiary}
              />
            </TouchableOpacity>

            <View style={styles.supportDivider} />

            <TouchableOpacity
              style={styles.supportItem}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <View style={styles.supportLeft}>
                <Ionicons
                  name="information-circle-outline"
                  size={24}
                  color={DesignTokens.colors.text.secondary}
                />
                <Text style={styles.supportLabel}>{t("navigation.about")}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={DesignTokens.colors.text.tertiary}
              />
            </TouchableOpacity>

            <View style={styles.supportDivider} />

            <TouchableOpacity
              style={styles.supportItem}
              onPress={() => handleNavigation("/(tabs)/profile")}
              activeOpacity={0.7}
            >
              <View style={styles.supportLeft}>
                <Ionicons
                  name="settings-outline"
                  size={24}
                  color={DesignTokens.colors.text.secondary}
                />
                <Text style={styles.supportLabel}>
                  {t("navigation.settings")}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={DesignTokens.colors.text.tertiary}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerVersion}>Version 1.0.0</Text>
          <Text style={styles.footerCopyright}>© 2025 AyurSpace</Text>
          <Text style={styles.footerTagline}>
            Your journey to holistic wellness begins here
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DesignTokens.colors.background.default,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: DesignTokens.spacing.xl,
    paddingVertical: DesignTokens.spacing.lg,
    backgroundColor: DesignTokens.colors.background.default,
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.border.light,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.md,
  },
  logoContainer: {
    width: 48,
    height: 48,
    borderRadius: DesignTokens.radius.md,
    backgroundColor: DesignTokens.colors.primary[50],
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    fontSize: DesignTokens.typography.size.xl,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    letterSpacing: -0.5,
  },
  brandTagline: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.tertiary,
    marginTop: 2,
  },
  closeButton: {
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
    padding: DesignTokens.spacing.xl,
    paddingBottom: DesignTokens.spacing.xxxl,
  },
  section: {
    marginBottom: DesignTokens.spacing.xxl,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.sm,
    marginBottom: DesignTokens.spacing.lg,
  },
  sectionTitle: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.text.tertiary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  mainNavList: {
    gap: DesignTokens.spacing.md,
  },
  mainNavCard: {
    borderRadius: DesignTokens.radius.xl,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: DesignTokens.colors.border.light,
  },
  mainNavGradient: {
    borderRadius: DesignTokens.radius.xl,
  },
  mainNavContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: DesignTokens.spacing.lg,
    gap: DesignTokens.spacing.md,
  },
  mainNavIconContainer: {
    width: 56,
    height: 56,
    borderRadius: DesignTokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  mainNavTextContainer: {
    flex: 1,
  },
  mainNavLabel: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: 2,
  },
  mainNavDescription: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.secondary,
  },
  mainNavGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: DesignTokens.spacing.md,
  },
  quickAccessList: {
    backgroundColor: DesignTokens.colors.background.secondary,
    borderRadius: DesignTokens.radius.lg,
    borderWidth: 1,
    borderColor: DesignTokens.colors.border.light,
    overflow: "hidden",
  },
  quickAccessItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: DesignTokens.spacing.lg,
    paddingVertical: DesignTokens.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.border.light,
  },
  quickAccessLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.md,
  },
  quickAccessIcon: {
    width: 44,
    height: 44,
    borderRadius: DesignTokens.radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  quickAccessLabel: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
  },
  // Language Dropdown Styles
  languageDropdownContainer: {
    backgroundColor: DesignTokens.colors.background.secondary,
    borderRadius: DesignTokens.radius.lg,
    borderWidth: 1,
    borderColor: DesignTokens.colors.border.light,
    overflow: "hidden",
  },
  languageDropdownTrigger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: DesignTokens.spacing.lg,
  },
  languageDropdownLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.md,
    flex: 1,
  },
  languageIconContainer: {
    width: 48,
    height: 48,
    borderRadius: DesignTokens.radius.md,
    backgroundColor: DesignTokens.colors.primary[50],
    alignItems: "center",
    justifyContent: "center",
  },
  languageDropdownInfo: {
    flex: 1,
  },
  languageDropdownLabel: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
    marginBottom: 2,
  },
  languageDropdownNative: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
  },
  languageDropdownMenu: {
    borderTopWidth: 1,
    borderTopColor: DesignTokens.colors.border.light,
  },
  languageDropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: DesignTokens.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.border.light,
  },
  languageDropdownItemActive: {
    backgroundColor: DesignTokens.colors.primary[50],
  },
  languageDropdownItemInfo: {
    flex: 1,
  },
  languageDropdownItemName: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.text.secondary,
    marginBottom: 2,
  },
  languageDropdownItemNameActive: {
    color: DesignTokens.colors.primary[700],
  },
  languageDropdownItemNative: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.tertiary,
  },
  languageDropdownItemNativeActive: {
    color: DesignTokens.colors.primary[600],
  },
  supportContainer: {
    backgroundColor: DesignTokens.colors.background.secondary,
    borderRadius: DesignTokens.radius.lg,
    borderWidth: 1,
    borderColor: DesignTokens.colors.border.light,
    overflow: "hidden",
  },
  supportItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: DesignTokens.spacing.lg,
    paddingVertical: DesignTokens.spacing.md,
  },
  supportLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.md,
  },
  supportLabel: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "500",
    color: DesignTokens.colors.text.primary,
  },
  supportDivider: {
    height: 1,
    backgroundColor: DesignTokens.colors.border.light,
    marginHorizontal: DesignTokens.spacing.lg,
  },
  footer: {
    alignItems: "center",
    paddingTop: DesignTokens.spacing.xl,
  },
  footerVersion: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "500",
    color: DesignTokens.colors.text.tertiary,
    marginBottom: DesignTokens.spacing.xs,
  },
  footerCopyright: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.tertiary,
    marginBottom: DesignTokens.spacing.sm,
  },
  footerTagline: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.tertiary,
    fontStyle: "italic",
    textAlign: "center",
    paddingHorizontal: DesignTokens.spacing.xl,
  },
});
