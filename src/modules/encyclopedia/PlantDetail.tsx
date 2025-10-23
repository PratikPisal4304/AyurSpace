import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize } from "@/constants/Colors";
import { Card } from "@/components/common/Card";

interface PlantDetailProps {
  plantId: string;
}

export default function PlantDetailScreen({ plantId }: PlantDetailProps) {
  const plant = {
    id: plantId,
    name: "Tulsi (Holy Basil)",
    scientificName: "Ocimum sanctum",
    doshas: ["Vata", "Kapha"],
    properties: [
      "Antibacterial",
      "Antiviral",
      "Adaptogenic",
      "Immunomodulator",
    ],
    benefits: [
      "Boosts immunity",
      "Reduces stress and anxiety",
      "Improves respiratory health",
      "Supports cardiovascular health",
      "Has anti-inflammatory properties",
    ],
    usage: [
      "Consume 2-3 fresh leaves daily on empty stomach",
      "Brew as tea with honey and ginger",
      "Use in aromatherapy for stress relief",
    ],
    precautions: [
      "Consult doctor if pregnant or breastfeeding",
      "May lower blood sugar levels",
      "Avoid before surgery",
    ],
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image
          source={{ uri: "https://via.placeholder.com/400x250" }}
          style={styles.image}
        />

        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.name}>{plant.name}</Text>
            <Text style={styles.scientificName}>{plant.scientificName}</Text>
          </View>
          <TouchableOpacity style={styles.bookmarkButton}>
            <Ionicons
              name="bookmark-outline"
              size={28}
              color={Colors.sacred.saffron}
            />
          </TouchableOpacity>
        </View>

        <Card style={styles.doshaCard}>
          <Text style={styles.cardTitle}>Balances Doshas</Text>
          <View style={styles.doshaList}>
            {plant.doshas.map((dosha, index) => (
              <View key={index} style={styles.doshaTag}>
                <Text style={styles.doshaTagText}>{dosha}</Text>
              </View>
            ))}
          </View>
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Properties</Text>
          <View style={styles.propertiesList}>
            {plant.properties.map((property, index) => (
              <View key={index} style={styles.propertyItem}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={Colors.sacred.saffron}
                />
                <Text style={styles.propertyText}>{property}</Text>
              </View>
            ))}
          </View>
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Health Benefits</Text>
          {plant.benefits.map((benefit, index) => (
            <View key={index} style={styles.benefitItem}>
              <View style={styles.bulletPoint} />
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>How to Use</Text>
          {plant.usage.map((use, index) => (
            <View key={index} style={styles.usageItem}>
              <Text style={styles.usageNumber}>{index + 1}</Text>
              <Text style={styles.usageText}>{use}</Text>
            </View>
          ))}
        </Card>

        <Card style={styles.section}>
          <View style={styles.precautionHeader}>
            <Ionicons name="warning" size={24} color={Colors.kapha[600]} />
            <Text style={styles.sectionTitle}>Precautions</Text>
          </View>
          {plant.precautions.map((precaution, index) => (
            <View key={index} style={styles.precautionItem}>
              <Ionicons
                name="alert-circle-outline"
                size={16}
                color={Colors.kapha[500]}
              />
              <Text style={styles.precautionText}>{precaution}</Text>
            </View>
          ))}
        </Card>
      </ScrollView>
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
  image: {
    width: "100%",
    height: 250,
    resizeMode: "cover",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: Spacing.lg,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  titleContainer: {
    flex: 1,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.xs,
  },
  scientificName: {
    fontSize: FontSize.md,
    fontStyle: "italic",
    color: Colors.neutral[500],
  },
  bookmarkButton: {
    padding: Spacing.sm,
  },
  doshaCard: {
    margin: Spacing.lg,
    padding: Spacing.lg,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.md,
  },
  doshaList: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  doshaTag: {
    backgroundColor: Colors.vata[100],
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
  },
  doshaTagText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.vata[700],
  },
  section: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.md,
  },
  propertiesList: {
    gap: Spacing.sm,
  },
  propertyItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  propertyText: {
    fontSize: FontSize.md,
    color: Colors.neutral[700],
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
    gap: Spacing.md,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.sacred.saffron,
    marginTop: 8,
  },
  benefitText: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.neutral[700],
    lineHeight: 22,
  },
  usageItem: {
    flexDirection: "row",
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  usageNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.sacred.saffron,
    color: Colors.white,
    textAlign: "center",
    lineHeight: 24,
    fontSize: 14,
    fontWeight: "bold",
  },
  usageText: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.neutral[700],
    lineHeight: 22,
  },
  precautionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  precautionItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  precautionText: {
    flex: 1,
    fontSize: 14,
    color: Colors.neutral[700],
    lineHeight: 20,
  },
});
