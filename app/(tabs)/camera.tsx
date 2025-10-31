import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  Dimensions,
  StatusBar,
  ScrollView,
  FlatList,
  Modal,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { DesignTokens } from "@/constants/DesignTokens";
import { useRouter } from "expo-router";
import { usePlantsStore } from "@/store/usePlantsStore";
import { useLanguageStore } from "@/store/useLanguageStore";
import { BilingualText } from "@/components/common/BilingualText";
import {
  identifyPlant,
  initializeMLModel,
  getModelStatistics,
} from "@/services/plantIdentification";
import {
  shareScanAsText,
  shareScanWithImage,
  copyScanToClipboard,
  exportHistoryAsJSON,
  exportHistoryAsCSV,
  generateCarePDF,
  shareQuickSummary,
} from "@/services/shareService";
import {
  getPlantCareGuide,
  getDailyChecklist,
  getPestPreventionTips,
  getPropagationTips,
  type CareTip,
} from "@/services/plantCareService";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const SCAN_HISTORY_KEY = "@ayurspace_scan_history";

interface IdentificationResult {
  id: string;
  name: string;
  scientificName: string;
  confidence: number;
  benefits: string[];
  dosha: string;
  imageUri: string;
  timestamp: number;
  alternativeMatches?: Array<{
    name: string;
    confidence: number;
  }>;
}

const TIPS = [
  {
    icon: "���",
    textKey: "camera.tip1",
    text: "Use good lighting for better results",
  },
  {
    icon: "��",
    textKey: "camera.tip2",
    text: "Capture leaves and flowers clearly",
  },
  {
    icon: "���",
    textKey: "camera.tip3",
    text: "Keep the camera steady and focused",
  },
  {
    icon: "���",
    textKey: "camera.tip4",
    text: "Show multiple angles for accuracy",
  },
  { icon: "☀️", textKey: "camera.tip5", text: "Natural daylight works best" },
  {
    icon: "���",
    textKey: "camera.tip6",
    text: "Get close but keep the plant in focus",
  },
];

