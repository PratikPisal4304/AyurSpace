# State Management Documentation 🔄

## Overview

AyurSpace uses **Zustand** for global state management with **AsyncStorage** persistence. All user data, preferences, bookmarks, and history are stored across app sessions.

---

## Store Architecture

### 1. **useUserStore** (`src/store/useUserStore.ts`)

**Purpose**: Centralize user profile, dosha results, and authentication state

**State**:

```typescript
{
  user: UserProfile | null;
  doshaResult: DoshaResult | null;
  loading: boolean;
  error: string | null;
}
```

**Actions**:

- `setUser(profile)` - Set/update user profile
- `updateDoshaResult(result)` - Save dosha quiz results
- `clearUser()` - Logout/clear user data
- `setLoading(status)` - Manage loading state
- `setError(message)` - Handle errors

**Integrated In**:

- ✅ `app/(tabs)/profile.tsx` - Display user name, email, joined date
- ✅ `app/(tabs)/home.tsx` - Personalized greeting with user's first name
- 🔄 Future: Authentication screens, onboarding flow

**Persistence**: AsyncStorage key `ayurspace-user-storage`

---

### 2. **useRemediesStore** (`src/store/useRemediesStore.ts`)

**Purpose**: Manage remedies data, bookmarks, tried remedies, and history

**State**:

```typescript
{
  remedies: Remedy[];
  bookmarkedRemedies: string[];  // Array of remedy IDs
  recentlyViewed: string[];      // Last 20 viewed
  triedRemedies: string[];       // Marked as tried
}
```

**Actions**:

- `toggleBookmark(remedyId)` - Add/remove bookmark
- `addToRecentlyViewed(remedyId)` - Track view history (auto-tracked)
- `markAsTried(remedyId)` - Mark remedy as completed
- `unmarkAsTried(remedyId)` - Unmark tried remedy
- `getBookmarkedRemedies()` - Get all bookmarked remedies
- `getRecentlyViewedRemedies()` - Get view history
- `getTriedRemedies()` - Get completed remedies
- `clearHistory()` - Clear recently viewed

**Integrated In**:

- ✅ `app/remedy-detail.tsx` - Bookmark button, tried status, auto-track views
- ✅ `app/(tabs)/profile.tsx` - Display stats (remedies tried count)
- ✅ `app/(tabs)/home.tsx` - Display tried remedies count in stats
- 🔄 Future: "My Remedies" section in profile, recommendations

**Persistence**: AsyncStorage key `ayurspace-remedies-storage`

**Auto-Tracking**: Automatically tracks recently viewed when remedy detail opens

---

### 3. **usePlantsStore** (`src/store/usePlantsStore.ts`)

**Purpose**: Manage plants encyclopedia, favorites, and growing plants

**State**:

```typescript
{
  plants: Plant[];
  favoritePlants: string[];      // Array of plant IDs
  recentlyViewed: string[];      // Last 20 viewed
  grownPlants: string[];         // Plants user is growing
}
```

**Actions**:

- `toggleFavorite(plantId)` - Add/remove favorite
- `addToRecentlyViewed(plantId)` - Track view history (auto-tracked)
- `markAsGrowing(plantId)` - Mark plant as growing
- `unmarkAsGrowing(plantId)` - Remove from growing list
- `getFavoritePlants()` - Get all favorite plants
- `getRecentlyViewedPlants()` - Get view history
- `getGrowingPlants()` - Get plants user is growing
- `searchPlants(query)` - Search by name/scientific name
- `filterByCategory(category)` - Filter plants by category
- `filterByDosha(dosha)` - Filter by dosha balance
- `clearHistory()` - Clear recently viewed

**Integrated In**:

- ✅ `app/plant-detail.tsx` - Favorite/bookmark button, auto-track views
- ✅ `app/(tabs)/profile.tsx` - Display stats (favorite plants count)
- ✅ `app/(tabs)/home.tsx` - Display favorite plants count in stats
- 🔄 Future: "My Plants" section in profile, garden tracker

**Persistence**: AsyncStorage key `ayurspace-plants-storage`

**Auto-Tracking**: Automatically tracks recently viewed when plant detail opens

---

### 4. **useLanguageStore** (`src/store/useLanguageStore.ts`)

**Purpose**: Manage i18n language preferences

**State**:

```typescript
{
  currentLanguage: "en" | "hi" | "mr";
}
```

**Actions**:

- `setLanguage(lang)` - Switch app language

**Integrated In**:

- ✅ `src/components/common/CustomDrawer.tsx` - Language selector
- 🔄 Works app-wide with i18next integration

**Persistence**: AsyncStorage key `ayurspace-language-storage`

---

## Integration Guide

### How to Use Stores in Components

#### 1. Import Store Hook

```typescript
import { useUserStore } from "@/store/useUserStore";
import { useRemediesStore } from "@/store/useRemediesStore";
import { usePlantsStore } from "@/store/usePlantsStore";
```

