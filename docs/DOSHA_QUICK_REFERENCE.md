# Dosha Quiz & Profile - Quick Reference

## 🎯 Quick Navigation

### Routes:

- `/dosha-quiz` - Take the Prakriti assessment
- `/dosha-profile` - View your personalized profile

### Data Storage:

- `@ayurspace_dosha_profile` - Saved DoshaProfile object
- `@ayurspace_dosha_answers` - Quiz answers (for retake reference)

## 📊 Quiz Structure

```
45 Questions across 5 Categories:

1. PHYSICAL (15 questions)
   ├── Body frame
   ├── Skin type
   ├── Hair quality
   ├── Eyes
   ├── Teeth & gums
   ├── Joints
   ├── Nails
   ├── Body temperature
   ├── Sweating
   └── Voice

2. DIGESTIVE (10 questions)
   ├── Appetite
   ├── Digestion
   ├── Thirst
   ├── Bowel movement
   └── Food preference

3. MENTAL (12 questions)
   ├── Mind nature
   ├── Memory
   ├── Speech pattern
   └── Emotions

4. LIFESTYLE (8 questions)
   ├── Sleep pattern
   ├── Dreams
   ├── Activity level
   ├── Weather preference
   └── Exercise preference

5. BEHAVIORAL (8 questions)
   ├── Decision making
   ├── Spending habits
   ├── Work style
   └── Social nature
```

## 🎨 Dosha Colors

```
Vata   → Purple  (#8B5CF6) → Air + Space
Pitta  → Red     (#EF4444) → Fire + Water
Kapha  → Green   (#10B981) → Earth + Water
```

## 📋 DoshaProfile Interface

```typescript
{
  primary: 'vata' | 'pitta' | 'kapha',
  secondary?: 'vata' | 'pitta' | 'kapha',
  percentage: {
    vata: number,    // 0-100
    pitta: number,   // 0-100
    kapha: number    // 0-100
  },
  constitution: 'single' | 'dual' | 'tri-doshic'
}
```

## 🧮 Constitution Determination

```
IF primary >= 60%
  → SINGLE DOSHA

ELSE IF primary + secondary >= 80%
  → DUAL DOSHA

ELSE
  → TRI-DOSHIC
```

## 📱 Screen Flow

```
User Flow:
1. Open app
2. Navigate to Profile or Home
3. Click "Know Your Dosha" / "Take Quiz"
4. Complete 45 questions (one by one)
5. View results (completion screen)
6. Click "View Full Profile"
7. Explore recommendations
8. Navigate to Remedies/Wellness

Technical Flow:
Quiz Start
  ↓
Load questions from doshaQuizData.ts
  ↓
User answers question
  ↓
Save to state: answers[questionId] = optionIndex
  ↓
Navigate next (with animation)
  ↓
On finish: calculateDoshaScore(answers)
  ↓
determineDoshaProfile(scores)
  ↓
Save to AsyncStorage
  ↓
Show results
  ↓
Navigate to profile screen
  ↓
Load from AsyncStorage
  ↓
Display personalized info
```

## 🔧 Key Functions

### In `doshaQuizData.ts`:

```typescript
calculateDoshaScore(answers): DoshaScore
  // Returns: { vata: 45, pitta: 60, kapha: 30 }

determineDoshaProfile(scores): DoshaProfile
  // Returns: { primary: 'pitta', secondary: 'vata', ... }
```

### In `dosha-quiz.tsx`:

```typescript
handleSelectOption(optionIndex);
// Saves user selection

handleNext();
// Navigates to next question with animation

completeQuiz();
// Calculates results and saves to storage
```

### In `dosha-profile.tsx`:

```typescript
loadProfile();
// Loads saved profile from AsyncStorage

getDoshaColor(dosha);
// Returns color for dosha badge

getDoshaGradient(dosha);
// Returns gradient colors for header card
```

## 🌍 Multilingual Support

### Language Keys:

