/**
 * Plant Identification ML Model Test Suite
 * This file tests the AI-powered local recognition system with virtual data
 */

import {
  initializeMLModel,
  identifyPlantWithML,
  trainModelWithFeedback,
  getModelStatistics,
  extractPlantFeatures,
  PlantFeatures,
} from "./plantIdentification";

// Virtual test plants database
const virtualPlantsDatabase = [
  {
    id: "test_1",
    name: "Virtual Tulsi",
    scientificName: "Ocimum sanctum",
    hindi: "तुलसी",
    category: "Herbs",
    description:
      "Holy Basil with heart-shaped serrated leaves, small purple flowers, and aromatic smell. Grows as a small herb with soft stems.",
    benefits: ["Immunity", "Respiratory"],
  },
  {
    id: "test_2",
    name: "Virtual Neem",
    scientificName: "Azadirachta indica",
    hindi: "नीम",
    category: "Bark",
    description:
      "Large tree with compound serrated leaves. Dark green foliage with small white flowers. Has woody stems and rough bark texture.",
    benefits: ["Skin", "Blood Purifier"],
  },
  {
    id: "test_3",
    name: "Virtual Ashwagandha",
    scientificName: "Withania somnifera",
    hindi: "अश्वगंधा",
    category: "Roots",
    description:
      "Small shrub with oval smooth leaves. Yellow flowers and red berries. Grows to medium height with woody stems.",
    benefits: ["Energy", "Stress"],
  },
  {
    id: "test_4",
    name: "Virtual Brahmi",
    scientificName: "Bacopa monnieri",
    hindi: "ब्राह्मी",
    category: "Herbs",
    description:
      "Aquatic herb with small round smooth leaves. Light green color with white flowers. Soft stems and waxy texture.",
    benefits: ["Memory", "Brain Health"],
  },
  {
    id: "test_5",
    name: "Virtual Giloy",
    scientificName: "Tinospora cordifolia",
    hindi: "गिलोय",
    category: "Herbs",
    description:
      "Climbing vine with heart-shaped smooth leaves. Dark green foliage. Has hollow stems and smooth texture. No prominent flowers.",
    benefits: ["Immunity", "Fever"],
  },
];

// Test scenarios with expected features
const testScenarios = [
  {
    name: "Tulsi Recognition Test",
    description: "Test identification of Tulsi plant",
    observedFeatures: {
      leafShape: "heart" as const,
      leafEdge: "serrated" as const,
      leafColor: "dark-green" as const,
      flowerColor: "purple" as const,
      hasFlowers: true,
      hasFruits: false,
      plantHeight: "small" as const,
      growthPattern: "herb" as const,
      stemType: "soft" as const,
      texture: "smooth" as const,
    },
    expectedPlant: "Virtual Tulsi",
    minimumConfidence: 80,
  },
  {
    name: "Neem Tree Recognition Test",
    description: "Test identification of Neem tree",
    observedFeatures: {
      leafShape: "compound" as const,
      leafEdge: "serrated" as const,
      leafColor: "dark-green" as const,
      flowerColor: "white" as const,
      hasFlowers: true,
      hasFruits: false,
      plantHeight: "tall" as const,
      growthPattern: "tree" as const,
      stemType: "woody" as const,
      texture: "rough" as const,
    },
    expectedPlant: "Virtual Neem",
    minimumConfidence: 75,
  },
  {
    name: "Brahmi Herb Recognition Test",
    description: "Test identification of Brahmi aquatic herb",
    observedFeatures: {
      leafShape: "round" as const,
      leafEdge: "smooth" as const,
      leafColor: "light-green" as const,
      flowerColor: "white" as const,
      hasFlowers: true,
      hasFruits: false,
      plantHeight: "small" as const,
      growthPattern: "herb" as const,
      stemType: "soft" as const,
      texture: "waxy" as const,
    },
    expectedPlant: "Virtual Brahmi",
    minimumConfidence: 70,
  },
  {
    name: "Giloy Vine Recognition Test",
    description: "Test identification of Giloy climbing vine",
    observedFeatures: {
      leafShape: "heart" as const,
      leafEdge: "smooth" as const,
      leafColor: "dark-green" as const,
      hasFlowers: false,
      hasFruits: false,
      plantHeight: "medium" as const,
      growthPattern: "vine" as const,
      stemType: "hollow" as const,
      texture: "smooth" as const,
    },
    expectedPlant: "Virtual Giloy",
    minimumConfidence: 65,
  },
  {
    name: "Partial Features Test",
    description: "Test with only some features observed",
    observedFeatures: {
      leafShape: "oval" as const,
      leafColor: "light-green" as const,
      hasFlowers: true,
      flowerColor: "yellow" as const,
      plantHeight: "medium" as const,
    },
    expectedPlant: "Virtual Ashwagandha",
    minimumConfidence: 50,
  },
];

