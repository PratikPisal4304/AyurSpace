import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import Clipboard from "@react-native-community/clipboard";
import { Alert } from "react-native";

// Helper to get cache directory path
const getCacheDir = () => {
  return FileSystem.Paths?.cache?.uri || FileSystem.cacheDirectory || "";
};

// Helper to get document directory path
const getDocumentDir = () => {
  return FileSystem.Paths?.document?.uri || FileSystem.documentDirectory || "";
};

export interface ScanResult {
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

/**
 * Share scan result as text
 */
export async function shareScanAsText(scan: ScanResult): Promise<void> {
  try {
    const text = formatScanAsText(scan);

    if (await Sharing.isAvailableAsync()) {
      // Create temporary text file
      const fileUri = `${getCacheDir()}plant_scan_${scan.id}.txt`;
      await FileSystem.writeAsStringAsync(fileUri, text, {
        encoding: "utf8",
      });

      await Sharing.shareAsync(fileUri, {
        mimeType: "text/plain",
        dialogTitle: `Share ${scan.name} Details`,
      });

      // Clean up
      await FileSystem.deleteAsync(fileUri, { idempotent: true });
    } else {
      Alert.alert("Not Available", "Sharing is not available on this device");
    }
  } catch (error) {
    console.error("Error sharing text:", error);
    Alert.alert("Error", "Failed to share scan details");
  }
}

/**
 * Share scan result with image
 */
export async function shareScanWithImage(scan: ScanResult): Promise<void> {
  try {
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(scan.imageUri, {
        mimeType: "image/jpeg",
        dialogTitle: `Share ${scan.name}`,
      });
    } else {
      Alert.alert("Not Available", "Sharing is not available on this device");
    }
  } catch (error) {
    console.error("Error sharing image:", error);
    Alert.alert("Error", "Failed to share image");
  }
}

/**
 * Copy scan details to clipboard
 */
export function copyScanToClipboard(scan: ScanResult): void {
  try {
    const text = formatScanAsText(scan);
    Clipboard.setString(text);
    Alert.alert("Copied!", "Scan details copied to clipboard");
  } catch (error) {
    console.error("Error copying to clipboard:", error);
    Alert.alert("Error", "Failed to copy to clipboard");
  }
}

/**
 * Export scan history as JSON
 */
export async function exportHistoryAsJSON(scans: ScanResult[]): Promise<void> {
  try {
    const json = JSON.stringify(scans, null, 2);
    const timestamp = new Date().toISOString().split("T")[0];
    const fileUri = `${
      getDocumentDir()
    }ayurspace_history_${timestamp}.json`;

    await FileSystem.writeAsStringAsync(fileUri, json, {
      encoding: "utf8",
    });

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(fileUri, {
        mimeType: "application/json",
        dialogTitle: "Export Scan History",
      });
    }

    Alert.alert(
      "Exported",
      `History exported successfully!\n${scans.length} scans saved.`
    );
  } catch (error) {
    console.error("Error exporting history:", error);
    Alert.alert("Error", "Failed to export history");
  }
}

/**
 * Export scan history as CSV
 */
export async function exportHistoryAsCSV(scans: ScanResult[]): Promise<void> {
  try {
    // CSV Header
    let csv = "ID,Name,Scientific Name,Confidence,Dosha,Date,Time,Benefits\n";

    // Add each scan
    scans.forEach((scan) => {
      const date = new Date(scan.timestamp);
      const dateStr = date.toLocaleDateString();
      const timeStr = date.toLocaleTimeString();
      const benefits = scan.benefits.join("; ");

      csv += `${scan.id},"${scan.name}","${scan.scientificName}",${scan.confidence}%,"${scan.dosha}","${dateStr}","${timeStr}","${benefits}"\n`;
    });

    const timestamp = new Date().toISOString().split("T")[0];
    const fileUri = `${
      getDocumentDir()
    }ayurspace_history_${timestamp}.csv`;

    await FileSystem.writeAsStringAsync(fileUri, csv, {
      encoding: "utf8",
    });

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(fileUri, {
        mimeType: "text/csv",
        dialogTitle: "Export Scan History",
      });
    }

    Alert.alert(
      "Exported",
      `History exported as CSV!\n${scans.length} scans saved.`
    );
  } catch (error) {
    console.error("Error exporting CSV:", error);
    Alert.alert("Error", "Failed to export CSV");
  }
}

/**
 * Generate detailed plant care PDF report
 */
export async function generateCarePDF(scan: ScanResult): Promise<void> {
  try {
    // For now, create a detailed text report
    // In a real app, you'd use react-native-html-to-pdf or similar
    const report = generateCareReport(scan);
    const fileUri = `${getDocumentDir()}${scan.name.replace(
      /\s+/g,
      "_"
    )}_care_guide.txt`;

    await FileSystem.writeAsStringAsync(fileUri, report, {
      encoding: "utf8",
    });

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(fileUri, {
        mimeType: "text/plain",
        dialogTitle: `${scan.name} Care Guide`,
      });
    }

    Alert.alert("Success", "Care guide generated successfully!");
  } catch (error) {
    console.error("Error generating care guide:", error);
    Alert.alert("Error", "Failed to generate care guide");
  }
}