```
en.json - English
hi.json - Hindi (हिंदी)
mr.json - Marathi (मराठी)
```

### Usage in Components:

```typescript
const { t, i18n } = useTranslation();

// Get current language
const lang = i18n.language; // 'en' | 'hi' | 'mr'

// Get localized question
if (lang === "hi") return question.questionHi;
if (lang === "mr") return question.questionMr;
return question.question;
```

## 📦 Dependencies

```json
{
  "react": "^18.x",
  "react-native": "^0.74.x",
  "expo": "~54.x",
  "expo-linear-gradient": "~13.x",
  "@expo/vector-icons": "^14.x",
  "expo-router": "~4.x",
  "react-i18next": "^15.x",
  "@react-native-async-storage/async-storage": "^2.x"
}
```

## 🎯 Testing Commands

```bash
# Start development server
npm start

# Test on iOS simulator
npm run ios

# Test on Android emulator
npm run android

# Type check
npx tsc --noEmit

# Clear cache
npm start -- --clear
```

## 📊 Sample Data

### Example Quiz Answer:

```typescript
{
  "body_frame": 1,        // Pitta option
  "skin_type": 1,         // Pitta option
  "hair_quality": 0,      // Vata option
  // ... 42 more answers
}
```

### Example Profile:

```typescript
{
  "primary": "pitta",
  "secondary": "vata",
  "percentage": {
    "vata": 30,
    "pitta": 45,
    "kapha": 25
  },
  "constitution": "dual"
}
```

## 🚀 Quick Start Guide

### 1. Navigate to Quiz:

```typescript
import { useRouter } from "expo-router";

const router = useRouter();
router.push("/dosha-quiz");
```

### 2. Access Saved Profile:

```typescript
import AsyncStorage from "@react-native-async-storage/async-storage";

const profile = await AsyncStorage.getItem("@ayurspace_dosha_profile");
const doshaProfile = JSON.parse(profile);
```

### 3. Use Profile Data:

```typescript
if (doshaProfile.primary === "vata") {
  // Show Vata-specific content
} else if (doshaProfile.primary === "pitta") {
  // Show Pitta-specific content
} else {
  // Show Kapha-specific content
}
```

## 📈 Component Metrics

| Component         | Lines | Complexity | State Variables |
| ----------------- | ----- | ---------- | --------------- |
| dosha-quiz.tsx    | 810   | Medium     | 5               |
| dosha-profile.tsx | 815   | Medium     | 2               |
| doshaQuizData.ts  | 620   | Low        | 0               |

## 🎨 Style Guide

### Card Shadow:

```typescript
Platform.select({
  ios: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  android: {
    elevation: 4,
  },
});
```

### Animation:

```typescript
Animated.timing(slideAnim, {
  toValue: -width,
  duration: 300,
  useNativeDriver: true,
}).start();
```

## 🔍 Troubleshooting

### Issue: Profile not loading

**Solution**: Check if quiz was completed and saved to AsyncStorage

### Issue: Translations not showing

**Solution**: Verify i18n is initialized and language files are imported

### Issue: Animation stuttering

**Solution**: Enable `useNativeDriver: true` for transforms

### Issue: Colors not matching

**Solution**: Use DesignTokens.colors.primary[500] format

## ✅ Checklist Before Deployment

- [ ] All 45 questions tested
- [ ] All 3 languages verified
- [ ] AsyncStorage persistence working
- [ ] Animations smooth
- [ ] Profile screen displays correctly
- [ ] Empty state handled
- [ ] Navigation working
- [ ] No TypeScript errors
- [ ] No console warnings
- [ ] Performance optimized

---

**Quick Links**:

- Full Documentation: `DOSHA_QUIZ_COMPLETE.md`
- Quiz Data: `src/data/doshaQuizData.ts`
- Quiz Screen: `app/dosha-quiz.tsx`
- Profile Screen: `app/dosha-profile.tsx`