/**
 * Run comprehensive test suite
 */
export async function runMLModelTests(): Promise<{
  success: boolean;
  totalTests: number;
  passedTests: number;
  failedTests: number;
  results: Array<{
    testName: string;
    passed: boolean;
    confidence: number;
    identifiedPlant: string;
    expectedPlant: string;
    processingTime: number;
    matchedFeatures?: string[];
  }>;
}> {
  console.log("🚀 Starting ML Model Test Suite...\n");

  const results: Array<{
    testName: string;
    passed: boolean;
    confidence: number;
    identifiedPlant: string;
    expectedPlant: string;
    processingTime: number;
    matchedFeatures?: string[];
  }> = [];

  try {
    // Step 1: Initialize ML Model
    console.log("📚 Step 1: Initializing ML Model with virtual data...");
    const trainingCount = await initializeMLModel(virtualPlantsDatabase);
    console.log(
      `✅ Model initialized with ${trainingCount} training samples\n`
    );

    // Step 2: Get initial model statistics
    console.log("📊 Step 2: Getting initial model statistics...");
    const initialStats = await getModelStatistics();
    console.log(`   Total Samples: ${initialStats.totalSamples}`);
    console.log(
      `   Average Accuracy: ${(initialStats.averageAccuracy * 100).toFixed(1)}%`
    );
    console.log(`   Model Version: ${initialStats.modelVersion}\n`);

    // Step 3: Run test scenarios
    console.log("🧪 Step 3: Running identification test scenarios...\n");

    for (const scenario of testScenarios) {
      console.log(`Testing: ${scenario.name}`);
      console.log(`Description: ${scenario.description}`);

      try {
        const result = await identifyPlantWithML(
          scenario.observedFeatures,
          virtualPlantsDatabase
        );

        const identified = result.mainResult.name;
        const confidence = result.mainResult.confidence;
        const passed =
          identified === scenario.expectedPlant &&
          confidence >= scenario.minimumConfidence;

        console.log(`   Identified: ${identified}`);
        console.log(`   Confidence: ${confidence}%`);
        console.log(
          `   Expected: ${scenario.expectedPlant} (min ${scenario.minimumConfidence}%)`
        );
        console.log(
          `   Matched Features: ${
            result.mainResult.matchedFeatures?.join(", ") || "none"
          }`
        );
        console.log(`   Processing Time: ${result.processingTime}ms`);
        console.log(`   Status: ${passed ? "✅ PASSED" : "❌ FAILED"}\n`);

        results.push({
          testName: scenario.name,
          passed,
          confidence,
          identifiedPlant: identified,
          expectedPlant: scenario.expectedPlant,
          processingTime: result.processingTime,
          matchedFeatures: result.mainResult.matchedFeatures,
        });

        // Train model with feedback
        const correctPlantId =
          virtualPlantsDatabase.find((p) => p.name === scenario.expectedPlant)
            ?.id || "";
        if (correctPlantId) {
          await trainModelWithFeedback(
            correctPlantId,
            passed,
            scenario.observedFeatures
          );
        }
      } catch (error) {
        console.log(`   ❌ ERROR: ${error}\n`);
        results.push({
          testName: scenario.name,
          passed: false,
          confidence: 0,
          identifiedPlant: "Error",
          expectedPlant: scenario.expectedPlant,
          processingTime: 0,
        });
      }
    }

    // Step 4: Get updated model statistics
    console.log(
      "📊 Step 4: Getting updated model statistics after training..."
    );
    const finalStats = await getModelStatistics();
    console.log(`   Total Samples: ${finalStats.totalSamples}`);
    console.log(
      `   Average Accuracy: ${(finalStats.averageAccuracy * 100).toFixed(1)}%`
    );
    console.log(`   Model Version: ${finalStats.modelVersion}\n`);

    // Step 5: Summary
    const passedTests = results.filter((r) => r.passed).length;
    const failedTests = results.length - passedTests;
    const successRate = (passedTests / results.length) * 100;

    console.log("=".repeat(60));
    console.log("📋 TEST SUMMARY");
    console.log("=".repeat(60));
    console.log(`Total Tests: ${results.length}`);
    console.log(`Passed: ${passedTests} ✅`);
    console.log(`Failed: ${failedTests} ❌`);
    console.log(`Success Rate: ${successRate.toFixed(1)}%`);
    console.log(
      `Average Confidence: ${(
        results.reduce((sum, r) => sum + r.confidence, 0) / results.length
      ).toFixed(1)}%`
    );
    console.log("=".repeat(60));

    return {
      success: successRate >= 80,
      totalTests: results.length,
      passedTests,
      failedTests,
      results,
    };
  } catch (error) {
    console.error("❌ Test suite failed:", error);
    return {
      success: false,
      totalTests: 0,
      passedTests: 0,
      failedTests: 0,
      results: [],
    };
  }
}

