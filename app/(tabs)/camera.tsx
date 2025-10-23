import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import {
  Colors,
  Spacing,
  FontSize,
  BorderRadius,
  Shadows,
} from "@/constants/Colors";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { useRouter } from "expo-router";

interface ScanHistory {
  id: string;
  plant: string;
  confidence: number;
  date: string;
  thumbnail: string;
}

interface IdentificationResult {
  name: string;
  scientificName: string;
  confidence: number;
  benefits: string[];
  dosha: string;
  alternativeMatches?: {
    name: string;
    confidence: number;
  }[];
}

const tips = [
  "💡 Use good lighting for better results",
  "🍃 Capture leaves and flowers if possible",
  "📸 Keep the camera steady and focused",
  "🌿 Show multiple angles for accuracy",
];

export default function CameraScreen() {
  const router = useRouter();
  const [scannedImage, setScannedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<IdentificationResult | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [showTips, setShowTips] = useState(true);
  const [scanCount, setScanCount] = useState(3);
  const [scanHistory] = useState<ScanHistory[]>([
    {
      id: "1",
      plant: "Tulsi (Holy Basil)",
      confidence: 95,
      date: "Today",
      thumbnail: "🌿",
    },
    {
      id: "2",
      plant: "Neem",
      confidence: 92,
      date: "Yesterday",
      thumbnail: "🍃",
    },
    {
      id: "3",
      plant: "Ashwagandha",
      confidence: 88,
      date: "2 days ago",
      thumbnail: "🌱",
    },
  ]);

  const handleTakePhoto = () => {
    // Simulate taking a photo
    setScannedImage("https://via.placeholder.com/300");
    setResult(null);
  };

  const handleGallery = () => {
    // Simulate gallery selection
    setScannedImage("https://via.placeholder.com/300");
    setResult(null);
  };

  const handleAnalyze = () => {
    if (!scannedImage) {
      Alert.alert("No Image", "Please capture or select an image first");
      return;
    }

    setIsAnalyzing(true);
    setResult(null);

    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setScanCount((prev) => prev + 1);
      setResult({
        name: "Tulsi (Holy Basil)",
        scientificName: "Ocimum tenuiflorum",
        confidence: 95,
        benefits: [
          "Boosts immunity",
          "Reduces stress",
          "Improves respiratory health",
          "Anti-inflammatory properties",
        ],
        dosha: "Balances Kapha & Vata",
        alternativeMatches: [
          { name: "Sweet Basil", confidence: 78 },
          { name: "Thai Basil", confidence: 65 },
        ],
      });
    }, 2000);
  };

  const nextTip = () => {
    setCurrentTipIndex((prev) => (prev + 1) % tips.length);
  };

  React.useEffect(() => {
    const interval = setInterval(nextTip, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header with History Toggle */}
        <View style={styles.header}>
          <View>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons
                name="flower-tulip"
                size={40}
                color={Colors.sacred.saffron}
              />
            </View>
            <Text style={styles.title}>पौधे की पहचान</Text>
            <Text style={styles.titleEnglish}>Plant Scanner</Text>
          </View>
          <View style={styles.headerRight}>
            <View style={styles.scanCountBadge}>
              <Ionicons name="scan" size={16} color={Colors.sacred.saffron} />
              <Text style={styles.scanCountText}>{scanCount} today</Text>
            </View>
            <TouchableOpacity
              style={styles.historyButton}
              onPress={() => setShowHistory(!showHistory)}
            >
              <Ionicons
                name={showHistory ? "close" : "time-outline"}
                size={24}
                color={Colors.sacred.saffron}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Scan History */}
        {showHistory && (
          <Card style={styles.historyCard}>
            <Text style={styles.historyTitle}>Recent Scans</Text>
            {scanHistory.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.historyItem}
                onPress={() => router.push("/plant-detail")}
              >
                <Text style={styles.historyEmoji}>{item.thumbnail}</Text>
                <View style={styles.historyInfo}>
                  <Text style={styles.historyPlant}>{item.plant}</Text>
                  <Text style={styles.historyDate}>{item.date}</Text>
                </View>
                <View style={styles.confidenceBadge}>
                  <Text style={styles.confidenceText}>{item.confidence}%</Text>
                </View>
              </TouchableOpacity>
            ))}
          </Card>
        )}

        {/* Scan Area */}
        <Card style={styles.scanArea}>
          {scannedImage ? (
            <View style={styles.imageContainer}>
              <Image source={{ uri: scannedImage }} style={styles.image} />
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => {
                  setScannedImage(null);
                  setResult(null);
                }}
              >
                <Ionicons
                  name="close-circle"
                  size={32}
                  color={Colors.neutral[700]}
                />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.placeholder}>
              <MaterialCommunityIcons
                name="leaf"
                size={80}
                color={Colors.neutral[300]}
              />
              <Text style={styles.placeholderText}>
                Capture or select a plant image
              </Text>
              <Text style={styles.placeholderSubtext}>
                We'll identify it using AI
              </Text>
            </View>
          )}
        </Card>

        {/* Analysis Result */}
        {result && (
          <Card style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <View>
                <Text style={styles.resultName}>{result.name}</Text>
                <Text style={styles.resultScientific}>
                  {result.scientificName}
                </Text>
              </View>
              <View style={styles.confidenceBadgeLarge}>
                <Text style={styles.confidenceTextLarge}>
                  {result.confidence}%
                </Text>
                <Text style={styles.confidenceLabel}>Confident</Text>
              </View>
            </View>

            <View style={styles.doshaTag}>
              <Ionicons name="fitness" size={16} color={Colors.kapha[600]} />
              <Text style={styles.doshaText}>{result.dosha}</Text>
            </View>

            <Text style={styles.benefitsTitle}>Key Benefits:</Text>
            {result.benefits.map((benefit, index) => (
              <View key={index} style={styles.benefitItem}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={Colors.sacred.tulsi}
                />
                <Text style={styles.benefitText}>{benefit}</Text>
              </View>
            ))}

            <View style={styles.resultActions}>
              <TouchableOpacity style={styles.actionButtonSmall}>
                <Ionicons
                  name="bookmark-outline"
                  size={20}
                  color={Colors.sacred.saffron}
                />
                <Text style={styles.actionTextSmall}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButtonSmall}>
                <Ionicons
                  name="share-outline"
                  size={20}
                  color={Colors.sacred.saffron}
                />
                <Text style={styles.actionTextSmall}>Share</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButtonSmall}
                onPress={() => router.push("/plant-detail")}
              >
                <Ionicons
                  name="information-circle-outline"
                  size={20}
                  color={Colors.sacred.saffron}
                />
                <Text style={styles.actionTextSmall}>Details</Text>
              </TouchableOpacity>
            </View>
          </Card>
        )}

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleTakePhoto}
          >
            <Ionicons name="camera" size={32} color={Colors.white} />
            <Text style={styles.actionButtonText}>Take Photo</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={handleGallery}>
            <Ionicons name="images" size={32} color={Colors.white} />
            <Text style={styles.actionButtonText}>Gallery</Text>
          </TouchableOpacity>
        </View>

        {scannedImage && (
          <>
            {isAnalyzing ? (
              <Card style={styles.loadingCard}>
                <ActivityIndicator size="large" color={Colors.sacred.saffron} />
                <Text style={styles.loadingText}>🔍 Analyzing plant...</Text>
                <Text style={styles.loadingSubtext}>
                  Our AI is identifying your plant
                </Text>
              </Card>
            ) : (
              <Button
                title="विश्लेषण करें | Analyze Plant"
                variant="primary"
                onPress={handleAnalyze}
                style={styles.analyzeButton}
              />
            )}
          </>
        )}

        <Card style={styles.infoCard}>
          <Text style={styles.infoTitle}>How it works</Text>
          <View style={styles.infoItem}>
            <Ionicons
              name="camera-outline"
              size={24}
              color={Colors.sacred.saffron}
            />
            <Text style={styles.infoText}>
              Take or upload a photo of the plant
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons
              name="scan-outline"
              size={24}
              color={Colors.sacred.saffron}
            />
            <Text style={styles.infoText}>AI analyzes the plant features</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons
              name="leaf-outline"
              size={24}
              color={Colors.sacred.saffron}
            />
            <Text style={styles.infoText}>
              Get detailed medicinal information
            </Text>
          </View>
        </Card>

        {/* Scanning Tips Carousel */}
        {showTips && (
          <Card style={styles.tipsCard}>
            <View style={styles.tipsHeader}>
              <Text style={styles.tipsTitle}>📸 Scanning Tips</Text>
              <TouchableOpacity onPress={() => setShowTips(false)}>
                <Ionicons
                  name="close-circle"
                  size={24}
                  color={Colors.neutral[400]}
                />
              </TouchableOpacity>
            </View>
            <View style={styles.tipsCarousel}>
              <Text style={styles.tipText}>{tips[currentTipIndex]}</Text>
            </View>
            <View style={styles.tipsDotsContainer}>
              {tips.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.tipsDot,
                    index === currentTipIndex && styles.tipsActiveDot,
                  ]}
                />
              ))}
            </View>
          </Card>
        )}

        {/* Results with Alternative Matches */}
        {result && (
          <Card style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Text style={styles.resultTitle}>✅ Identified</Text>
              <View style={styles.confidenceBadge}>
                <Text style={styles.confidenceText}>{result.confidence}%</Text>
              </View>
            </View>
            <Text style={styles.plantName}>{result.name}</Text>
            <Text style={styles.scientificName}>{result.scientificName}</Text>

            <View style={styles.doshaContainer}>
              <Ionicons
                name="leaf-outline"
                size={18}
                color={Colors.sacred.saffron}
              />
              <Text style={styles.doshaText}>{result.dosha}</Text>
            </View>

            <Text style={styles.benefitsTitle}>Key Benefits:</Text>
            <View style={styles.benefitsList}>
              {result.benefits.map((benefit, index) => (
                <View key={index} style={styles.benefitItem}>
                  <Ionicons
                    name="checkmark-circle"
                    size={20}
                    color={Colors.vata[500]}
                  />
                  <Text style={styles.benefitText}>{benefit}</Text>
                </View>
              ))}
            </View>

            {/* Alternative Matches */}
            {result.alternativeMatches &&
              result.alternativeMatches.length > 0 && (
                <View style={styles.alternativeSection}>
                  <Text style={styles.alternativeTitle}>
                    🔍 Other Possibilities:
                  </Text>
                  {result.alternativeMatches.map((match, index) => (
                    <View key={index} style={styles.alternativeMatch}>
                      <View style={styles.alternativeMatchHeader}>
                        <Text style={styles.alternativeMatchName}>
                          {match.name}
                        </Text>
                        <Text style={styles.alternativeMatchConfidence}>
                          {match.confidence}%
                        </Text>
                      </View>
                      <View style={styles.alternativeBar}>
                        <View
                          style={[
                            styles.alternativeBarFill,
                            { width: `${match.confidence}%` },
                          ]}
                        />
                      </View>
                    </View>
                  ))}
                </View>
              )}

            <Button
              title="पूर्ण विवरण देखें | View Full Details"
              onPress={() => router.push("/plant-detail")}
              variant="outline"
            />
          </Card>
        )}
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
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  historyButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  historyCard: {
    marginBottom: Spacing.lg,
    marginHorizontal: Spacing.lg,
    padding: Spacing.md,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.md,
  },
  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[100],
  },
  historyEmoji: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  historyInfo: {
    flex: 1,
  },
  historyPlant: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.neutral[900],
  },
  historyDate: {
    fontSize: 12,
    color: Colors.neutral[500],
    marginTop: 2,
  },
  confidenceBadge: {
    backgroundColor: Colors.sacred.tulsi + "20",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
  },
  confidenceText: {
    fontSize: 12,
    fontWeight: "bold",
    color: Colors.sacred.tulsi,
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.white,
    borderWidth: 3,
    borderColor: Colors.sacred.saffron,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.sacred.saffron,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.sacred.saffron,
    marginTop: Spacing.md,
  },
  titleEnglish: {
    fontSize: 20,
    fontWeight: "600",
    color: Colors.neutral[700],
    marginTop: 4,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.neutral[600],
    textAlign: "center",
    marginTop: Spacing.md,
    fontStyle: "italic",
  },
  subtitleEnglish: {
    fontSize: 13,
    color: Colors.neutral[500],
    textAlign: "center",
    marginTop: 4,
    fontStyle: "italic",
  },
  scanArea: {
    padding: 0,
    overflow: "hidden",
    marginBottom: Spacing.lg,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.white,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  imageContainer: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
  },
  removeButton: {
    position: "absolute",
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  placeholder: {
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background.sandalwood,
  },
  placeholderText: {
    marginTop: Spacing.md,
    fontSize: FontSize.md,
    color: Colors.neutral[500],
    fontWeight: "500",
  },
  placeholderSubtext: {
    marginTop: Spacing.xs,
    fontSize: FontSize.sm,
    color: Colors.neutral[400],
  },
  resultCard: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    padding: Spacing.lg,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
  },
  resultHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.md,
  },
  resultName: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  resultScientific: {
    fontSize: 14,
    fontStyle: "italic",
    color: Colors.neutral[600],
    marginTop: 4,
  },
  confidenceBadgeLarge: {
    backgroundColor: Colors.sacred.tulsi + "20",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 12,
    alignItems: "center",
  },
  confidenceTextLarge: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.sacred.tulsi,
  },
  confidenceLabel: {
    fontSize: 11,
    color: Colors.sacred.tulsi,
    marginTop: 2,
  },
  doshaTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.kapha[50],
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 16,
    marginBottom: Spacing.lg,
    gap: 6,
  },
  doshaText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.kapha[700],
  },
  benefitsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.sm,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  benefitText: {
    fontSize: 14,
    color: Colors.neutral[700],
    flex: 1,
  },
  resultActions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: Spacing.lg,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[100],
  },
  actionButtonSmall: {
    alignItems: "center",
    gap: 4,
  },
  actionTextSmall: {
    fontSize: 12,
    color: Colors.sacred.saffron,
    fontWeight: "600",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  actionButton: {
    flex: 1,
    backgroundColor: Colors.sacred.saffron,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    shadowColor: Colors.sacred.saffron,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  actionButtonText: {
    color: Colors.white,
    fontSize: FontSize.md,
    fontWeight: "700",
  },
  analyzeButton: {
    marginBottom: Spacing.lg,
  },
  infoCard: {
    padding: Spacing.xl,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.sacred.saffron,
    marginBottom: Spacing.lg,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  infoText: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.neutral[700],
    lineHeight: 22,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  scanCountBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.pill,
    gap: 4,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scanCountText: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.neutral[700],
  },
  tipsCard: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
    backgroundColor: Colors.sacred.turmeric + "10",
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.sacred.turmeric + "30",
  },
  tipsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  tipsCarousel: {
    minHeight: 60,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: Spacing.md,
  },
  tipText: {
    fontSize: 15,
    color: Colors.neutral[700],
    textAlign: "center",
    lineHeight: 22,
  },
  tipsDotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: Spacing.md,
  },
  tipsDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.neutral[300],
  },
  tipsActiveDot: {
    backgroundColor: Colors.sacred.turmeric,
    width: 24,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.sacred.tulsi,
  },
  plantName: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginTop: Spacing.sm,
  },
  scientificName: {
    fontSize: 14,
    fontStyle: "italic",
    color: Colors.neutral[600],
    marginBottom: Spacing.md,
  },
  doshaContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Colors.sacred.saffron + "15",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.pill,
    alignSelf: "flex-start",
    marginBottom: Spacing.lg,
  },
  benefitsList: {
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  alternativeSection: {
    marginTop: Spacing.lg,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[200],
  },
  alternativeTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.md,
  },
  alternativeMatch: {
    marginBottom: Spacing.md,
  },
  alternativeMatchHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
  alternativeMatchName: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[700],
  },
  alternativeMatchConfidence: {
    fontSize: 13,
    fontWeight: "bold",
    color: Colors.neutral[500],
  },
  alternativeBar: {
    height: 6,
    backgroundColor: Colors.neutral[200],
    borderRadius: BorderRadius.pill,
    overflow: "hidden",
  },
  alternativeBarFill: {
    height: "100%",
    backgroundColor: Colors.sacred.saffron + "60",
  },
  loadingCard: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    padding: Spacing.xl,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    shadowColor: Colors.sacred.saffron,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginTop: Spacing.sm,
  },
  loadingSubtext: {
    fontSize: 14,
    color: Colors.neutral[600],
    textAlign: "center",
  },
});