export default function CameraScreen() {
  const router = useRouter();
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();

  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<IdentificationResult | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [flash, setFlash] = useState<"off" | "on">("off");
  const [scanHistory, setScanHistory] = useState<IdentificationResult[]>([]);
  const [currentTip, setCurrentTip] = useState(0);
  const [todayScans, setTodayScans] = useState(0);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showCareGuide, setShowCareGuide] = useState(false);
  const [careTips, setCareTips] = useState<CareTip[]>([]);
  const [useAPI, setUseAPI] = useState(false); // Toggle for API vs local identification
  const [mlModelReady, setMlModelReady] = useState(false);
  const [mlModelStats, setMlModelStats] = useState<{
    totalSamples: number;
    averageAccuracy: number;
  } | null>(null);

  const { searchPlants } = usePlantsStore();
  const { currentLanguage } = useLanguageStore();

  // Initialize ML Model on app start
  useEffect(() => {
    initializeMLModelAsync();
  }, []);

  // Load scan history
  useEffect(() => {
    loadScanHistory();
  }, []);

  const initializeMLModelAsync = async () => {
    try {
      const plants = searchPlants("");
      console.log("🤖 Initializing ML Model...");
      const sampleCount = await initializeMLModel(plants);
      const stats = await getModelStatistics();

      setMlModelReady(true);
      setMlModelStats({
        totalSamples: stats.totalSamples,
        averageAccuracy: stats.averageAccuracy,
      });

      console.log(
        `✅ ML Model Ready: ${sampleCount} samples, ${(
          stats.averageAccuracy * 100
        ).toFixed(1)}% accuracy`
      );
    } catch (error) {
      console.error("Failed to initialize ML model:", error);
      setMlModelReady(false);
    }
  };

  // Rotate tips every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % TIPS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadScanHistory = async () => {
    try {
      const history = await AsyncStorage.getItem(SCAN_HISTORY_KEY);
      if (history) {
        const parsed = JSON.parse(history);
        setScanHistory(parsed);

        // Count today's scans
        const today = new Date().setHours(0, 0, 0, 0);
        const todayCount = parsed.filter(
          (scan: IdentificationResult) =>
            new Date(scan.timestamp).setHours(0, 0, 0, 0) === today
        ).length;
        setTodayScans(todayCount);
      }
    } catch (error) {
      console.error("Error loading scan history:", error);
    }
  };

  const saveScanToHistory = async (scan: IdentificationResult) => {
    try {
      const newHistory = [scan, ...scanHistory].slice(0, 50); // Keep last 50
      await AsyncStorage.setItem(SCAN_HISTORY_KEY, JSON.stringify(newHistory));
      setScanHistory(newHistory);
      setTodayScans((prev) => prev + 1);
    } catch (error) {
      console.error("Error saving scan:", error);
    }
  };

  const handleOpenCamera = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert(
          "Permission Needed",
          "Camera access is required to scan plants"
        );
        return;
      }
    }
    setShowCamera(true);
    setCapturedImage(null);
    setResult(null);
  };

  const capturePhoto = async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.85 });
      if (photo) {
        setCapturedImage(photo.uri);
        setShowCamera(false);
        // Auto-identify after capture
        setTimeout(() => handleIdentifyPlant(photo.uri), 300);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to capture photo");
    }
  };

  const handleGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "images" as any,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      });
      if (!result.canceled && result.assets[0]) {
        setCapturedImage(result.assets[0].uri);
        setResult(null);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick image");
    }
  };

  const handleIdentifyPlant = async (imageUri?: string) => {
    const uri = imageUri || capturedImage;
    if (!uri) {
      Alert.alert("No Image", "Please capture or select an image first");
      return;
    }

    setIsAnalyzing(true);
    try {
      // Use the new identification service with API support
      const plants = searchPlants("");
      const identificationResult = await identifyPlant(uri, plants, useAPI);

      // Map to our IdentificationResult format
      const identified: IdentificationResult = {
        id: Date.now().toString(),
        name: identificationResult.mainResult.name,
        scientificName: identificationResult.mainResult.scientificName,
        confidence: identificationResult.mainResult.confidence,
        benefits:
          plants
            .find((p) => p.name === identificationResult.mainResult.name)
            ?.benefits?.slice(0, 4) || [],
        dosha:
          plants
            .find((p) => p.name === identificationResult.mainResult.name)
            ?.doshas?.join(", ") || "Balances all doshas",
        imageUri: uri,
        timestamp: Date.now(),
        alternativeMatches: identificationResult.alternatives.map((alt) => ({
          name: alt.name,
          confidence: alt.confidence,
        })),
      };

      setResult(identified);
      await saveScanToHistory(identified);

      // Load care tips for the identified plant
      loadCareTips(identified);
    } catch (error) {
      console.error("Identification error:", error);
      Alert.alert("Error", "Failed to analyze image. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadCareTips = (scan: IdentificationResult) => {
    try {
      const careGuide = getPlantCareGuide(scan.name, scan.dosha);
      const dailyTips = getDailyChecklist();

      // Combine top tips from different categories
      const topTips = [
        ...careGuide.watering.slice(0, 2),
        ...careGuide.sunlight.slice(0, 2),
        ...careGuide.ayurvedic.slice(0, 2),
        ...dailyTips.slice(0, 2),
      ];

      setCareTips(topTips);
    } catch (error) {
      console.error("Error loading care tips:", error);
    }
  };

  const handleShare = () => {
    if (!result) return;
    setShowShareMenu(true);
  };

  const handleViewCareGuide = () => {
    if (!result) return;
    setShowCareGuide(true);
  };

  const handleExportHistory = () => {
    Alert.alert("Export History", "Choose export format:", [
      { text: "JSON", onPress: () => exportHistoryAsJSON(scanHistory) },
      { text: "CSV", onPress: () => exportHistoryAsCSV(scanHistory) },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const handleRetake = () => {
    setCapturedImage(null);
    setResult(null);
  };

  const handleHistoryItemPress = (scan: IdentificationResult) => {
    setCapturedImage(scan.imageUri);
    setResult(scan);
  };

  // Camera View
  if (showCamera && permission?.granted) {
    return (
      <View style={styles.cameraContainer}>
        <StatusBar barStyle="light-content" />
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing="back"
          enableTorch={flash === "on"}
        />
        {/* Overlay UI with absolute positioning */}
        <View style={styles.cameraHeader}>
          <TouchableOpacity
            style={styles.cameraIconButton}
            onPress={() => setShowCamera(false)}
          >
            <Ionicons name="close" size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.cameraIconButton}
            onPress={() => setFlash(flash === "off" ? "on" : "off")}
          >
            <Ionicons
              name={flash === "on" ? "flash" : "flash-off"}
              size={28}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.guideOverlay}>
          <View style={styles.guideBorder} />
          <Text style={styles.guideText}>Frame the plant within the box</Text>
        </View>

        <View style={styles.cameraFooter}>
          <View style={styles.captureButtonContainer}>
            <TouchableOpacity
              style={styles.captureButton}
              onPress={capturePhoto}
            >
              <View style={styles.captureInner} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  // Main Scanner View
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <BilingualText
            english="Plant Scanner"
            hindi="पौधा स्कैनर"
            style={styles.headerTitle}
          />
          <View style={styles.statsRow}>
            <View style={styles.statBadge}>
              <Ionicons
                name="scan"
                size={14}
                color={DesignTokens.colors.primary[600]}
              />
              <Text style={styles.statText}>{todayScans} today</Text>
            </View>
            <View style={styles.statBadge}>
              <Ionicons
                name="time"
                size={14}
                color={DesignTokens.colors.primary[600]}
              />
              <Text style={styles.statText}>{scanHistory.length} total</Text>
            </View>
          </View>
        </View>
        <View style={styles.headerIcon}>
          <MaterialCommunityIcons
            name="leaf"
            size={32}
            color={DesignTokens.colors.primary[600]}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ML Model Status Banner */}
        {mlModelReady && mlModelStats && (
          <View style={styles.mlModelBanner}>
            <View style={styles.mlModelBadge}>
              <MaterialCommunityIcons
                name="brain"
                size={16}
                color={DesignTokens.colors.success[600]}
              />
              <Text style={styles.mlModelBadgeText}>ML Ready</Text>
            </View>
            <Text style={styles.mlModelStats}>
              {mlModelStats.totalSamples} plants •{" "}
              {(mlModelStats.averageAccuracy * 100).toFixed(0)}% accuracy
            </Text>
          </View>
        )}

        {/* API Settings Banner */}
        <View style={styles.apiSettingsBanner}>
          <View style={styles.apiSettingsContent}>
            <MaterialCommunityIcons
              name={useAPI ? "cloud-sync" : "brain"}
              size={20}
              color={DesignTokens.colors.primary[600]}
            />
            <View style={styles.apiSettingsText}>
              <Text style={styles.apiSettingsTitle}>
                AI-Powered Identification
              </Text>
              <Text style={styles.apiSettingsSubtitle}>
                {useAPI
                  ? "Using Cloud APIs + Local ML"
                  : mlModelReady
                  ? "Using trained ML model"
                  : "Using enhanced local recognition"}
              </Text>
            </View>
          </View>
          <Switch
            value={useAPI}
            onValueChange={setUseAPI}
            trackColor={{
              false: DesignTokens.colors.neutral[300],
              true: DesignTokens.colors.primary[400],
            }}
            thumbColor={
              useAPI
                ? DesignTokens.colors.primary[600]
                : DesignTokens.colors.neutral[100]
            }
          />
        </View>

        {/* Tip Banner */}
        <View style={styles.tipBanner}>
          <Text style={styles.tipIcon}>{TIPS[currentTip].icon}</Text>
          <Text style={styles.tipText}>{TIPS[currentTip].text}</Text>
        </View>

        {/* Image Preview */}
        {capturedImage ? (
          <View style={styles.previewContainer}>
            <Image
              source={{ uri: capturedImage }}
              style={styles.previewImage}
            />
            <TouchableOpacity
              style={styles.retakeButton}
              onPress={handleRetake}
            >
              <Ionicons name="close-circle" size={32} color="#fff" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.placeholderContainer}>
            <View style={styles.placeholderIcon}>
              <MaterialCommunityIcons
                name="camera-outline"
                size={64}
                color={DesignTokens.colors.neutral[400]}
              />
            </View>
            <BilingualText
              english="No image selected"
              hindi="कोई चित्र नहीं"
              style={styles.placeholderText}
            />
            <BilingualText
              english="Capture or choose a photo to begin"
              hindi="शुरू करने के लिए फोटो लें या चुनें"
              style={styles.placeholderSubtext}
            />
          </View>
        )}

        {/* Analyzing Indicator */}
        {isAnalyzing && (
          <View style={styles.analyzingContainer}>
            <ActivityIndicator
              size="large"
              color={DesignTokens.colors.primary[600]}
            />
            <BilingualText
              english="Analyzing plant..."
              hindi="पौधे का विश्लेषण..."
              style={styles.analyzingText}
            />
          </View>
        )}

        {/* Result Card */}
        {result && !isAnalyzing && (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <View style={styles.resultInfo}>
                <Text style={styles.resultName}>{result.name}</Text>
                <Text style={styles.resultScientific}>
                  {result.scientificName}
                </Text>
              </View>
              <View
                style={[
                  styles.confidenceBadge,
                  {
                    backgroundColor:
                      result.confidence >= 90
                        ? DesignTokens.colors.success[100]
                        : result.confidence >= 80
                        ? DesignTokens.colors.info[100]
                        : DesignTokens.colors.warning[100],
                  },
                ]}
              >
                <Text
                  style={[
                    styles.confidenceText,
                    {
                      color:
                        result.confidence >= 90
                          ? DesignTokens.colors.success[700]
                          : result.confidence >= 80
                          ? DesignTokens.colors.info[700]
                          : DesignTokens.colors.warning[700],
                    },
                  ]}
                >
                  {result.confidence}%
                </Text>
              </View>
            </View>

            {/* Dosha Info */}
            <View style={styles.doshaContainer}>
              <MaterialCommunityIcons
                name="yin-yang"
                size={16}
                color={DesignTokens.colors.primary[600]}
              />
              <Text style={styles.doshaText}>{result.dosha}</Text>
            </View>

            {/* Benefits */}
            {result.benefits.length > 0 && (
              <View style={styles.benefitsContainer}>
                <BilingualText
                  english="Key Benefits"
                  hindi="मुख्य लाभ"
                  style={styles.benefitsTitle}
                />
                {result.benefits.map((benefit, index) => (
                  <View key={index} style={styles.benefitRow}>
                    <Ionicons
                      name="checkmark-circle"
                      size={18}
                      color={DesignTokens.colors.success[600]}
                    />
                    <Text style={styles.benefitText}>{benefit}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Alternative Matches */}
            {result.alternativeMatches &&
              result.alternativeMatches.length > 0 && (
                <View style={styles.alternativesContainer}>
                  <BilingualText
                    english="Alternative Matches"
                    hindi="वैकल्पिक मिलान"
                    style={styles.alternativesTitle}
                  />
                  {result.alternativeMatches.map((alt, index) => (
                    <View key={index} style={styles.alternativeRow}>
                      <Text style={styles.alternativeName}>{alt.name}</Text>
                      <Text style={styles.alternativeConfidence}>
                        {alt.confidence}%
                      </Text>
                    </View>
                  ))}
                </View>
              )}

            {/* View Details Button */}
            <TouchableOpacity
              style={styles.detailsButton}
              onPress={() => router.push("/plant-detail")}
            >
              <BilingualText
                english="View Full Details"
                hindi="पूरी जानकारी देखें"
                style={styles.detailsButtonText}
              />
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </TouchableOpacity>

            {/* Action Buttons Row */}
            <View style={styles.resultActionsRow}>
              <TouchableOpacity
                style={styles.resultActionButton}
                onPress={handleShare}
              >
                <Ionicons
                  name="share-social"
                  size={20}
                  color={DesignTokens.colors.primary[600]}
                />
                <Text style={styles.resultActionText}>Share</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.resultActionButton}
                onPress={handleViewCareGuide}
              >
                <MaterialCommunityIcons
                  name="leaf-circle"
                  size={20}
                  color={DesignTokens.colors.primary[600]}
                />
                <Text style={styles.resultActionText}>Care Guide</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.resultActionButton}
                onPress={() => generateCarePDF(result)}
              >
                <Ionicons
                  name="document-text"
                  size={20}
                  color={DesignTokens.colors.primary[600]}
                />
                <Text style={styles.resultActionText}>Export</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Care Tips Preview */}
        {result && careTips.length > 0 && (
          <View style={styles.careTipsPreview}>
            <View style={styles.careTipsHeader}>
              <MaterialCommunityIcons
                name="lightbulb-on"
                size={20}
                color={DesignTokens.colors.warning[600]}
              />
              <Text style={styles.careTipsTitle}>Quick Care Tips</Text>
            </View>
            {careTips.slice(0, 3).map((tip, index) => (
              <View key={index} style={styles.careTipRow}>
                <Text style={styles.careTipIcon}>{tip.icon}</Text>
                <View style={styles.careTipContent}>
                  <Text style={styles.careTipTitle}>{tip.title}</Text>
                  <Text style={styles.careTipDescription}>
                    {tip.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Scan History */}
        {scanHistory.length > 0 && (
          <View style={styles.historySection}>
            <View style={styles.historySectionHeader}>
              <BilingualText
                english="Recent Scans"
                hindi="हाल के स्कैन"
                style={styles.historySectionTitle}
              />
              <TouchableOpacity>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              horizontal
              data={scanHistory.slice(0, 10)}
              keyExtractor={(item) => item.id}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.historyItem}
                  onPress={() => handleHistoryItemPress(item)}
                >
                  <Image
                    source={{ uri: item.imageUri }}
                    style={styles.historyImage}
                  />
                  <Text style={styles.historyItemName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.historyItemConfidence}>
                    {item.confidence}%
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.secondaryButton]}
          onPress={handleGallery}
        >
          <Ionicons
            name="images"
            size={24}
            color={DesignTokens.colors.primary[600]}
          />
          <BilingualText
            english="Gallery"
            hindi="गैलरी"
            style={styles.secondaryButtonText}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.primaryButton]}
          onPress={
            capturedImage ? () => handleIdentifyPlant() : handleOpenCamera
          }
          disabled={isAnalyzing}
        >
          {isAnalyzing ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons
                name={capturedImage ? "scan" : "camera"}
                size={24}
                color="#fff"
              />
              <BilingualText
                english={capturedImage ? "Identify" : "Camera"}
                hindi={capturedImage ? "पहचानें" : "कैमरा"}
                style={styles.primaryButtonText}
              />
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* Share Menu Modal */}
      <Modal
        visible={showShareMenu}
        transparent
        animationType="slide"
        onRequestClose={() => setShowShareMenu(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.shareMenuContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Share Plant Scan</Text>
              <TouchableOpacity onPress={() => setShowShareMenu(false)}>
                <Ionicons
                  name="close"
                  size={24}
                  color={DesignTokens.colors.text.primary}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.shareOptionsGrid}>
              <TouchableOpacity
                style={styles.shareOption}
                onPress={async () => {
                  if (result) {
                    await shareScanAsText(result);
                    setShowShareMenu(false);
                  }
                }}
              >
                <View style={styles.shareIconContainer}>
                  <Ionicons
                    name="text"
                    size={28}
                    color={DesignTokens.colors.primary[600]}
                  />
                </View>
                <Text style={styles.shareOptionText}>Share as Text</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareOption}
                onPress={async () => {
                  if (result) {
                    await shareScanWithImage(result);
                    setShowShareMenu(false);
                  }
                }}
              >
                <View style={styles.shareIconContainer}>
                  <Ionicons
                    name="image"
                    size={28}
                    color={DesignTokens.colors.success[600]}
                  />
                </View>
                <Text style={styles.shareOptionText}>Share with Image</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareOption}
                onPress={async () => {
                  if (result) {
                    await copyScanToClipboard(result);
                    Alert.alert("Copied!", "Scan details copied to clipboard");
                    setShowShareMenu(false);
                  }
                }}
              >
                <View style={styles.shareIconContainer}>
                  <Ionicons
                    name="copy"
                    size={28}
                    color={DesignTokens.colors.info[600]}
                  />
                </View>
                <Text style={styles.shareOptionText}>Copy to Clipboard</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareOption}
                onPress={async () => {
                  if (result) {
                    await generateCarePDF(result);
                    setShowShareMenu(false);
                  }
                }}
              >
                <View style={styles.shareIconContainer}>
                  <MaterialCommunityIcons
                    name="file-pdf-box"
                    size={28}
                    color={DesignTokens.colors.error[600]}
                  />
                </View>
                <Text style={styles.shareOptionText}>Generate PDF</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareOption}
                onPress={async () => {
                  if (result) {
                    await shareQuickSummary(result);
                    setShowShareMenu(false);
                  }
                }}
              >
                <View style={styles.shareIconContainer}>
                  <Ionicons
                    name="chatbubbles"
                    size={28}
                    color={DesignTokens.colors.warning[600]}
                  />
                </View>
                <Text style={styles.shareOptionText}>Quick Summary</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareOption}
                onPress={() => {
                  handleExportHistory();
                  setShowShareMenu(false);
                }}
              >
                <View style={styles.shareIconContainer}>
                  <Ionicons
                    name="download"
                    size={28}
                    color={DesignTokens.colors.neutral[600]}
                  />
                </View>
                <Text style={styles.shareOptionText}>Export History</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Care Guide Modal */}
      <Modal
        visible={showCareGuide}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCareGuide(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.careGuideContainer}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>
                  {result?.name || "Plant"} Care Guide
                </Text>
                <Text style={styles.modalSubtitle}>
                  {result?.scientificName}
                </Text>
              </View>
              <TouchableOpacity onPress={() => setShowCareGuide(false)}>
                <Ionicons
                  name="close"
                  size={24}
                  color={DesignTokens.colors.text.primary}
                />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.careGuideScroll}
              showsVerticalScrollIndicator={false}
            >
              {result && (
                <>
                  {/* Watering Tips */}
                  <View style={styles.careSection}>
                    <View style={styles.careSectionHeader}>
                      <Ionicons
                        name="water"
                        size={24}
                        color={DesignTokens.colors.info[600]}
                      />
                      <Text style={styles.careSectionTitle}>Watering</Text>
                    </View>
                    {getPlantCareGuide(result.name, result.dosha).watering.map(
                      (tip, idx) => (
                        <View key={idx} style={styles.careTipItem}>
                          <Text style={styles.careTipItemIcon}>{tip.icon}</Text>
                          <View style={styles.careTipItemContent}>
                            <Text style={styles.careTipItemTitle}>
                              {tip.title}
                            </Text>
                            <Text style={styles.careTipItemDescription}>
                              {tip.description}
                            </Text>
                          </View>
                        </View>
                      )
                    )}
                  </View>

                  {/* Sunlight Tips */}
                  <View style={styles.careSection}>
                    <View style={styles.careSectionHeader}>
                      <Ionicons
                        name="sunny"
                        size={24}
                        color={DesignTokens.colors.warning[600]}
                      />
                      <Text style={styles.careSectionTitle}>Sunlight</Text>
                    </View>
                    {getPlantCareGuide(result.name, result.dosha).sunlight.map(
                      (tip, idx) => (
                        <View key={idx} style={styles.careTipItem}>
                          <Text style={styles.careTipItemIcon}>{tip.icon}</Text>
                          <View style={styles.careTipItemContent}>
                            <Text style={styles.careTipItemTitle}>
                              {tip.title}
                            </Text>
                            <Text style={styles.careTipItemDescription}>
                              {tip.description}
                            </Text>
                          </View>
                        </View>
                      )
                    )}
                  </View>

                  {/* Soil Tips */}
                  <View style={styles.careSection}>
                    <View style={styles.careSectionHeader}>
                      <MaterialCommunityIcons
                        name="leaf"
                        size={24}
                        color={DesignTokens.colors.success[600]}
                      />
                      <Text style={styles.careSectionTitle}>
                        Soil & Nutrients
                      </Text>
                    </View>
                    {getPlantCareGuide(result.name, result.dosha).soil.map(
                      (tip, idx) => (
                        <View key={idx} style={styles.careTipItem}>
                          <Text style={styles.careTipItemIcon}>{tip.icon}</Text>
                          <View style={styles.careTipItemContent}>
                            <Text style={styles.careTipItemTitle}>
                              {tip.title}
                            </Text>
                            <Text style={styles.careTipItemDescription}>
                              {tip.description}
                            </Text>
                          </View>
                        </View>
                      )
                    )}
                  </View>

                  {/* Temperature Tips */}
                  <View style={styles.careSection}>
                    <View style={styles.careSectionHeader}>
                      <Ionicons
                        name="thermometer"
                        size={24}
                        color={DesignTokens.colors.error[600]}
                      />
                      <Text style={styles.careSectionTitle}>
                        Temperature & Climate
                      </Text>
                    </View>
                    {getPlantCareGuide(
                      result.name,
                      result.dosha
                    ).temperature.map((tip, idx) => (
                      <View key={idx} style={styles.careTipItem}>
                        <Text style={styles.careTipItemIcon}>{tip.icon}</Text>
                        <View style={styles.careTipItemContent}>
                          <Text style={styles.careTipItemTitle}>
                            {tip.title}
                          </Text>
                          <Text style={styles.careTipItemDescription}>
                            {tip.description}
                          </Text>
                        </View>
                      </View>
                    ))}
                  </View>

                  {/* Ayurvedic Tips */}
                  <View style={styles.careSection}>
                    <View style={styles.careSectionHeader}>
                      <MaterialCommunityIcons
                        name="meditation"
                        size={24}
                        color={DesignTokens.colors.primary[600]}
                      />
                      <Text style={styles.careSectionTitle}>
                        Ayurvedic Benefits
                      </Text>
                    </View>
                    {getPlantCareGuide(result.name, result.dosha).ayurvedic.map(
                      (tip, idx) => (
                        <View key={idx} style={styles.careTipItem}>
                          <Text style={styles.careTipItemIcon}>{tip.icon}</Text>
                          <View style={styles.careTipItemContent}>
                            <Text style={styles.careTipItemTitle}>
                              {tip.title}
                            </Text>
                            <Text style={styles.careTipItemDescription}>
                              {tip.description}
                            </Text>
                          </View>
                        </View>
                      )
                    )}
                  </View>

                  {/* Seasonal Tips */}
                  <View style={styles.careSection}>
                    <View style={styles.careSectionHeader}>
                      <MaterialCommunityIcons
                        name="weather-partly-cloudy"
                        size={24}
                        color={DesignTokens.colors.info[600]}
                      />
                      <Text style={styles.careSectionTitle}>Seasonal Care</Text>
                    </View>
                    {getPlantCareGuide(result.name, result.dosha).seasonal.map(
                      (tip, idx) => (
                        <View key={idx} style={styles.careTipItem}>
                          <Text style={styles.careTipItemIcon}>{tip.icon}</Text>
                          <View style={styles.careTipItemContent}>
                            <Text style={styles.careTipItemTitle}>
                              {tip.title}
                            </Text>
                            <Text style={styles.careTipItemDescription}>
                              {tip.description}
                            </Text>
                          </View>
                        </View>
                      )
                    )}
                  </View>

                  {/* Daily Checklist */}
                  <View style={styles.careSection}>
                    <View style={styles.careSectionHeader}>
                      <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color={DesignTokens.colors.success[600]}
                      />
                      <Text style={styles.careSectionTitle}>
                        Daily Checklist
                      </Text>
                    </View>
                    {getDailyChecklist().map((tip, idx) => (
                      <View key={idx} style={styles.careTipItem}>
                        <Text style={styles.careTipItemIcon}>{tip.icon}</Text>
                        <View style={styles.careTipItemContent}>
                          <Text style={styles.careTipItemTitle}>
                            {tip.title}
                          </Text>
                          <Text style={styles.careTipItemDescription}>
                            {tip.description}
                          </Text>
                        </View>
                      </View>
                    ))}
                  </View>
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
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
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.neutral[200],
    backgroundColor: DesignTokens.colors.background.default,
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: DesignTokens.typography.size["2xl"],
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.xs,
  },
  statsRow: {
    flexDirection: "row",
    gap: DesignTokens.spacing.sm,
  },
  statBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: DesignTokens.colors.primary[50],
    paddingHorizontal: DesignTokens.spacing.sm,
    paddingVertical: 4,
    borderRadius: DesignTokens.radius.full,
  },
  statText: {
    fontSize: DesignTokens.typography.size.xs,
    fontWeight: "600",
    color: DesignTokens.colors.primary[700],
  },
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: DesignTokens.colors.primary[100],
    alignItems: "center",
    justifyContent: "center",
  },
  scrollContent: {
    flex: 1,
  },
  mlModelBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: DesignTokens.colors.success[50],
    marginHorizontal: DesignTokens.spacing.xl,
    marginTop: DesignTokens.spacing.lg,
    paddingVertical: DesignTokens.spacing.xs,
    paddingHorizontal: DesignTokens.spacing.md,
    borderRadius: DesignTokens.radius.base,
    borderWidth: 1,
    borderColor: DesignTokens.colors.success[200],
  },
  mlModelBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  mlModelBadgeText: {
    fontSize: DesignTokens.typography.size.xs,
    fontWeight: "700",
    color: DesignTokens.colors.success[700],
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  mlModelStats: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.success[600],
    fontWeight: "600",
  },
  apiSettingsBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: DesignTokens.colors.primary[50],
    marginHorizontal: DesignTokens.spacing.xl,
    marginTop: DesignTokens.spacing.sm,
    padding: DesignTokens.spacing.md,
    borderRadius: DesignTokens.radius.lg,
    borderWidth: 1,
    borderColor: DesignTokens.colors.primary[200],
  },
  apiSettingsContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.sm,
  },
  apiSettingsText: {
    flex: 1,
  },
  apiSettingsTitle: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.primary[700],
    marginBottom: 2,
  },
  apiSettingsSubtitle: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.primary[600],
  },
  tipBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.md,
    backgroundColor: DesignTokens.colors.info[50],
    marginHorizontal: DesignTokens.spacing.xl,
    marginTop: DesignTokens.spacing.lg,
    padding: DesignTokens.spacing.md,
    borderRadius: DesignTokens.radius.lg,
    borderWidth: 1,
    borderColor: DesignTokens.colors.info[200],
  },
  tipIcon: {
    fontSize: 24,
  },
  tipText: {
    flex: 1,
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.info[700],
    fontWeight: "500",
  },
  placeholderContainer: {
    height: SCREEN_WIDTH - 80,
    backgroundColor: DesignTokens.colors.neutral[100],
    borderRadius: DesignTokens.radius.xl,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: DesignTokens.spacing.xl,
    marginTop: DesignTokens.spacing.lg,
    borderWidth: 2,
    borderColor: DesignTokens.colors.neutral[200],
    borderStyle: "dashed",
  },
  placeholderIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: DesignTokens.colors.neutral[200],
    alignItems: "center",
    justifyContent: "center",
    marginBottom: DesignTokens.spacing.lg,
  },
  placeholderText: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: "600",
    color: DesignTokens.colors.text.secondary,
    marginBottom: DesignTokens.spacing.xs,
  },
  placeholderSubtext: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.tertiary,
  },
  previewContainer: {
    height: SCREEN_WIDTH - 80,
    marginHorizontal: DesignTokens.spacing.xl,
    marginTop: DesignTokens.spacing.lg,
    borderRadius: DesignTokens.radius.xl,
    overflow: "hidden",
  },
  previewImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  retakeButton: {
    position: "absolute",
    top: DesignTokens.spacing.md,
    right: DesignTokens.spacing.md,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
  },
  analyzingContainer: {
    alignItems: "center",
    paddingVertical: DesignTokens.spacing.xl,
  },
  analyzingText: {
    marginTop: DesignTokens.spacing.md,
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.primary[600],
  },
  resultCard: {
    backgroundColor: DesignTokens.colors.background.default,
    borderRadius: DesignTokens.radius.xl,
    padding: DesignTokens.spacing.lg,
    marginHorizontal: DesignTokens.spacing.xl,
    marginTop: DesignTokens.spacing.lg,
    borderWidth: 1,
    borderColor: DesignTokens.colors.neutral[200],
  },
  resultHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: DesignTokens.spacing.md,
  },
  resultInfo: {
    flex: 1,
  },
  resultName: {
    fontSize: DesignTokens.typography.size.xl,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
  },
  resultScientific: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    fontStyle: "italic",
    marginTop: 4,
  },
  confidenceBadge: {
    paddingHorizontal: DesignTokens.spacing.md,
    paddingVertical: DesignTokens.spacing.sm,
    borderRadius: DesignTokens.radius.full,
  },
  confidenceText: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: "700",
  },
  doshaContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.xs,
    backgroundColor: DesignTokens.colors.primary[50],
    paddingHorizontal: DesignTokens.spacing.md,
    paddingVertical: DesignTokens.spacing.sm,
    borderRadius: DesignTokens.radius.full,
    alignSelf: "flex-start",
    marginBottom: DesignTokens.spacing.md,
  },
  doshaText: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.primary[700],
  },
  benefitsContainer: {
    marginBottom: DesignTokens.spacing.md,
  },
  benefitsTitle: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.sm,
  },
  benefitRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.sm,
    marginBottom: DesignTokens.spacing.xs,
  },
  benefitText: {
    flex: 1,
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
  },
  alternativesContainer: {
    marginBottom: DesignTokens.spacing.md,
    backgroundColor: DesignTokens.colors.neutral[50],
    padding: DesignTokens.spacing.md,
    borderRadius: DesignTokens.radius.lg,
  },
  alternativesTitle: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
    marginBottom: DesignTokens.spacing.sm,
  },
  alternativeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: DesignTokens.spacing.xs,
  },
  alternativeName: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
  },
  alternativeConfidence: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.text.tertiary,
  },
  detailsButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: DesignTokens.spacing.sm,
    backgroundColor: DesignTokens.colors.primary[600],
    paddingVertical: DesignTokens.spacing.md,
    borderRadius: DesignTokens.radius.lg,
  },
  detailsButtonText: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: "#fff",
  },
  historySection: {
    marginTop: DesignTokens.spacing.xl,
    marginBottom: DesignTokens.spacing.xxl,
  },
  historySectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: DesignTokens.spacing.xl,
    marginBottom: DesignTokens.spacing.md,
  },
  historySectionTitle: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
  },
  viewAllText: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.primary[600],
  },
  historyItem: {
    width: 100,
    marginLeft: DesignTokens.spacing.xl,
  },
  historyImage: {
    width: 100,
    height: 100,
    borderRadius: DesignTokens.radius.lg,
    marginBottom: DesignTokens.spacing.xs,
    backgroundColor: DesignTokens.colors.neutral[200],
  },
  historyItemName: {
    fontSize: DesignTokens.typography.size.xs,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
    marginBottom: 2,
  },
  historyItemConfidence: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.tertiary,
  },
  actionsContainer: {
    flexDirection: "row",
    gap: DesignTokens.spacing.md,
    padding: DesignTokens.spacing.xl,
    backgroundColor: DesignTokens.colors.background.default,
    borderTopWidth: 1,
    borderTopColor: DesignTokens.colors.neutral[200],
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: DesignTokens.spacing.sm,
    paddingVertical: DesignTokens.spacing.lg,
    borderRadius: DesignTokens.radius.xl,
  },
  primaryButton: {
    backgroundColor: DesignTokens.colors.primary[600],
  },
  primaryButtonText: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "700",
    color: "#fff",
  },
  secondaryButton: {
    backgroundColor: DesignTokens.colors.background.default,
    borderWidth: 2,
    borderColor: DesignTokens.colors.primary[600],
  },
  secondaryButtonText: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "700",
    color: DesignTokens.colors.primary[600],
  },
  // Camera Styles
  cameraContainer: {
    flex: 1,
    backgroundColor: "#000",
  },
  camera: {
    flex: 1,
  },
  cameraHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: DesignTokens.spacing.lg,
    paddingTop: 60,
    zIndex: 10,
  },
  cameraIconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
  },
  guideOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 5,
  },
  guideBorder: {
    width: SCREEN_WIDTH - 100,
    height: SCREEN_WIDTH - 100,
    borderWidth: 3,
    borderColor: "#fff",
    borderRadius: DesignTokens.radius.xl,
  },
  guideText: {
    marginTop: DesignTokens.spacing.xl,
    fontSize: DesignTokens.typography.size.base,
    color: "#fff",
    fontWeight: "600",
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: DesignTokens.spacing.lg,
    paddingVertical: DesignTokens.spacing.sm,
    borderRadius: DesignTokens.radius.full,
  },
  cameraFooter: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 40,
    alignItems: "center",
    zIndex: 10,
  },
  captureButtonContainer: {
    alignItems: "center",
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.3)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "#fff",
  },
  captureInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#fff",
  },
  // Result Action Buttons
  resultActionsRow: {
    flexDirection: "row",
    gap: DesignTokens.spacing.sm,
    marginTop: DesignTokens.spacing.md,
  },
  resultActionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: DesignTokens.spacing.xs,
    paddingVertical: DesignTokens.spacing.sm,
    backgroundColor: DesignTokens.colors.background.default,
    borderWidth: 1,
    borderColor: DesignTokens.colors.primary[600],
    borderRadius: DesignTokens.radius.lg,
  },
  resultActionText: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.primary[600],
  },
  // Care Tips Preview
  careTipsPreview: {
    backgroundColor: DesignTokens.colors.warning[50],
    borderRadius: DesignTokens.radius.xl,
    padding: DesignTokens.spacing.lg,
    marginHorizontal: DesignTokens.spacing.xl,
    marginTop: DesignTokens.spacing.lg,
    borderWidth: 1,
    borderColor: DesignTokens.colors.warning[200],
  },
  careTipsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.sm,
    marginBottom: DesignTokens.spacing.md,
  },
  careTipsTitle: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "700",
    color: DesignTokens.colors.warning[700],
  },
  careTipRow: {
    flexDirection: "row",
    gap: DesignTokens.spacing.md,
    marginBottom: DesignTokens.spacing.sm,
  },
  careTipIcon: {
    fontSize: 20,
  },
  careTipContent: {
    flex: 1,
  },
  careTipTitle: {
    fontSize: DesignTokens.typography.size.sm,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
    marginBottom: 2,
  },
  careTipDescription: {
    fontSize: DesignTokens.typography.size.xs,
    color: DesignTokens.colors.text.secondary,
    lineHeight: 16,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  shareMenuContainer: {
    backgroundColor: DesignTokens.colors.background.default,
    borderTopLeftRadius: DesignTokens.radius.xl,
    borderTopRightRadius: DesignTokens.radius.xl,
    paddingBottom: 40,
    maxHeight: "70%",
  },
  careGuideContainer: {
    backgroundColor: DesignTokens.colors.background.default,
    borderTopLeftRadius: DesignTokens.radius.xl,
    borderTopRightRadius: DesignTokens.radius.xl,
    paddingBottom: 40,
    maxHeight: "90%",
    height: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: DesignTokens.spacing.xl,
    paddingVertical: DesignTokens.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: DesignTokens.colors.neutral[200],
  },
  modalTitle: {
    fontSize: DesignTokens.typography.size.xl,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
  },
  modalSubtitle: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    fontStyle: "italic",
    marginTop: 2,
  },
  shareOptionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: DesignTokens.spacing.lg,
    paddingTop: DesignTokens.spacing.xl,
    gap: DesignTokens.spacing.md,
  },
  shareOption: {
    width:
      (SCREEN_WIDTH -
        DesignTokens.spacing.lg * 2 -
        DesignTokens.spacing.md * 2) /
      3,
    alignItems: "center",
    paddingVertical: DesignTokens.spacing.lg,
  },
  shareIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: DesignTokens.colors.neutral[100],
    alignItems: "center",
    justifyContent: "center",
    marginBottom: DesignTokens.spacing.sm,
  },
  shareOptionText: {
    fontSize: DesignTokens.typography.size.xs,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
    textAlign: "center",
  },
  careGuideScroll: {
    flex: 1,
    paddingHorizontal: DesignTokens.spacing.xl,
  },
  careSection: {
    marginBottom: DesignTokens.spacing.xl,
    paddingTop: DesignTokens.spacing.lg,
  },
  careSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: DesignTokens.spacing.sm,
    marginBottom: DesignTokens.spacing.md,
    paddingBottom: DesignTokens.spacing.sm,
    borderBottomWidth: 2,
    borderBottomColor: DesignTokens.colors.neutral[200],
  },
  careSectionTitle: {
    fontSize: DesignTokens.typography.size.lg,
    fontWeight: "700",
    color: DesignTokens.colors.text.primary,
  },
  careTipItem: {
    flexDirection: "row",
    gap: DesignTokens.spacing.md,
    marginBottom: DesignTokens.spacing.lg,
    backgroundColor: DesignTokens.colors.neutral[50],
    padding: DesignTokens.spacing.md,
    borderRadius: DesignTokens.radius.lg,
  },
  careTipItemIcon: {
    fontSize: 24,
  },
  careTipItemContent: {
    flex: 1,
  },
  careTipItemTitle: {
    fontSize: DesignTokens.typography.size.base,
    fontWeight: "600",
    color: DesignTokens.colors.text.primary,
    marginBottom: 4,
  },
  careTipItemDescription: {
    fontSize: DesignTokens.typography.size.sm,
    color: DesignTokens.colors.text.secondary,
    lineHeight: 20,
  },
});
