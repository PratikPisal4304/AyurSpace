/**
 * ML Model Test Runner Component
 * Call this from Developer Settings or Debug Menu
 */

import { Alert } from "react-native";
import { runAllTests } from "./plantIdentification.test";

/**
 * Run ML model tests and show results
 */
export async function runMLTestSuite(): Promise<void> {
  try {
    Alert.alert(
      "🧪 ML Test Suite",
      "Running comprehensive ML model tests with virtual data...\n\nThis may take 10-15 seconds.",
      [{ text: "Start Testing", onPress: async () => await executeTests() }]
    );
  } catch (error) {
    Alert.alert("Error", "Failed to run test suite");
    console.error(error);
  }
}

async function executeTests() {
  try {
    const results = await runAllTests();

    if (results.success) {
      Alert.alert(
        "✅ Tests Passed!",
        `Test Suite Completed Successfully!\n\n` +
          `Total Tests: ${results.totalTests}\n` +
          `Passed: ${results.passedTests} ✅\n` +
          `Failed: ${results.failedTests} ❌\n` +
          `Success Rate: ${(
            (results.passedTests / results.totalTests) *
            100
          ).toFixed(1)}%\n\n` +
          `Average Confidence: ${(
            results.results.reduce((sum, r) => sum + r.confidence, 0) /
            results.results.length
          ).toFixed(1)}%\n\n` +
          `Check console for detailed logs.`,
        [{ text: "OK" }]
      );
    } else {
      const failedTests = results.results.filter((r) => !r.passed);
      Alert.alert(
        "⚠️ Some Tests Failed",
        `Test Suite Completed\n\n` +
          `Total Tests: ${results.totalTests}\n` +
          `Passed: ${results.passedTests} ✅\n` +
          `Failed: ${results.failedTests} ❌\n\n` +
          `Failed Tests:\n` +
          failedTests.map((t) => `• ${t.testName}`).join("\n") +
          `\n\nCheck console for detailed logs.`,
        [{ text: "OK" }]
      );
    }
  } catch (error) {
    Alert.alert(
      "❌ Test Failed",
      `Error running test suite:\n\n${error}\n\nCheck console for details.`
    );
    console.error("Test suite error:", error);
  }
}

/**
 * Quick test for single plant identification
 */
export async function quickMLTest(): Promise<void> {
  try {
    const { initializeMLModel, identifyPlantWithML, extractPlantFeatures } =
      await import("./plantIdentification");

    // Sample test plant
    const testPlant = {
      id: "quick_test",
      name: "Test Tulsi",
      scientificName: "Ocimum sanctum",
      category: "Herbs",
      description:
        "Holy Basil with heart-shaped serrated leaves and purple flowers",
    };

    // Initialize with test plant
    await initializeMLModel([testPlant]);

    // Extract features
    const features = extractPlantFeatures(testPlant);

    // Try to identify
    const result = await identifyPlantWithML(
      {
        leafShape: features.leafShape,
        leafColor: features.leafColor,
        hasFlowers: features.hasFlowers,
      },
      [testPlant]
    );

    Alert.alert(
      "🔬 Quick Test Result",
      `Identified: ${result.mainResult.name}\n` +
        `Confidence: ${result.mainResult.confidence}%\n` +
        `Processing Time: ${result.processingTime}ms\n` +
        `Features Matched: ${
          result.mainResult.matchedFeatures?.length || 0
        }\n\n` +
        `ML Model is working! ✅`
    );
  } catch (error) {
    Alert.alert("❌ Quick Test Failed", `${error}`);
    console.error("Quick test error:", error);
  }
}
