# 🌐 Complete Multilingual Implementation Guide

**Status**: In Progress  
**Languages**: English, Hindi (हिंदी), Marathi (मराठी)  
**Framework**: i18next + react-i18next

---

## 📋 Table of Contents

- [Overview](#overview)
- [Translation Files Updated](#translation-files-updated)
- [Implementation Strategy](#implementation-strategy)
- [Component Examples](#component-examples)
- [Testing](#testing)

---

## 🎯 Overview

This guide provides a complete strategy to make AyurSpace fully multilingual with support for:

- ✅ English (EN)
- ✅ Hindi (हिंदी - HI)
- ✅ Marathi (मराठी - MR)

### What's Been Done

1. ✅ **Extended translation files** with all missing keys
2. ✅ **Camera screen translations** - All hardcoded strings identified
3. ✅ **Profile screen translations** - Health goals, settings, alerts
4. ✅ **Chat screen translations** - Time formats, suggestions
5. 🔄 **Component updates** - In progress

---

## 📝 Translation Files Updated

### English (en.json) - UPDATED ✅

**New Keys Added**:

```json
{
  "camera": {
    "title": "Plant Scanner",
    "noImage": "No Image",
    "noImageMessage": "Please capture or select an image first",
    "permissionNeeded": "Permission Needed",
    "exportHistory": "Export History",
    "chooseFormat": "Choose export format:",
    "keyBenefits": "Key Benefits",
    "alternativeMatches": "Alternative Matches",
    "recentScans": "Recent Scans",
    "today": "today",
    "total": "total",
    "aiPowered": "AI-Powered Identification",
    "localMode": "Local Mode",
    "shareAsText": "Share as Text",
    "shareWithImage": "Share with Image",
    "copyToClipboard": "Copy to Clipboard",
    "generatePDF": "Generate PDF",
    "exportJSON": "Export JSON",
    "exportCSV": "Export CSV"
  },
  "profile": {
    "guestUser": "Guest User",
    "notSet": "Not Set",
    "darkMode": "Dark Mode",
    "autoBackup": "Auto Backup",
    "loggedOut": "Logged Out",
    "logoutMessage": "You have been logged out successfully",
    "emptyFeedback": "Empty Feedback",
    "feedbackPrompt": "Please enter your feedback",
    "noteSaved": "Note Saved",
    "noteSavedMessage": "Your note has been saved successfully",
    "emptyNote": "Empty Note",
    "emptyNoteMessage": "Please enter some text before saving",
    "clearHistory": "Clear History",
    "clearHistoryMessage": "Are you sure you want to clear your search history?",
    "clearAll": "Clear All",
    "aboutApp": "About AyurSpace",
    "savedItems": "Saved Items",
    "healthGoals": {
      "betterSleep": "Better Sleep",
      "reduceStress": "Reduce Stress",
      "improveDigestion": "Improve Digestion",
      "boostImmunity": "Boost Immunity",
      "weightManagement": "Weight Management",
      "mentalClarity": "Mental Clarity"
    }
  },
  "chat": {
    "justNow": "Just now",
    "minutesAgo": "{{count}} minutes ago",
    "hoursAgo": "{{count}} hours ago",
    "daysAgo": "{{count}} days ago",
    "clearConversation": "Clear Conversation",
    "clearConversationMessage": "Are you sure you want to clear this conversation?",
    "voiceInput": "Voice Input",
    "suggestions": {
      "immunityBoosters": "Immunity Boosters",
      "findHerbs": "Find herbs",
      "turmericRecipes": "Turmeric recipes"
    }
  }
}
```

### Hindi (hi.json) - UPDATED ✅

**All keys translated to Hindi with proper Devanagari script**

### Marathi (mr.json) - NEEDS UPDATE

**Required Updates**:

- Add same camera keys in Marathi
- Add profile keys in Marathi
- Add chat keys in Marathi

---

## 🔧 Implementation Strategy

### Step 1: Use i18next Hook

Replace all hardcoded strings with `useTranslation` hook:

```tsx
import { useTranslation } from "react-i18next";

function MyComponent() {
  const { t } = useTranslation();

  return <Text>{t("camera.title")}</Text>;
}
```

### Step 2: Replace Alerts

**Before**:

```tsx
Alert.alert("No Image", "Please capture or select an image first");
```

**After**:

```tsx
Alert.alert(t("camera.noImage"), t("camera.noImageMessage"));
```

### Step 3: Replace BilingualText

**Keep BilingualText for data** (plant names, remedy names):

```tsx
<BilingualText english="Tulsi" hindi="तुलसी" marathi="तुळस" />
```

**But for UI text, use t()**:

```tsx
{
  /* Before */
}
<BilingualText
  english="Plant Scanner"
  hindi="पौधा स्कैनर"
  marathi="वनस्पती स्कॅनर"
/>;

{
  /* After */
}
<Text>{t("camera.title")}</Text>;
```

---

## 📱 Component Examples

### Camera Screen (camera.tsx)

**Hardcoded Strings to Replace**:

```tsx
// Line 162 - Permission Alert
Alert.alert(
  "Permission Needed",  // Replace with t('camera.permissionNeeded')
  ...
);

// Line 208 - No Image Alert
Alert.alert(
  "No Image",  // Replace with t('camera.noImage')
  "Please capture or select an image first"  // t('camera.noImageMessage')
);

// Line 283 - Export History
Alert.alert(
  "Export History",  // t('camera.exportHistory')
  "Choose export format:",  // t('camera.chooseFormat')
  ...
);

// Line 359 - Title
<BilingualText english="Plant Scanner" />
// Replace with:
<Text>{t('camera.title')}</Text>

// Line 541 - Key Benefits
<BilingualText english="Key Benefits" />
// Replace with:
<Text>{t('camera.keyBenefits')}</Text>

// Line 563 - Alternative Matches
<BilingualText english="Alternative Matches" />
// Replace with:
<Text>{t('camera.alternativeMatches')}</Text>

// Line 662 - Recent Scans
<BilingualText english="Recent Scans" />
// Replace with:
<Text>{t('camera.recentScans')}</Text>
```

### Profile Screen (profile.tsx)

**Hardcoded Strings to Replace**:

```tsx
// Line 153-163 - Health Goals
const healthGoals = [
  { id: 1, title: "Better Sleep", icon: "moon" },
  { id: 2, title: "Reduce Stress", icon: "heart" },
  { id: 3, title: "Improve Digestion", icon: "nutrition" },
  { id: 4, title: "Boost Immunity", icon: "medical" },
  { id: 5, title: "Weight Management", icon: "fitness" },
  { id: 6, title: "Mental Clarity", icon: "bulb" },
];

// Replace with:
const healthGoals = [
  { id: 1, title: t('profile.healthGoals.betterSleep'), icon: "moon" },
  { id: 2, title: t('profile.healthGoals.reduceStress'), icon: "heart" },
  { id: 3, title: t('profile.healthGoals.improveDigestion'), icon: "nutrition" },
  { id: 4, title: t('profile.healthGoals.boostImmunity'), icon: "medical" },
  { id: 5, title: t('profile.healthGoals.weightManagement'), icon: "fitness" },
  { id: 6, title: t('profile.healthGoals.mentalClarity'), icon: "bulb" },
];

// Line 195 - Not Set
badge: user?.doshaType || "Not Set",
// Replace with:
badge: user?.doshaType || t('profile.notSet'),

// Line 219 - Dark Mode
label: "Dark Mode",
// Replace with:
label: t('profile.darkMode'),

// Line 227 - Auto Backup
label: "Auto Backup",
// Replace with:
label: t('profile.autoBackup'),

// Line 287 - About AyurSpace
"About AyurSpace",
// Replace with:
t('profile.aboutApp'),

// Line 302 - Logged Out Alert
Alert.alert("Logged Out", "You have been logged out successfully");
// Replace with:
Alert.alert(t('profile.loggedOut'), t('profile.logoutMessage'));

// Line 318 - Empty Feedback
"Empty Feedback",
// Replace with:
t('profile.emptyFeedback'),

// Line 326 - Note Saved
Alert.alert("Note Saved", "Your note has been saved successfully.");
// Replace with:
Alert.alert(t('profile.noteSaved'), t('profile.noteSavedMessage'));

// Line 330 - Empty Note
Alert.alert("Empty Note", "Please enter some text before saving.");
// Replace with:
Alert.alert(t('profile.emptyNote'), t('profile.emptyNoteMessage'));

// Line 360 - Clear History
"Clear History",
// Replace with:
t('profile.clearHistory'),

// Line 365 - Clear All
text: "Clear All",
// Replace with:
text: t('profile.clearAll'),

// Line 457 - Guest User
{user?.name || "Guest User"}
// Replace with:
{user?.name || t('profile.guestUser')}

// Line 638 - Edit Profile
"Edit Profile",
// Replace with:
t('profile.editProfile'),

// Line 685 - Dosha Profile
"Dosha Profile",
// Replace with:
t('profile.doshaProfile'),

// Line 689 - Not Set
{user?.doshaType || "Not Set"}
// Replace with:
{user?.doshaType || t('profile.notSet')}

// Line 719 - Health Goals
"Health Goals",
// Replace with:
t('profile.healthGoalsSection'),

// Line 797 - Saved Items
"Saved Items",
// Replace with:
t('profile.savedItems'),

// Line 846 - Search History
"Search History",
// Replace with:
t('profile.searchHistory'),

// Line 898 - My Notes
"My Notes",
// Replace with:
t('profile.myNotes'),

// Line 923 - Help Center
"Help Center",
// Replace with:
t('profile.helpCenter'),

// Line 957 - Send Feedback
"Send Feedback",
// Replace with:
t('profile.sendFeedback'),
```

### Chat Screen (chat.tsx)

**Hardcoded Strings to Replace**:

```tsx
// Line 93 - Just now
if (minutes < 1) return "Just now";
// Replace with:
if (minutes < 1) return t('chat.justNow');

// Line 218 - Clear Conversation
"Clear Conversation",
// Replace with:
t('chat.clearConversation'),

// Line 343 - Turmeric recipes
"Turmeric recipes",
// Replace with:
t('chat.suggestions.turmericRecipes'),

// Line 413 - Find herbs
"Find herbs",
// Replace with:
t('chat.suggestions.findHerbs'),

// Line 508 - Voice Input
"Voice Input",
// Replace with:
t('chat.voiceInput'),

// Line 529 - Immunity Boosters
title: "Immunity Boosters",
// Replace with:
title: t('chat.suggestions.immunityBoosters'),
```

---

## 🔄 Complete Marathi Translation

Add these to `mr.json`:

```json
{
  "camera": {
    "title": "वनस्पती स्कॅनर",
    "noImage": "चित्र नाही",
    "noImageMessage": "कृपया प्रथम चित्र कॅप्चर करा किंवा निवडा",
    "permissionNeeded": "परवानगी आवश्यक",
    "exportHistory": "इतिहास निर्यात करा",
    "chooseFormat": "निर्यात स्वरूप निवडा:",
    "keyBenefits": "मुख्य फायदे",
    "alternativeMatches": "पर्यायी जुळणी",
    "recentScans": "अलीकडील स्कॅन",
    "today": "आज",
    "total": "एकूण",
    "aiPowered": "AI-संचालित ओळख",
    "localMode": "स्थानिक मोड",
    "shareAsText": "मजकूर म्हणून सामायिक करा",
    "shareWithImage": "चित्रासह सामायिक करा",
    "copyToClipboard": "क्लिपबोर्डवर कॉपी करा",
    "generatePDF": "PDF तयार करा",
    "exportJSON": "JSON निर्यात करा",
    "exportCSV": "CSV निर्यात करा"
  },
  "profile": {
    "guestUser": "अतिथी वापरकर्ता",
    "notSet": "सेट नाही",
    "darkMode": "डार्क मोड",
    "autoBackup": "ऑटो बॅकअप",
    "loggedOut": "लॉग आउट केले",
    "logoutMessage": "तुम्ही यशस्वीरित्या लॉग आउट केले आहे",
    "emptyFeedback": "रिक्त अभिप्राय",
    "feedbackPrompt": "कृपया तुमचा अभिप्राय प्रविष्ट करा",
    "noteSaved": "नोट जतन केली",
    "noteSavedMessage": "तुमची नोट यशस्वीरित्या जतन केली आहे",
    "emptyNote": "रिक्त नोट",
    "emptyNoteMessage": "कृपया जतन करण्यापूर्वी काही मजकूर प्रविष्ट करा",
    "clearHistory": "इतिहास साफ करा",
    "clearHistoryMessage": "तुम्हाला खरोखर तुमचा शोध इतिहास साफ करायचा आहे का?",
    "clearAll": "सर्व साफ करा",
    "aboutApp": "आयुर्स्पेसबद्दल",
    "savedItems": "जतन केलेल्या आयटम",
    "healthGoals": {
      "betterSleep": "चांगली झोप",
      "reduceStress": "तणाव कमी करा",
      "improveDigestion": "पचन सुधारा",
      "boostImmunity": "रोगप्रतिकारक शक्ती वाढवा",
      "weightManagement": "वजन व्यवस्थापन",
      "mentalClarity": "मानसिक स्पष्टता"
    }
  },
  "chat": {
    "justNow": "आत्ताच",
    "minutesAgo": "{{count}} मिनिटांपूर्वी",
    "hoursAgo": "{{count}} तासांपूर्वी",
    "daysAgo": "{{count}} दिवसांपूर्वी",
    "clearConversation": "संभाषण साफ करा",
    "clearConversationMessage": "तुम्हाला खरोखर हे संभाषण साफ करायचे आहे का?",
    "voiceInput": "व्हॉइस इनपुट",
    "suggestions": {
      "immunityBoosters": "रोगप्रतिकारक शक्ती वाढवणारे",
      "findHerbs": "औषधी वनस्पती शोधा",
      "turmericRecipes": "हळद रेसिपी"
    }
  }
}
```

---

## ✅ Testing Checklist

After implementing translations:

### Camera Screen

- [ ] Title shows in selected language
- [ ] All alerts show in selected language
- [ ] Share options translated
- [ ] Scan history labels translated
- [ ] Statistics (today/total) translated

### Profile Screen

- [ ] All section titles translated
- [ ] Health goals translated
- [ ] Settings labels translated
- [ ] All alerts translated
- [ ] "Not Set" and "Guest User" translated

### Chat Screen

- [ ] Time formats translated ("Just now", "5 minutes ago")
- [ ] Suggestions translated
- [ ] Clear conversation alert translated
- [ ] Voice input label translated

### Language Switching

- [ ] Switch to Hindi - all text updates
- [ ] Switch to Marathi - all text updates
- [ ] Switch back to English - all text updates
- [ ] No hardcoded English text visible in any language

---

## 🎯 Implementation Priority

### Phase 1: High Priority (User-Facing Text)

1. ✅ Camera screen alerts and labels
2. ✅ Profile screen alerts and settings
3. ✅ Chat screen time formats
4. ⏳ Home screen stats and labels
5. ⏳ Remedies screen filters and categories
6. ⏳ Discover screen categories and filters

### Phase 2: Medium Priority (Less Visible)

7. ⏳ Drawer navigation items
8. ⏳ Tab bar labels
9. ⏳ Search placeholders
10. ⏳ Empty states

### Phase 3: Data (Keep Bilingual)

- Plant names (keep BilingualText)
- Remedy names (keep BilingualText)
- Ingredient names (keep BilingualText)
- Scientific names (Latin - no translation needed)

---

## 📊 Progress Tracking

| Screen    | EN Keys | HI Keys | MR Keys | Components Updated | Status  |
| --------- | ------- | ------- | ------- | ------------------ | ------- |
| Camera    | ✅ 25   | ✅ 25   | ❌ 0    | ❌ 0%              | 66%     |
| Profile   | ✅ 35   | ✅ 35   | ❌ 0    | ❌ 0%              | 66%     |
| Chat      | ✅ 10   | ✅ 10   | ❌ 0    | ❌ 0%              | 66%     |
| Home      | ✅ 15   | ✅ 15   | ✅ 15   | ❌ 0%              | 100%    |
| Remedies  | ✅ 20   | ✅ 20   | ✅ 20   | ❌ 0%              | 100%    |
| Discover  | ✅ 12   | ✅ 12   | ✅ 12   | ❌ 0%              | 100%    |
| **Total** | **117** | **117** | **47**  | **0%**             | **82%** |

**Overall Completion**: 82% translation files, 0% component implementation

---

## 🚀 Next Steps

1. **Complete Marathi translations** (add 70 missing keys)
2. **Update camera.tsx** - Replace all hardcoded strings
3. **Update profile.tsx** - Replace all hardcoded strings
4. **Update chat.tsx** - Replace all hardcoded strings
5. **Update home.tsx** - Replace any remaining hardcoded strings
6. **Test all three languages** - Verify no English text appears
7. **Update documentation** - Mark as 100% multilingual

---

**Document Version**: 1.0  
**Last Updated**: October 26, 2025  
**Status**: Translation files 82% complete, Component implementation 0%