/**
 * Test feature extraction accuracy
 */
export function testFeatureExtraction(): void {
  console.log("🔬 Testing Feature Extraction...\n");

  for (const plant of virtualPlantsDatabase) {
    console.log(`Plant: ${plant.name}`);
    const features = extractPlantFeatures(plant);
    console.log(`   Leaf Shape: ${features.leafShape}`);
    console.log(`   Leaf Edge: ${features.leafEdge}`);
    console.log(`   Leaf Color: ${features.leafColor}`);
    console.log(`   Flower Color: ${features.flowerColor || "N/A"}`);
    console.log(`   Has Flowers: ${features.hasFlowers}`);
    console.log(`   Has Fruits: ${features.hasFruits}`);
    console.log(`   Plant Height: ${features.plantHeight}`);
    console.log(`   Growth Pattern: ${features.growthPattern}`);
    console.log(`   Stem Type: ${features.stemType}`);
    console.log(`   Texture: ${features.texture}\n`);
  }
}

/**
 * Run all tests
 */
export async function runAllTests() {
  console.log("\n");
  console.log("🌿 AYURSPACE PLANT IDENTIFICATION ML TEST SUITE 🌿");
  console.log("=".repeat(60));
  console.log("\n");

  // Test 1: Feature Extraction
  testFeatureExtraction();

  console.log("\n");

  // Test 2: ML Model Recognition
  const mlResults = await runMLModelTests();

  return mlResults;
}

// Jest test suite
describe("Plant Identification ML Service", () => {
  test("should export required functions", () => {
    expect(typeof initializeMLModel).toBe("function");
    expect(typeof identifyPlantWithML).toBe("function");
    expect(typeof trainModelWithFeedback).toBe("function");
    expect(typeof getModelStatistics).toBe("function");
    expect(typeof extractPlantFeatures).toBe("function");
  });

  test("runAllTests should be a function", () => {
    expect(typeof runAllTests).toBe("function");
  });
});
