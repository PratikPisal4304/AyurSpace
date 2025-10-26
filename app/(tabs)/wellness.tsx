import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize, BorderRadius } from "@/constants/Colors";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { WELLNESS_TIPS, DAILY_ROUTINES } from "../../src/data/wellnessData";
import { DOSHA_DATA } from "../../src/data/doshaData";

const { width } = Dimensions.get("window");

const dailyTips = [
  {
    id: "1",
    title: "Morning Routine",
    subtitle: "प्रातःकाल दिनचर्या",
    icon: "sunny",
    tips: ["Drink warm water", "Oil pulling", "Yoga practice", "Meditation"],
    color: Colors.sacred.turmeric,
  },
  {
    id: "2",
    title: "Diet Balance",
    subtitle: "आहार संतुलन",
    icon: "nutrition",
    tips: ["Eat seasonal", "Warm foods", "Six tastes", "Mindful eating"],
    color: Colors.pitta[500],
  },
  {
    id: "3",
    title: "Sleep Hygiene",
    subtitle: "निद्रा स्वच्छता",
    icon: "moon",
    tips: ["Early bedtime", "No screens", "Chamomile tea", "Gentle massage"],
    color: Colors.vata[500],
  },
];

const doshaQuiz = [
  {
    id: "1",
    question: "How would you describe your body frame?",
    options: ["Slim, light", "Medium, athletic", "Heavy, solid"],
    dosha: ["Vata", "Pitta", "Kapha"],
  },
  {
    id: "2",
    question: "What is your skin type?",
    options: ["Dry, rough", "Warm, sensitive", "Oily, smooth"],
    dosha: ["Vata", "Pitta", "Kapha"],
  },
  {
    id: "3",
    question: "How do you handle stress?",
    options: ["Anxious, worried", "Irritable, angry", "Calm, withdrawn"],
    dosha: ["Vata", "Pitta", "Kapha"],
  },
];

const healthMetrics = [
  {
    label: "Water Intake",
    value: "6/8",
    unit: "glasses",
    icon: "water",
    color: Colors.accent.peacock,
  },
  {
    label: "Sleep",
    value: "7.5",
    unit: "hours",
    icon: "moon",
    color: Colors.vata[500],
  },
  {
    label: "Meditation",
    value: "15",
    unit: "mins",
    icon: "flower",
    color: Colors.pitta[500],
  },
  {
    label: "Exercise",
    value: "30",
    unit: "mins",
    icon: "fitness",
    color: Colors.sacred.saffron,
  },
];

