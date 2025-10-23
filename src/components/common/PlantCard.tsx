import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize } from "@/constants/Colors";
import { Card } from "@/components/common/Card";

interface PlantCardProps {
  id: string;
  name: string;
  scientificName: string;
  imageUrl?: string;
  doshas: string[];
  isBookmarked?: boolean;
  onPress?: () => void;
  onBookmark?: () => void;
}

export const PlantCard: React.FC<PlantCardProps> = ({
  name,
  scientificName,
  imageUrl,
  doshas,
  isBookmarked = false,
  onPress,
  onBookmark,
}) => {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <Card style={styles.container}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.image} />
        ) : (
          <View style={styles.placeholderImage}>
            <Ionicons name="leaf" size={40} color={Colors.vata[300]} />
          </View>
        )}

        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <Text style={styles.name} numberOfLines={1}>
                {name}
              </Text>
              <Text style={styles.scientificName} numberOfLines={1}>
                {scientificName}
              </Text>
            </View>
            <TouchableOpacity
              onPress={onBookmark}
              style={styles.bookmarkButton}
            >
              <Ionicons
                name={isBookmarked ? "bookmark" : "bookmark-outline"}
                size={24}
                color={isBookmarked ? Colors.sacred.saffron : Colors.neutral[400]}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.doshaContainer}>
            {doshas.slice(0, 3).map((dosha, index) => (
              <View key={index} style={styles.doshaTag}>
                <Text style={styles.doshaText}>{dosha}</Text>
              </View>
            ))}
            {doshas.length > 3 && (
              <Text style={styles.moreText}>+{doshas.length - 3}</Text>
            )}
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 0,
    marginBottom: Spacing.md,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 160,
    resizeMode: "cover",
  },
  placeholderImage: {
    width: "100%",
    height: 160,
    backgroundColor: Colors.vata[50],
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
  },
  titleContainer: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.xs / 2,
  },
  scientificName: {
    fontSize: 14,
    fontStyle: "italic",
    color: Colors.neutral[500],
  },
  bookmarkButton: {
    padding: Spacing.xs,
  },
  doshaContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    flexWrap: "wrap",
  },
  doshaTag: {
    backgroundColor: Colors.vata[100],
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs / 2,
    borderRadius: 12,
  },
  doshaText: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.vata[700],
  },
  moreText: {
    fontSize: 12,
    color: Colors.neutral[500],
    fontWeight: "600",
  },
});