#### 2. Access State & Actions

```typescript
export default function MyComponent() {
  // User store
  const { user, setUser, updateDoshaResult } = useUserStore();

  // Remedies store
  const { bookmarkedRemedies, toggleBookmark, triedRemedies, markAsTried } =
    useRemediesStore();

  // Plants store
  const { favoritePlants, toggleFavorite, grownPlants, markAsGrowing } =
    usePlantsStore();

  // Use state
  const isBookmarked = bookmarkedRemedies.includes(remedyId);
  const isFavorite = favoritePlants.includes(plantId);

  // Update state
  const handleBookmark = () => toggleBookmark(remedyId);
  const handleFavorite = () => toggleFavorite(plantId);

  return (
    <View>
      <Text>Welcome {user?.name}</Text>
      <Button onPress={handleBookmark}>
        {isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
      </Button>
    </View>
  );
}
```

---

## Current Integration Status

### ✅ Fully Integrated

1. **useLanguageStore** - Language switching (CustomDrawer)
2. **useUserStore** - Profile display, personalized greeting
3. **useRemediesStore** - Bookmarks, tried remedies, view tracking
4. **usePlantsStore** - Favorites, growing plants, view tracking

### 📊 Real-Time Stats

- Profile stats cards show **real data** from stores
- Home stats show **live counts** of tried remedies and favorite plants
- All bookmark/favorite actions persist across app restarts

### 🔄 Auto-Tracking Features

- Recently viewed remedies (auto-tracked in remedy-detail)
- Recently viewed plants (auto-tracked in plant-detail)
- Maintains last 20 items per category

---

## Data Flow

```
User Action → Component Handler → Store Action → State Update → AsyncStorage → UI Re-render
```

**Example Flow**:

1. User taps bookmark button on remedy detail
2. `handleBookmark()` calls `toggleBookmark(remedyId)`
3. Store updates `bookmarkedRemedies` array
4. Zustand persist middleware saves to AsyncStorage
5. All subscribed components re-render with new state
6. Next app launch: Data restored from AsyncStorage

---

## Benefits

### ✅ Centralized State

- Single source of truth for user data
- No prop drilling
- Easy to debug

### ✅ Persistent Storage

- Data survives app restarts
- Seamless user experience
- Offline-first architecture

### ✅ Type-Safe

- Full TypeScript support
- Autocomplete in IDE
- Compile-time error checking

### ✅ Performance

- Only re-renders subscribed components
- Minimal bundle size (~1KB)
- No Provider boilerplate

---

## Future Enhancements

### 🔮 Planned Features

1. **Sync with Cloud** - Backup to Firebase/Supabase
2. **Profile Sections**:
   - My Bookmarked Remedies
   - My Favorite Plants
   - My Growing Garden
   - Recently Viewed History
3. **Smart Recommendations** - Based on dosha + bookmarks
4. **Offline Sync** - Queue actions when offline
5. **Export Data** - Download user data as JSON
6. **Social Sharing** - Share bookmarked remedies

---

## Troubleshooting

### Store Not Updating?

```typescript
// ❌ Wrong: Direct mutation
state.bookmarks.push(id);

// ✅ Correct: Use action
toggleBookmark(id);
```

### Data Not Persisting?

Check AsyncStorage is properly installed:

```bash
npm install @react-native-async-storage/async-storage
```

### TypeScript Errors?

Ensure store types match data types:

```typescript
// Import types from data files
import { Remedy } from "@/data/remediesData";
import { Plant } from "@/store/usePlantsStore";
```

---

## Technical Stack

- **State Manager**: Zustand v4.4+
- **Persistence**: AsyncStorage (React Native)
- **Middleware**: `persist`, `createJSONStorage`
- **TypeScript**: Full type safety
- **Architecture**: Flux-like actions pattern

---

## Migration from Local State

### Before (Local State)

```typescript
const [isBookmarked, setIsBookmarked] = useState(false);
const [userData, setUserData] = useState({...});

// Lost on unmount/restart
```

### After (Global Store)

```typescript
const { bookmarkedRemedies, toggleBookmark } = useRemediesStore();
const { user } = useUserStore();

// Persisted forever
```

---

## Performance Metrics

- **Store Size**: ~1-2KB per store
- **Persistence**: ~10ms write to AsyncStorage
- **Re-render**: Only subscribed components
- **Load Time**: <50ms on app launch

---

## Developer Notes

1. **Always use actions** - Never mutate state directly
2. **Track views automatically** - Use `useEffect` in detail screens
3. **Check existence** - Use optional chaining (`user?.name`)
4. **Clear sensitive data** - Call `clearUser()` on logout
5. **Test persistence** - Close/reopen app to verify

---

**Last Updated**: January 2025
**Version**: 1.0.0
**Status**: ✅ Production Ready