/**
 * Format scan as readable text
 */
function formatScanAsText(scan: ScanResult): string {
  const date = new Date(scan.timestamp);

  let text = `🌿 AyurSpace Plant Scan Report\n`;
  text += `${"=".repeat(40)}\n\n`;
  text += `Plant Name: ${scan.name}\n`;
  text += `Scientific Name: ${scan.scientificName}\n`;
  text += `Confidence: ${scan.confidence}%\n`;
  text += `Dosha: ${scan.dosha}\n`;
  text += `Date: ${date.toLocaleDateString()}\n`;
  text += `Time: ${date.toLocaleTimeString()}\n\n`;

  if (scan.benefits && scan.benefits.length > 0) {
    text += `Key Benefits:\n`;
    scan.benefits.forEach((benefit, index) => {
      text += `  ${index + 1}. ${benefit}\n`;
    });
    text += `\n`;
  }

  if (scan.alternativeMatches && scan.alternativeMatches.length > 0) {
    text += `Alternative Matches:\n`;
    scan.alternativeMatches.forEach((alt, index) => {
      text += `  ${index + 1}. ${alt.name} (${alt.confidence}%)\n`;
    });
    text += `\n`;
  }

  text += `${"=".repeat(40)}\n`;
  text += `Generated by AyurSpace\n`;
  text += `Your Ayurvedic Plant Companion\n`;

  return text;
}

/**
 * Generate comprehensive care report
 */
function generateCareReport(scan: ScanResult): string {
  const date = new Date(scan.timestamp);

  let report = `🌿 PLANT CARE GUIDE\n`;
  report += `${"=".repeat(50)}\n\n`;

  report += `PLANT INFORMATION\n`;
  report += `${"-".repeat(50)}\n`;
  report += `Common Name: ${scan.name}\n`;
  report += `Scientific Name: ${scan.scientificName}\n`;
  report += `Identification Confidence: ${scan.confidence}%\n`;
  report += `Ayurvedic Dosha: ${scan.dosha}\n`;
  report += `Scan Date: ${date.toLocaleDateString()} ${date.toLocaleTimeString()}\n\n`;

  report += `HEALTH BENEFITS\n`;
  report += `${"-".repeat(50)}\n`;
  if (scan.benefits && scan.benefits.length > 0) {
    scan.benefits.forEach((benefit, index) => {
      report += `${index + 1}. ${benefit}\n`;
    });
  } else {
    report += `Benefits information not available.\n`;
  }
  report += `\n`;

  report += `CARE INSTRUCTIONS\n`;
  report += `${"-".repeat(50)}\n`;
  report += `Watering: Water when top soil feels dry\n`;
  report += `Sunlight: Provide adequate indirect sunlight\n`;
  report += `Soil: Use well-draining potting mix\n`;
  report += `Temperature: Keep in moderate temperatures (18-25°C)\n`;
  report += `Humidity: Maintain moderate humidity levels\n\n`;

  report += `AYURVEDIC USAGE\n`;
  report += `${"-".repeat(50)}\n`;
  report += `Dosha Balance: ${scan.dosha}\n`;
  report += `Traditional Uses: Consult an Ayurvedic practitioner\n`;
  report += `Preparation: Follow traditional Ayurvedic methods\n`;
  report += `Dosage: As recommended by healthcare professional\n\n`;

  report += `PRECAUTIONS\n`;
  report += `${"-".repeat(50)}\n`;
  report += `• Always consult a healthcare professional before use\n`;
  report += `• Some plants may cause allergic reactions\n`;
  report += `• Keep out of reach of children and pets\n`;
  report += `• Verify identification with multiple sources\n`;
  report += `• Do not ingest unless confirmed safe\n\n`;

  report += `${"=".repeat(50)}\n`;
  report += `This report was generated by AyurSpace\n`;
  report += `Your Ayurvedic Plant Identification Companion\n`;
  report += `\n`;
  report += `Disclaimer: This information is for educational purposes.\n`;
  report += `Always consult qualified professionals before using plants\n`;
  report += `for medicinal purposes.\n`;

  return report;
}

/**
 * Share quick summary
 */
export function shareQuickSummary(scan: ScanResult): void {
  const summary = `🌿 Just identified ${scan.name} (${scan.scientificName}) with ${scan.confidence}% confidence using AyurSpace! #Ayurveda #PlantIdentification`;

  Clipboard.setString(summary);
  Alert.alert(
    "Copied!",
    "Quick summary copied to clipboard. Paste it wherever you want to share!"
  );
}
