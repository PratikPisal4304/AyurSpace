# 🔧 Quick Fix Guide - Update Color References

## Current Status

✅ Indian color system implemented in `Colors.ts`
❌ Old color references (`Colors.primary`, `Colors.earth`) need updating

## Global Find & Replace

### Step 1: Replace `Colors.primary` with Indian colors

```bash
# In VSCode, use Find & Replace (Ctrl+Shift+H)

# Replace primary color references:
Colors.primary[50]  → Colors.vata[50]
Colors.primary[100] → Colors.vata[100]
Colors.primary[200] → Colors.vata[200]
Colors.primary[300] → Colors.vata[300]
Colors.primary[400] → Colors.vata[400]
Colors.primary[500] → Colors.sacred.saffron  (or Colors.vata[500])
Colors.primary[600] → Colors.vata[600]
Colors.primary[700] → Colors.vata[700]
Colors.primary[800] → Colors.vata[800]
Colors.primary[900] → Colors.vata[900]
```

### Step 2: Replace `Colors.earth` with Kapha colors

```bash
Colors.earth[50]  → Colors.kapha[50]
Colors.earth[100] → Colors.kapha[100]
Colors.earth[200] → Colors.kapha[200]
Colors.earth[300] → Colors.kapha[300]
Colors.earth[400] → Colors.kapha[400]
Colors.earth[500] → Colors.sacred.turmeric  (or Colors.kapha[500])
Colors.earth[600] → Colors.kapha[600]
Colors.earth[700] → Colors.kapha[700]
Colors.earth[800] → Colors.kapha[800]
Colors.earth[900] → Colors.kapha[900]
```

## Files to Update (52 errors)

### Priority 1 - Components

- [ ] `src/components/common/PlantCard.tsx` (5 errors)
- [ ] `src/components/common/Button.tsx` (if exists)
- [ ] `src/components/common/Card.tsx` (if exists)

### Priority 2 - Tab Screens

- [ ] `app/(tabs)/camera.tsx` (8 errors) ⚠️ Also remove `LinearGradient` import
- [ ] `app/(tabs)/chat.tsx` (5 errors)
- [ ] `app/(tabs)/index.tsx` (6 errors)
- [ ] `app/(tabs)/profile.tsx` (12 errors)
- [ ] `app/(tabs)/remedies.tsx` (7 errors)

### Priority 3 - Modules

- [ ] `src/modules/encyclopedia/PlantDetail.tsx` (6 errors)

## camera.tsx Specific Fixes

### Remove unused import:

```tsx
// Remove this line:
import { LinearGradient } from "expo-linear-gradient";
```

### Add missing styles:

```tsx
const styles = StyleSheet.create({
  // ... existing styles

  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.sacred.lotus,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.sacred.turmeric,
  },
  titleEnglish: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginTop: Spacing.xs,
  },
  subtitleEnglish: {
    fontSize: 14,
    color: Colors.neutral[500],
    textAlign: "center",
    marginTop: Spacing.xs,
  },
});
```

## Automated Fix Script

Run this in your terminal (requires `sed` or similar):

```bash
# For Unix/Mac/Git Bash
cd /d/Major/AyurSpace

# Replace Colors.primary[500] with Colors.sacred.saffron
find ./src ./app -name "*.tsx" -type f -exec sed -i 's/Colors\.primary\[500\]/Colors.sacred.saffron/g' {} +

# Replace Colors.primary (others) with Colors.vata
find ./src ./app -name "*.tsx" -type f -exec sed -i 's/Colors\.primary/Colors.vata/g' {} +

# Replace Colors.earth with Colors.kapha
find ./src ./app -name "*.tsx" -type f -exec sed -i 's/Colors\.earth/Colors.kapha/g' {} +
```

## Manual Color Mapping Guide

### Context-Specific Replacements

**For Success States:**

- Use `Colors.sacred.tulsi` or `Colors.pitta[500]` (green)

**For Warnings:**

- Use `Colors.sacred.turmeric` or `Colors.kapha[500]` (gold)

**For Errors:**

- Use `Colors.sacred.kumkum` (red)

**For Primary Actions:**

- Use `Colors.sacred.saffron` or `Colors.vata[500]` (orange)

**For Backgrounds:**

- Use `Colors.background.sandalwood` (cream)
- Use `Colors.background.lotus` (light pink/cream)

**For Borders:**

- Use `Colors.sacred.turmeric` (golden borders)

## Verification Checklist

After making changes:

- [ ] Run `npm run type-check` or check TypeScript errors
- [ ] All `Colors.primary` references removed
- [ ] All `Colors.earth` references removed
- [ ] Camera.tsx has no `LinearGradient` import
- [ ] All missing styles added to camera.tsx
- [ ] App compiles without color-related errors
- [ ] Run `npx expo start` to test

## Quick Color Reference

```typescript
// NEW Indian Color System
Colors.sacred.saffron; // #FF9933 - Main actions (replaces primary[500])
Colors.sacred.turmeric; // #FFB300 - Highlights (replaces earth[500])
Colors.sacred.tulsi; // #2E8B57 - Success/health
Colors.sacred.kumkum; // #B22222 - Errors
Colors.background.sandalwood; // #F5E6D3 - Backgrounds

Colors.vata[500]; // #FF9933 - Warm/grounding
Colors.pitta[500]; // #2E8B57 - Cool/balancing
Colors.kapha[500]; // #FFB300 - Energizing

Colors.neutral[50 - 900]; // Warm neutrals (unchanged)
```

## Next Steps After Fixes

1. ✅ Fix all color references
2. ⬜ Install Devanagari fonts
3. ⬜ Complete camera.tsx redesign
4. ⬜ Test on device
5. ⬜ Add pattern backgrounds
6. ⬜ Implement animations

---

**Estimated Fix Time**: 15-20 minutes with find & replace
**Impact**: Resolves all 52 TypeScript errors
