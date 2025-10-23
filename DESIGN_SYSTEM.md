# Indian Ayurveda UI/UX Design System for AyurSpace

## 🎨 Cultural Design Implementation Guide

### Color Palette Updates (Already Applied)

The `Colors.ts` file now includes:

- **Sacred Colors**: Saffron (#FF9933), Turmeric (#FFB300), Tulsi Green (#2E8B57), Kumkum Red (#B22222)
- **Dosha-Specific Palettes**:
  - Vata: Warm rust/gold tones (#FF9933)
  - Pitta: Cooling sea green/blue (#2E8B57)
  - Kapha: Energetic gold/crimson (#FFB300)
- **Neutral Tones**: Sandalwood cream (#F5E6D3), warm earth tones
- **Backgrounds**: Sandalwood cream, lotus cream, warm white

### Typography Requirements

#### Devanagari Font Integration

Add to `package.json`:

```json
{
  "dependencies": {
    "@expo-google-fonts/hind": "latest",
    "@expo-google-fonts/noto-sans-devanagari": "latest",
    "@expo-google-fonts/mukta": "latest",
    "expo-font": "latest"
  }
}
```

#### Line Height Standards

- Body text: 1.6-1.8
- Headlines: 1.4
- Captions: 1.5

### Icon System

#### Cultural Icons to Use

Replace standard icons with culturally relevant ones:

```typescript
// Icon Mapping
const CulturalIcons = {
  success: "🪔", // Diya lamp
  meditation: "🧘",
  plant: "🌿",
  flower: "🌺", // Lotus
  sacred: "🕉️", // Om symbol
  bell: "🔔", // Temple bell
  health: "💚",
  wellness: "✨",
};
```

### Component Styling

#### 1. Buttons - Pill Shaped with Golden Borders

```tsx
buttonStyle: {
  borderRadius: 999,  // Pill shape
  borderWidth: 2,
  borderColor: Colors.sacred.turmeric,
  backgroundColor: Colors.sacred.saffron,
  paddingVertical: 14,
  paddingHorizontal: 28,
  shadowColor: Colors.kapha[700],
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.2,
  shadowRadius: 8,
  elevation: 5,
}
```

#### 2. Cards - Soft Neumorphic with Large Corners

```tsx
cardStyle: {
  borderRadius: 24,  // Large rounded corners
  backgroundColor: Colors.background.sandalwood,
  padding: Spacing.lg,
  shadowColor: '#1A1410',
  shadowOffset: { width: 6, height: 6 },
  shadowOpacity: 0.15,
  shadowRadius: 12,
  elevation: 5,
  borderWidth: 1,
  borderColor: Colors.neutral[200],
}
```

#### 3. Traditional Patterns as Backgrounds

```tsx
// Add to component
<View style={styles.patternBackground}>
  <View style={styles.mandalaPattern} />
  {/* Content */}
</View>;

const styles = StyleSheet.create({
  patternBackground: {
    position: "relative",
    overflow: "hidden",
  },
  mandalaPattern: {
    position: "absolute",
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: Colors.vata[200],
    opacity: 0.1,
  },
});
```

### Screen-Specific Implementations

#### Camera/Scanner Screen

```
Headers:
- Hindi: पौधे की पहचान (Paudhe ki pehchaan)
- English: Plant Scanner
- Subtitle: प्राचीन ज्ञान से आधुनिक तकनीक तक

Icons:
- Use MaterialCommunityIcons "flower-tulip" instead of "scan"
- Use "leaf" for plant-related actions
- Use "sparkles" for analysis/magic moments

Colors:
- Primary: Colors.sacred.saffron
- Accent: Colors.pitta[500] (tulsi green)
- Background: Colors.background.sandalwood
```

#### Chat Screen

```
Headers:
- Hindi: आयुर्वेद सहायक (Ayurveda Sahayak)
- English: AI Ayurveda Assistant

Design Elements:
- Message bubbles with lotus petal shapes (rounded extensively)
- User messages: Saffron gradient
- AI messages: Sandalwood with tulsi green accent
- Add Om symbol (🕉️) before AI messages
- Use diya lamp (🪔) for success states
```

#### Remedies Screen

```
Headers:
- Hindi: प्राकृतिक उपचार (Prakritik Upchaar)
- English: Ayurvedic Remedies

Visual Elements:
- Category pills with golden borders
- Ingredient tags with paisley-inspired shapes
- Use marigold color (Colors.accent.marigold) for highlights
- Add subtle Kolam patterns in card backgrounds
```

#### Profile Screen

```
Headers:
- Hindi: मेरी प्रोफाइल (Meri Profile)
- English: My Profile

Dosha Display:
- Vata: Warm rust background with paisley pattern
- Pitta: Cool green background with lotus pattern
- Kapha: Golden yellow with geometric Rangoli pattern

Avatar:
- Circular with golden border (Colors.sacred.turmeric)
- Use Om symbol or lotus icon
```

### Animation Guidelines

#### Lotus Bloom Loader

```tsx
// Implement with Reanimated
import Animated, {
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

// Petals opening animation
const lotusLoader = useAnimatedStyle(() => ({
  transform: [
    {
      scale: withRepeat(
        withSequence(
          withTiming(1, { duration: 1000 }),
          withTiming(1.2, { duration: 1000 })
        ),
        -1,
        true
      ),
    },
  ],
  opacity: withRepeat(
    withSequence(
      withTiming(0.5, { duration: 1000 }),
      withTiming(1, { duration: 1000 })
    ),
    -1,
    true
  ),
}));
```

#### Petal Fall Success Animation

```tsx
// Success celebration with falling petals
// Use react-native-confetti or custom implementation
// Colors: Marigold, Lotus pink, Saffron
```

### Bilingual Support Implementation

#### Text Component Wrapper

```tsx
import React from "react";
import { Text, TextProps } from "react-native";

interface BilingualTextProps extends TextProps {
  hindi: string;
  english: string;
  language?: "hi" | "en";
}

export const BilingualText: React.FC<BilingualTextProps> = ({
  hindi,
  english,
  language = "en",
  style,
  ...props
}) => {
  const text = language === "hi" ? hindi : english;
  const fontFamily = language === "hi" ? "Hind" : "System";

  return (
    <Text style={[{ fontFamily, lineHeight: 1.8 }, style]} {...props}>
      {text}
    </Text>
  );
};
```

### Quick Implementation Checklist

- [x] Update Colors.ts with Indian palette
- [ ] Install Devanagari fonts (Hind, Noto Sans Devanagari)
- [ ] Replace icon system with cultural icons
- [ ] Update Button component (pill shape, golden borders)
- [ ] Update Card component (neumorphic, 24px corners)
- [ ] Add bilingual text throughout
- [ ] Implement pattern backgrounds (mandala, paisley, Kolam)
- [ ] Create lotus bloom loader animation
- [ ] Add petal fall success animation
- [ ] Update all screen headers with Hindi/English
- [ ] Replace color references: primary → sacred.saffron/vata[500]
- [ ] Test with Devanagari script
- [ ] Add Om symbols and diya lamps for spiritual elements

### Cultural Sensitivity Notes

1. **Om Symbol**: Use respectfully, only in spiritual/meditation contexts
2. **Diya Lamps**: Perfect for success states, achievements
3. **Lotus**: Symbol of purity, use for meditation/wellness features
4. **Rangoli/Kolam**: Geometric patterns for decorative backgrounds only
5. **Color Significance**:
   - Saffron: Spirituality, purity
   - Green: Nature, health, new beginnings
   - Red (Kumkum): Auspicious, celebratory
   - Yellow (Turmeric): Prosperity, health

### Next Steps for Full Implementation

1. Run `npm install @expo-google-fonts/hind expo-font`
2. Load fonts in `app/_layout.tsx`
3. Update each screen file with new color system
4. Replace all `Colors.primary[500]` with `Colors.sacred.saffron` or `Colors.vata[500]`
5. Add Hindi translations for all screen headers
6. Test bilingual rendering
7. Implement custom animations (lotus, petals)
8. Add pattern backgrounds to key screens

---

**Design Philosophy**: "Modern India meets Ancient Ayurveda" - Every element should feel authentic to Indian healing traditions while maintaining international UX standards and accessibility.