export default function WellnessScreen() {
  const [selectedTip, setSelectedTip] = useState(dailyTips[0].id);
  const [waterIntake, setWaterIntake] = useState(6);
  const [meditationMins, setMeditationMins] = useState(15);
  const [exerciseMins, setExerciseMins] = useState(30);
  const [sleepHours, setSleepHours] = useState(7.5);
  const [completedTips, setCompletedTips] = useState<string[]>([]);

  const updateMetric = (metric: string, increment: boolean) => {
    switch (metric) {
      case "water":
        setWaterIntake((prev) =>
          Math.max(0, Math.min(12, prev + (increment ? 1 : -1)))
        );
        break;
      case "meditation":
        setMeditationMins((prev) =>
          Math.max(0, Math.min(120, prev + (increment ? 5 : -5)))
        );
        break;
      case "exercise":
        setExerciseMins((prev) =>
          Math.max(0, Math.min(180, prev + (increment ? 10 : -10)))
        );
        break;
      case "sleep":
        setSleepHours((prev) =>
          Math.max(0, Math.min(12, prev + (increment ? 0.5 : -0.5)))
        );
        break;
    }
  };

  const toggleTipCompletion = (tipId: string) => {
    setCompletedTips((prev) =>
      prev.includes(tipId)
        ? prev.filter((id) => id !== tipId)
        : [...prev, tipId]
    );
  };

  const getProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Wellness</Text>
          <Text style={styles.headerSubtitle}>स्वास्थ्य</Text>
        </View>

        {/* Daily Health Tracker with Interactive Controls */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Progress</Text>
            <Text style={styles.dateText}>
              {new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </Text>
          </View>
          <Card style={styles.trackerCard}>
            {/* Water Intake */}
            <View style={styles.trackerItem}>
              <View style={styles.trackerHeader}>
                <View style={styles.trackerIconContainer}>
                  <Ionicons
                    name="water"
                    size={24}
                    color={Colors.accent.peacock}
                  />
                </View>
                <View style={styles.trackerInfo}>
                  <Text style={styles.trackerLabel}>Water Intake</Text>
                  <Text style={styles.trackerValue}>
                    {waterIntake}/8 glasses
                  </Text>
                </View>
              </View>
              <View style={styles.progressBarContainer}>
                <View
                  style={[
                    styles.progressBar,
                    { width: `${getProgress(waterIntake, 8)}%` },
                    { backgroundColor: Colors.accent.peacock },
                  ]}
                />
              </View>
              <View style={styles.trackerControls}>
                <TouchableOpacity
                  style={styles.controlButton}
                  onPress={() => updateMetric("water", false)}
                >
                  <Ionicons name="remove" size={20} color={Colors.white} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.controlButton}
                  onPress={() => updateMetric("water", true)}
                >
                  <Ionicons name="add" size={20} color={Colors.white} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Sleep Hours */}
            <View style={styles.trackerItem}>
              <View style={styles.trackerHeader}>
                <View style={styles.trackerIconContainer}>
                  <Ionicons name="moon" size={24} color={Colors.vata[500]} />
                </View>
                <View style={styles.trackerInfo}>
                  <Text style={styles.trackerLabel}>Sleep</Text>
                  <Text style={styles.trackerValue}>{sleepHours} hours</Text>
                </View>
              </View>
              <View style={styles.progressBarContainer}>
                <View
                  style={[
                    styles.progressBar,
                    { width: `${getProgress(sleepHours, 8)}%` },
                    { backgroundColor: Colors.vata[500] },
                  ]}
                />
              </View>
              <View style={styles.trackerControls}>
                <TouchableOpacity
                  style={styles.controlButton}
                  onPress={() => updateMetric("sleep", false)}
                >
                  <Ionicons name="remove" size={20} color={Colors.white} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.controlButton}
                  onPress={() => updateMetric("sleep", true)}
                >
                  <Ionicons name="add" size={20} color={Colors.white} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Meditation */}
            <View style={styles.trackerItem}>
              <View style={styles.trackerHeader}>
                <View style={styles.trackerIconContainer}>
                  <Ionicons name="flower" size={24} color={Colors.pitta[500]} />
                </View>
                <View style={styles.trackerInfo}>
                  <Text style={styles.trackerLabel}>Meditation</Text>
                  <Text style={styles.trackerValue}>{meditationMins} mins</Text>
                </View>
              </View>
              <View style={styles.progressBarContainer}>
                <View
                  style={[
                    styles.progressBar,
                    { width: `${getProgress(meditationMins, 30)}%` },
                    { backgroundColor: Colors.pitta[500] },
                  ]}
                />
              </View>
              <View style={styles.trackerControls}>
                <TouchableOpacity
                  style={styles.controlButton}
                  onPress={() => updateMetric("meditation", false)}
                >
                  <Ionicons name="remove" size={20} color={Colors.white} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.controlButton}
                  onPress={() => updateMetric("meditation", true)}
                >
                  <Ionicons name="add" size={20} color={Colors.white} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Exercise */}
            <View style={styles.trackerItem}>
              <View style={styles.trackerHeader}>
                <View style={styles.trackerIconContainer}>
                  <Ionicons
                    name="fitness"
                    size={24}
                    color={Colors.sacred.saffron}
                  />
                </View>
                <View style={styles.trackerInfo}>
                  <Text style={styles.trackerLabel}>Exercise</Text>
                  <Text style={styles.trackerValue}>{exerciseMins} mins</Text>
                </View>
              </View>
              <View style={styles.progressBarContainer}>
                <View
                  style={[
                    styles.progressBar,
                    { width: `${getProgress(exerciseMins, 60)}%` },
                    { backgroundColor: Colors.sacred.saffron },
                  ]}
                />
              </View>
              <View style={styles.trackerControls}>
                <TouchableOpacity
                  style={styles.controlButton}
                  onPress={() => updateMetric("exercise", false)}
                >
                  <Ionicons name="remove" size={20} color={Colors.white} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.controlButton}
                  onPress={() => updateMetric("exercise", true)}
                >
                  <Ionicons name="add" size={20} color={Colors.white} />
                </TouchableOpacity>
              </View>
            </View>
          </Card>
        </View>

        {/* Daily Tips Carousel with Completion */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Daily Ayurvedic Tips</Text>
            <Text style={styles.completionText}>
              {completedTips.length}/{dailyTips.length * 4} completed
            </Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tipsContainer}
          >
            {dailyTips.map((tip) => (
              <Card
                key={tip.id}
                style={[
                  styles.tipCard,
                  selectedTip === tip.id && styles.tipCardActive,
                ]}
              >
                <TouchableOpacity onPress={() => setSelectedTip(tip.id)}>
                  <View
                    style={[
                      styles.tipIcon,
                      { backgroundColor: tip.color + "20" },
                    ]}
                  >
                    <Ionicons
                      name={tip.icon as any}
                      size={32}
                      color={tip.color}
                    />
                  </View>
                  <Text style={styles.tipTitle}>{tip.title}</Text>
                  <Text style={styles.tipSubtitle}>{tip.subtitle}</Text>
                </TouchableOpacity>
                <View style={styles.tipsList}>
                  {tip.tips.map((item, index) => {
                    const tipKey = `${tip.id}-${index}`;
                    const isCompleted = completedTips.includes(tipKey);
                    return (
                      <TouchableOpacity
                        key={index}
                        style={styles.tipItem}
                        onPress={() => toggleTipCompletion(tipKey)}
                      >
                        <View
                          style={[
                            styles.tipCheckbox,
                            isCompleted && styles.tipCheckboxChecked,
                            { borderColor: tip.color },
                            isCompleted && { backgroundColor: tip.color },
                          ]}
                        >
                          {isCompleted && (
                            <Ionicons
                              name="checkmark"
                              size={14}
                              color={Colors.white}
                            />
                          )}
                        </View>
                        <Text
                          style={[
                            styles.tipText,
                            isCompleted && styles.tipTextCompleted,
                          ]}
                        >
                          {item}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </Card>
            ))}
          </ScrollView>
        </View>

        {/* Dosha Assessment */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Know Your Dosha</Text>
            <Text style={styles.sectionSubtitle}>अपना दोष जानें</Text>
          </View>
          <Card style={styles.doshaCard}>
            <View style={styles.doshaHeader}>
              <MaterialCommunityIcons
                name="yoga"
                size={48}
                color={Colors.sacred.saffron}
              />
              <Text style={styles.doshaTitle}>Discover Your Constitution</Text>
              <Text style={styles.doshaDescription}>
                Take a quick assessment to understand your unique Ayurvedic body
                type and get personalized recommendations
              </Text>
            </View>
            <Button
              title="Start Assessment"
              variant="primary"
              onPress={() => console.log("Start assessment")}
            />
          </Card>
        </View>

        {/* Seasonal Guide */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Seasonal Wellness</Text>
          <Card style={styles.seasonCard}>
            <View style={styles.seasonHeader}>
              <MaterialCommunityIcons
                name="weather-partly-cloudy"
                size={40}
                color={Colors.sacred.turmeric}
              />
              <View style={styles.seasonInfo}>
                <Text style={styles.seasonTitle}>Autumn Season</Text>
                <Text style={styles.seasonSubtitle}>शरद ऋतु</Text>
              </View>
            </View>
            <View style={styles.seasonDivider} />
            <View style={styles.seasonContent}>
              <Text style={styles.seasonLabel}>Dominant Dosha:</Text>
              <View style={styles.seasonDoshas}>
                <View style={styles.seasonDoshaBadge}>
                  <Text style={styles.seasonDoshaText}>Vata ↑</Text>
                </View>
              </View>
              <Text style={[styles.seasonLabel, { marginTop: Spacing.md }]}>
                Recommendations:
              </Text>
              {[
                "Eat warm, cooked foods",
                "Increase healthy fats",
                "Practice grounding yoga",
                "Maintain regular routine",
              ].map((item, index) => (
                <View key={index} style={styles.recommendationItem}>
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    color={Colors.sacred.tulsi}
                  />
                  <Text style={styles.recommendationText}>{item}</Text>
                </View>
              ))}
            </View>
          </Card>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: Colors.pitta[100] },
                ]}
              >
                <MaterialCommunityIcons
                  name="meditation"
                  size={28}
                  color={Colors.pitta[600]}
                />
              </View>
              <Text style={styles.actionText}>Meditation</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: Colors.vata[100] },
                ]}
              >
                <MaterialCommunityIcons
                  name="yoga"
                  size={28}
                  color={Colors.vata[600]}
                />
              </View>
              <Text style={styles.actionText}>Yoga</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: Colors.kapha[100] },
                ]}
              >
                <Ionicons
                  name="restaurant"
                  size={28}
                  color={Colors.kapha[600]}
                />
              </View>
              <Text style={styles.actionText}>Recipes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: Colors.accent.peacock + "20" },
                ]}
              >
                <Ionicons
                  name="journal"
                  size={28}
                  color={Colors.accent.peacock}
                />
              </View>
              <Text style={styles.actionText}>Journal</Text>
            </TouchableOpacity>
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
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: "bold",
    color: Colors.sacred.saffron,
  },
  headerSubtitle: {
    fontSize: 18,
    color: Colors.neutral[600],
    marginTop: 4,
  },
  section: {
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: Colors.neutral[600],
  },
  dateText: {
    fontSize: 14,
    color: Colors.neutral[500],
    fontWeight: "600",
  },
  completionText: {
    fontSize: 14,
    color: Colors.sacred.saffron,
    fontWeight: "600",
  },
  trackerCard: {
    padding: Spacing.lg,
  },
  trackerItem: {
    marginBottom: Spacing.lg,
  },
  trackerHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  trackerIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.background.lotus,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm,
  },
  trackerInfo: {
    flex: 1,
  },
  trackerLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.neutral[900],
    marginBottom: 2,
  },
  trackerValue: {
    fontSize: 14,
    color: Colors.neutral[600],
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: Colors.neutral[200],
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: BorderRadius.sm,
  },
  trackerControls: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  controlButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.sacred.saffron,
    alignItems: "center",
    justifyContent: "center",
  },
  metricsCard: {
    padding: Spacing.lg,
  },
  metricsGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  metricItem: {
    alignItems: "center",
  },
  metricIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  metricUnit: {
    fontSize: 12,
    color: Colors.neutral[600],
  },
  metricLabel: {
    fontSize: 12,
    color: Colors.neutral[500],
    marginTop: 4,
    textAlign: "center",
  },
  tipsContainer: {
    paddingRight: Spacing.lg,
    gap: Spacing.md,
  },
  tipCard: {
    width: width * 0.75,
    padding: Spacing.lg,
    marginRight: Spacing.md,
  },
  tipCardActive: {
    borderWidth: 2,
    borderColor: Colors.sacred.saffron,
  },
  tipIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  tipTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  tipSubtitle: {
    fontSize: 14,
    color: Colors.neutral[600],
    marginTop: 4,
    marginBottom: Spacing.md,
  },
  tipsList: {
    gap: Spacing.sm,
  },
  tipItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.xs,
  },
  tipCheckbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: Colors.neutral[300],
    marginRight: Spacing.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  tipCheckboxChecked: {
    backgroundColor: Colors.sacred.saffron,
    borderColor: Colors.sacred.saffron,
    borderWidth: 0,
  },
  tipBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: Spacing.sm,
  },
  tipText: {
    fontSize: 13,
    color: Colors.neutral[700],
    flex: 1,
  },
  tipTextCompleted: {
    textDecorationLine: "line-through",
    color: Colors.neutral[400],
  },
  doshaCard: {
    padding: Spacing.xl,
    alignItems: "center",
  },
  doshaHeader: {
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  doshaTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  doshaDescription: {
    fontSize: 14,
    color: Colors.neutral[600],
    textAlign: "center",
    lineHeight: 22,
  },
  seasonCard: {
    padding: Spacing.lg,
  },
  seasonHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  seasonInfo: {
    flex: 1,
  },
  seasonTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  seasonSubtitle: {
    fontSize: 14,
    color: Colors.neutral[600],
    marginTop: 2,
  },
  seasonDivider: {
    height: 1,
    backgroundColor: Colors.neutral[200],
    marginVertical: Spacing.md,
  },
  seasonContent: {},
  seasonLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[700],
    marginBottom: Spacing.xs,
  },
  seasonDoshas: {
    flexDirection: "row",
    gap: Spacing.xs,
  },
  seasonDoshaBadge: {
    backgroundColor: Colors.vata[100],
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  seasonDoshaText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.vata[700],
  },
  recommendationItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  recommendationText: {
    fontSize: 14,
    color: Colors.neutral[700],
    flex: 1,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  actionCard: {
    width: (width - Spacing.lg * 2 - Spacing.md) / 2,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    alignItems: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  actionText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[700],
  },
});
