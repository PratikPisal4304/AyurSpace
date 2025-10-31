# 🧪 Quick Start: Testing the ML Model

## Run Tests from Terminal

```bash
# Start the app
npm start

# In app console, the ML model will auto-initialize
# You'll see: ✅ ML Model initialized with 30 samples
```

## Test in the App

1. **Open Camera Screen**

   - Look for green "ML Ready" badge at top
   - Shows: "30 plants • 100% accuracy"

2. **Scan a Plant**

   - ML model will automatically be used
   - Results show source: "ml" or "local"

3. **Check Console Logs**
   ```
   🤖 Initializing ML Model...
   ✅ ML Model Ready: 30 samples, 100.0% accuracy
   ```

## Run Full Test Suite (Advanced)

### Option 1: From Code

```typescript
import { runAllTests } from "@/services/plantIdentification.test";

// Run all tests
const results = await runAllTests();
console.log(
  `Success Rate: ${(results.passedTests / results.totalTests) * 100}%`
);
```

### Option 2: From UI (Add to Developer Menu)

```typescript
import { runMLTestSuite } from "@/services/mlTestRunner";

// Add button in camera screen or settings
<TouchableOpacity onPress={runMLTestSuite}>
  <Text>🧪 Run ML Tests</Text>
</TouchableOpacity>;
```

## Expected Test Results

```
🧪 RUNNING ML TESTS...
═══════════════════════════════════════════════════

📚 Initializing ML Model...
✅ Model initialized with 5 training samples

📊 Initial Statistics:
   Total Samples: 5
   Average Accuracy: 100.0%
   Model Version: 1.0.0

🧪 Running Test Scenarios...

Testing: Tulsi Recognition Test
   Identified: Virtual Tulsi
   Confidence: 88%
   Expected: Virtual Tulsi (min 80%)
   Matched Features: leafShape, leafEdge, leafColor, flowerColor, hasFlowers
   Status: ✅ PASSED

Testing: Neem Tree Recognition Test
   Identified: Virtual Neem
   Confidence: 92%
   Expected: Virtual Neem (min 75%)
   Matched Features: leafShape, leafEdge, growthPattern, stemType
   Status: ✅ PASSED

[... 3 more tests ...]

═══════════════════════════════════════════════════
📋 TEST SUMMARY
═══════════════════════════════════════════════════
Total Tests: 5
Passed: 5 ✅
Failed: 0 ❌
Success Rate: 100.0%
Average Confidence: 82.4%
═══════════════════════════════════════════════════
```

## Verify ML is Working

### Check 1: Model Initialization

```typescript
import { getModelStatistics } from "@/services/plantIdentification";

const stats = await getModelStatistics();
console.log(stats);
// Expected: { totalSamples: 30, averageAccuracy: 1.0, ... }
```

### Check 2: Single Identification

```typescript
import {
  identifyPlantWithML,
  extractPlantFeatures,
} from "@/services/plantIdentification";

const plant = { name: "Tulsi", category: "Herbs", description: "..." };
const features = extractPlantFeatures(plant);
const result = await identifyPlantWithML(features, [plant]);

console.log(result.mainResult.confidence); // Should be >80%
```

### Check 3: Camera Screen

- Open camera screen
- Look for "ML Ready" badge with green background
- Should show: "30 plants • 100% accuracy"

## Troubleshooting

### ML Model Not Initializing

**Problem**: No "ML Ready" badge appears

**Solution**:

1. Check console for errors
2. Clear AsyncStorage:
   ```typescript
   await AsyncStorage.clear();
   ```
3. Restart app

### Low Confidence Scores

**Problem**: All results show <50% confidence

**Solution**:

1. Check feature extraction logic
2. Verify training data in AsyncStorage
3. Re-initialize model:
   ```typescript
   await initializeMLModel(plantsDatabase);
   ```

## Next Steps

1. ✅ Test in development environment
2. ✅ Monitor console logs for ML activity
3. ✅ Check accuracy metrics after scans
4. ✅ Collect user feedback for training
5. ✅ Review performance metrics

---

**Full Documentation**: See `docs/ML_IMPLEMENTATION.md`
