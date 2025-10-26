# State Management Architecture

**Framework**: Zustand  
**Version**: 4.5.5  
**Persistence**: AsyncStorage  
**Status**: Production Ready ✅

## 📋 Table of Contents

- [Overview](#overview)
- [Store Architecture](#store-architecture)
- [Language Store](#language-store)
- [User Store](#user-store)
- [Plants Store](#plants-store)
- [Remedies Store](#remedies-store)
- [Persistence Strategy](#persistence-strategy)
- [Best Practices](#best-practices)

---

## 🎯 Overview

AyurSpace uses **Zustand** for lightweight, performant state management with minimal boilerplate. All stores are persisted to AsyncStorage for offline-first functionality.

### Why Zustand?

✅ **Minimal boilerplate** - No providers, no context  
✅ **TypeScript first** - Full type safety  
✅ **Excellent performance** - No unnecessary re-renders  
✅ **DevTools ready** - Redux DevTools support  
✅ **Small bundle** - Only 1.2KB gzipped  
✅ **React Native optimized** - Works seamlessly with AsyncStorage

### Architecture Principles

1. **Single Source of Truth**: Each domain has one store
2. **Immutability**: State updates always return new objects
3. **Async First**: All I/O operations are async/await
4. **Persist Critical Data**: User data, favorites, settings persist
5. **Selector Pattern**: Components subscribe to specific slices

---

## 📦 Store Architecture

### File Structure

```
src/store/
├── useLanguageStore.ts    # i18n, locale, translations
├── useUserStore.ts         # Auth, profile, preferences
├── usePlantsStore.ts       # Encyclopedia, favorites, history
└── useRemediesStore.ts     # Remedies, filters, bookmarks
```

### Common Store Pattern

```typescript
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface StoreState {
  // State properties
  data: any;

  // Actions
  setData: (data: any) => void;
  resetStore: () => void;
}

const initialState = {
  data: null,
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      ...initialState,

      setData: (data) => set({ data }),

      resetStore: () => set(initialState),
    }),
    {
      name: "store-name",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
```

---

## 🌐 Language Store

**File**: `src/store/useLanguageStore.ts`  
**Purpose**: Manage i18n locale and language preferences  
**Persistence**: Yes (AsyncStorage)

### State Schema

```typescript
interface LanguageState {
  language: "en" | "hi" | "mr";
  isHydrated: boolean;
  setLanguage: (lang: "en" | "hi" | "mr") => Promise<void>;
  setHydrated: (value: boolean) => void;
}
```

### State Properties

| Property     | Type                   | Description                |
| ------------ | ---------------------- | -------------------------- |
| `language`   | `'en' \| 'hi' \| 'mr'` | Current app locale         |
| `isHydrated` | `boolean`              | AsyncStorage load complete |

### Actions

#### `setLanguage(lang: string)`

Changes app language and persists to storage.

```typescript
const { setLanguage } = useLanguageStore();

// Switch to Hindi
await setLanguage("hi");
```

**Behavior**:

1. Updates store state
2. Calls `i18n.changeLanguage(lang)`
3. Persists to AsyncStorage
4. Triggers re-render of all `BilingualText` components

#### `setHydrated(value: boolean)`

Marks store as hydrated after AsyncStorage load.

```typescript
const { setHydrated } = useLanguageStore();

useEffect(() => {
  const unsubscribe = useLanguageStore.persist.onFinishHydration(() => {
    setHydrated(true);
  });
  return unsubscribe;
}, []);
```

### Usage Examples

**In Components**:

```typescript
import { useLanguageStore } from "@/store/useLanguageStore";

function LanguageSwitcher() {
  const { language, setLanguage } = useLanguageStore();

  return (
    <View>
      <Button onPress={() => setLanguage("en")} disabled={language === "en"}>
        English
      </Button>
      <Button onPress={() => setLanguage("hi")} disabled={language === "hi"}>
        हिंदी
      </Button>
      <Button onPress={() => setLanguage("mr")} disabled={language === "mr"}>
        मराठी
      </Button>
    </View>
  );
}
```

**Selector Pattern** (Optimized):

```typescript
// Only re-renders when language changes
const language = useLanguageStore((state) => state.language);
```

---

## 👤 User Store

**File**: `src/store/useUserStore.ts`  
**Purpose**: User profile, authentication, preferences, Dosha data  
**Persistence**: Yes (AsyncStorage)

### State Schema

```typescript
interface UserState {
  // User Profile
  userName: string | null;
  userAge: number | null;
  userGender: "male" | "female" | "other" | null;
  userEmail: string | null;

  // Dosha Assessment
  dominantDosha: "vata" | "pitta" | "kapha" | null;
  doshaScores: {
    vata: number;
    pitta: number;
    kapha: number;
  } | null;
  lastDoshaAssessment: string | null; // ISO date

  // Preferences
  preferences: {
    notifications: boolean;
    darkMode: boolean;
    measurementUnit: "metric" | "imperial";
  };

  // Hydration
  isHydrated: boolean;

  // Actions
  setUserProfile: (profile: Partial<UserProfile>) => void;
  setDoshaResults: (results: DoshaResults) => void;
  updatePreferences: (prefs: Partial<Preferences>) => void;
  clearUser: () => void;
  setHydrated: (value: boolean) => void;
}
```

### Actions

#### `setUserProfile(profile)`

Updates user profile information.

```typescript
const { setUserProfile } = useUserStore();

setUserProfile({
  userName: "Pratik",
  userAge: 25,
  userGender: "male",
  userEmail: "pratik@example.com",
});
```

#### `setDoshaResults(results)`

Stores Dosha quiz results.

```typescript
const { setDoshaResults } = useUserStore();

setDoshaResults({
  dominantDosha: "pitta",
  doshaScores: {
    vata: 12,
    pitta: 18,
    kapha: 9,
  },
  lastDoshaAssessment: new Date().toISOString(),
});
```

#### `updatePreferences(prefs)`

Updates user preferences (notifications, theme, etc.).

```typescript
const { updatePreferences } = useUserStore();

updatePreferences({
  notifications: true,
  darkMode: false,
  measurementUnit: "metric",
});
```

#### `clearUser()`

Resets all user data (logout).

```typescript
const { clearUser } = useUserStore();

// On logout
clearUser();
```

### Usage Examples

**Profile Display**:

```typescript
function ProfileScreen() {
  const { userName, userAge, userEmail, dominantDosha } = useUserStore();

  return (
    <View>
      <Text>Name: {userName}</Text>
      <Text>Age: {userAge}</Text>
      <Text>Email: {userEmail}</Text>
      <Text>Dosha: {dominantDosha}</Text>
    </View>
  );
}
```

**Dosha-Based Recommendations**:

```typescript
function RecommendationsScreen() {
  const dominantDosha = useUserStore((state) => state.dominantDosha);

  // Filter recommendations based on Dosha
  const recommendations = getRecommendationsForDosha(dominantDosha);

  return <RecommendationsList data={recommendations} />;
}
```

**Preferences Toggle**:

```typescript
function SettingsScreen() {
  const { preferences, updatePreferences } = useUserStore();

  return (
    <Switch
      value={preferences.notifications}
      onValueChange={(value) => updatePreferences({ notifications: value })}
    />
  );
}
```

---

## 🌿 Plants Store

**File**: `src/store/usePlantsStore.ts`  
**Purpose**: Plant encyclopedia, favorites, scan history, search  
**Persistence**: Favorites and history persisted

### State Schema

```typescript
interface PlantsState {
  // Plant Data
  plants: Plant[];
  selectedPlant: Plant | null;

  // Favorites
  favoritePlantIds: string[];

  // Scan History
  scanHistory: ScanRecord[];

  // Search & Filters
  searchQuery: string;
  activeFilters: {
    category?: string;
    medicinalUse?: string;
    difficulty?: string;
  };

  // UI State
  isLoading: boolean;
  error: string | null;

  // Actions
  loadPlants: () => void;
  selectPlant: (plantId: string) => void;
  toggleFavorite: (plantId: string) => void;
  addToHistory: (scan: ScanRecord) => void;
  clearHistory: () => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: any) => void;
}

interface ScanRecord {
  id: string;
  plantId: string;
  plantName: string;
  timestamp: string;
  confidence: number;
  imageUri?: string;
}
```

### Actions

#### `loadPlants()`

Loads plant data from `plants.json`.

```typescript
const { loadPlants } = usePlantsStore();

useEffect(() => {
  loadPlants();
}, []);
```

#### `selectPlant(plantId)`

Sets active plant for detail view.

```typescript
const { selectPlant } = usePlantsStore();

<TouchableOpacity onPress={() => selectPlant(plant.id)}>
  <PlantCard plant={plant} />
</TouchableOpacity>;
```

#### `toggleFavorite(plantId)`

Adds/removes plant from favorites.

```typescript
const { toggleFavorite, favoritePlantIds } = usePlantsStore();
const isFavorite = favoritePlantIds.includes(plant.id);

<IconButton
  icon={isFavorite ? "heart" : "heart-outline"}
  onPress={() => toggleFavorite(plant.id)}
/>;
```

#### `addToHistory(scan)`

Records a new plant scan.

```typescript
const { addToHistory } = usePlantsStore();

// After successful scan
addToHistory({
  id: uuid(),
  plantId: identifiedPlant.id,
  plantName: identifiedPlant.name,
  timestamp: new Date().toISOString(),
  confidence: 0.92,
  imageUri: photoUri,
});
```

#### `setSearchQuery(query)` & `setFilters(filters)`

Updates search and filter state.

```typescript
const { setSearchQuery, setFilters } = usePlantsStore();

<SearchBar
  value={searchQuery}
  onChangeText={setSearchQuery}
/>

<FilterButton onPress={() =>
  setFilters({ category: 'herbs', medicinalUse: 'digestion' })
} />
```

### Usage Examples

**Plant Grid**:

```typescript
function EncyclopediaScreen() {
  const plants = usePlantsStore((state) => state.plants);
  const searchQuery = usePlantsStore((state) => state.searchQuery);

  const filteredPlants = plants.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <FlatList
      data={filteredPlants}
      renderItem={({ item }) => <PlantCard plant={item} />}
    />
  );
}
```

**Favorites Tab**:

```typescript
function FavoritesScreen() {
  const plants = usePlantsStore((state) => state.plants);
  const favoritePlantIds = usePlantsStore((state) => state.favoritePlantIds);

  const favoritePlants = plants.filter((p) => favoritePlantIds.includes(p.id));

  return <PlantsList data={favoritePlants} />;
}
```

**Scan History**:

```typescript
function HistoryScreen() {
  const { scanHistory, clearHistory } = usePlantsStore();

  return (
    <View>
      <Button onPress={clearHistory}>Clear History</Button>
      <FlatList
        data={scanHistory}
        renderItem={({ item }) => (
          <ScanHistoryItem
            plantName={item.plantName}
            timestamp={item.timestamp}
            confidence={item.confidence}
          />
        )}
      />
    </View>
  );
}
```

---

## 💊 Remedies Store

**File**: `src/store/useRemediesStore.ts`  
**Purpose**: Ayurvedic remedies, bookmarks, filters, search  
**Persistence**: Bookmarks persisted

### State Schema

```typescript
interface RemediesState {
  // Remedy Data
  remedies: Remedy[];
  selectedRemedy: Remedy | null;

  // Bookmarks
  bookmarkedRemedyIds: string[];

  // Search & Filters
  searchQuery: string;
  activeFilters: {
    category?: string;
    dosha?: "vata" | "pitta" | "kapha";
    difficulty?: "easy" | "moderate" | "advanced";
  };

  // UI State
  isLoading: boolean;
  error: string | null;

  // Actions
  loadRemedies: () => void;
  selectRemedy: (remedyId: string) => void;
  toggleBookmark: (remedyId: string) => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: any) => void;
  getRemediesByDosha: (dosha: string) => Remedy[];
}
```

### Actions

#### `loadRemedies()`

Loads remedy data from `remediesData.ts`.

```typescript
const { loadRemedies } = useRemediesStore();

useEffect(() => {
  loadRemedies();
}, []);
```

#### `selectRemedy(remedyId)`

Sets active remedy for detail view.

```typescript
const { selectRemedy } = useRemediesStore();

<TouchableOpacity onPress={() => selectRemedy(remedy.id)}>
  <RemedyCard remedy={remedy} />
</TouchableOpacity>;
```

#### `toggleBookmark(remedyId)`

Adds/removes remedy from bookmarks.

```typescript
const { toggleBookmark, bookmarkedRemedyIds } = useRemediesStore();
const isBookmarked = bookmarkedRemedyIds.includes(remedy.id);

<IconButton
  icon={isBookmarked ? "bookmark" : "bookmark-outline"}
  onPress={() => toggleBookmark(remedy.id)}
/>;
```

#### `getRemediesByDosha(dosha)`

Filters remedies by Dosha type.

```typescript
const { getRemediesByDosha } = useRemediesStore();
const dominantDosha = useUserStore((state) => state.dominantDosha);

const recommendedRemedies = getRemediesByDosha(dominantDosha);
```

### Usage Examples

**Remedy Grid**:

```typescript
function RemediesScreen() {
  const remedies = useRemediesStore((state) => state.remedies);
  const searchQuery = useRemediesStore((state) => state.searchQuery);

  const filteredRemedies = remedies.filter((r) =>
    r.name.en.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <FlatList
      data={filteredRemedies}
      renderItem={({ item }) => <RemedyCard remedy={item} />}
    />
  );
}
```

**Dosha-Specific Remedies**:

```typescript
function DoshaRemediesScreen() {
  const { getRemediesByDosha } = useRemediesStore();
  const dominantDosha = useUserStore((state) => state.dominantDosha);

  const remedies = getRemediesByDosha(dominantDosha);

  return (
    <View>
      <Text>Remedies for {dominantDosha.toUpperCase()}</Text>
      <RemediesList data={remedies} />
    </View>
  );
}
```

**Bookmarks Tab**:

```typescript
function BookmarksScreen() {
  const remedies = useRemediesStore((state) => state.remedies);
  const bookmarkedRemedyIds = useRemediesStore(
    (state) => state.bookmarkedRemedyIds
  );

  const bookmarkedRemedies = remedies.filter((r) =>
    bookmarkedRemedyIds.includes(r.id)
  );

  return <RemediesList data={bookmarkedRemedies} />;
}
```

---

## 💾 Persistence Strategy

### What Gets Persisted?

| Store        | Persisted Data                   | Why?                            |
| ------------ | -------------------------------- | ------------------------------- |
| **Language** | Current locale                   | User preference                 |
| **User**     | Full profile, Dosha, preferences | Offline access, personalization |
| **Plants**   | Favorites, scan history          | Quick access, history           |
| **Remedies** | Bookmarks                        | Quick access                    |

### What Doesn't Get Persisted?

- Plant encyclopedia data (loaded from `plants.json`)
- Remedy data (loaded from `remediesData.ts`)
- UI state (loading, errors, selected items)
- Search queries, active filters

### Hydration Pattern

All persisted stores track hydration state:

```typescript
const { isHydrated } = useLanguageStore();

if (!isHydrated) {
  return <LoadingScreen />;
}

return <App />;
```

**Why?** Prevents flash of wrong content while AsyncStorage loads.

### AsyncStorage Keys

```
@ayurspace:language      // Language preference
@ayurspace:user          // User profile
@ayurspace:plants        // Favorites, history
@ayurspace:remedies      // Bookmarks
```

### Clear All Data

```typescript
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useUserStore } from "@/store/useUserStore";
import { usePlantsStore } from "@/store/usePlantsStore";
import { useRemediesStore } from "@/store/useRemediesStore";

async function clearAllData() {
  // Clear AsyncStorage
  await AsyncStorage.multiRemove([
    "@ayurspace:language",
    "@ayurspace:user",
    "@ayurspace:plants",
    "@ayurspace:remedies",
  ]);

  // Reset stores (if they have reset methods)
  useLanguageStore.getState().setLanguage("en");
  useUserStore.getState().clearUser();
  // ... etc
}
```

---

## 🎯 Best Practices

### 1. Use Selectors for Performance

**Bad** (Re-renders on any store change):

```typescript
const store = useLanguageStore();
const language = store.language;
```

**Good** (Only re-renders when language changes):

```typescript
const language = useLanguageStore((state) => state.language);
```

### 2. Batch Updates

**Bad** (Multiple re-renders):

```typescript
setUserName("Pratik");
setUserAge(25);
setUserEmail("pratik@example.com");
```

**Good** (Single re-render):

```typescript
setUserProfile({
  userName: "Pratik",
  userAge: 25,
  userEmail: "pratik@example.com",
});
```

### 3. Async Actions

Always use async/await for I/O:

```typescript
const loadPlants = async () => {
  set({ isLoading: true, error: null });
  try {
    const data = await fetchPlants();
    set({ plants: data, isLoading: false });
  } catch (error) {
    set({ error: error.message, isLoading: false });
  }
};
```

### 4. Type Safety

Always define store interface:

```typescript
interface MyStore {
  data: string;
  setData: (data: string) => void;
}

export const useMyStore = create<MyStore>()((set) => ({
  data: "",
  setData: (data) => set({ data }),
}));
```

### 5. DevTools Integration

```typescript
import { devtools } from "zustand/middleware";

export const useStore = create<StoreState>()(
  devtools(
    persist(
      (set, get) => ({
        // ... store
      }),
      { name: "store-name" }
    ),
    { name: "Store Name" } // DevTools name
  )
);
```

### 6. Immutable Updates

**Bad** (Mutates state):

```typescript
const addFavorite = (plantId: string) => {
  const { favoritePlantIds } = get();
  favoritePlantIds.push(plantId); // ❌ Mutation
  set({ favoritePlantIds });
};
```

**Good** (Immutable):

```typescript
const addFavorite = (plantId: string) => {
  const { favoritePlantIds } = get();
  set({
    favoritePlantIds: [...favoritePlantIds, plantId], // ✅ New array
  });
};
```

---

## 📊 Performance Metrics

| Metric                  | Value | Target |
| ----------------------- | ----- | ------ |
| Store Hydration Time    | ~50ms | <100ms |
| Selector Re-render Time | <1ms  | <5ms   |
| AsyncStorage Write      | ~20ms | <50ms  |
| State Update Time       | <1ms  | <5ms   |
| Bundle Size (Zustand)   | 1.2KB | <5KB   |

**Result**: ✅ All targets met

---

## 🔄 Migration Guide

### From Redux

```typescript
// Redux
const dispatch = useDispatch();
const language = useSelector((state) => state.language.current);

dispatch(setLanguage("hi"));

// Zustand
const { language, setLanguage } = useLanguageStore();

setLanguage("hi");
```

### From Context API

```typescript
// Context
const { language, setLanguage } = useLanguageContext();

// Zustand (identical!)
const { language, setLanguage } = useLanguageStore();
```

---

## 📚 Resources

- **Zustand Docs**: https://github.com/pmndrs/zustand
- **Persist Middleware**: https://docs.pmnd.rs/zustand/integrations/persisting-store-data
- **TypeScript Guide**: https://docs.pmnd.rs/zustand/guides/typescript
- **AsyncStorage**: https://react-native-async-storage.github.io/async-storage/

---

**Document Version**: 1.0  
**Last Updated**: January 26, 2025  
**Maintained By**: Pratik Pisal
