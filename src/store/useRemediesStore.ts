import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { REMEDIES_DATA, Remedy } from "../data/remediesData";

interface RemediesState {
  // Data
  remedies: Remedy[];
  bookmarkedRemedies: string[]; // Array of remedy IDs
  recentlyViewed: string[]; // Array of remedy IDs
  triedRemedies: string[]; // Array of remedy IDs with completion status

  // Actions
  setRemedies: (remedies: Remedy[]) => void;
  toggleBookmark: (remedyId: string) => void;
  addToRecentlyViewed: (remedyId: string) => void;
  markAsTried: (remedyId: string) => void;
  unmarkAsTried: (remedyId: string) => void;
  getRemedyById: (id: string) => Remedy | undefined;
  getBookmarkedRemedies: () => Remedy[];
  getRecentlyViewedRemedies: () => Remedy[];
  getTriedRemedies: () => Remedy[];
  clearHistory: () => void;
}

export const useRemediesStore = create<RemediesState>()(
  persist(
    (set, get) => ({
      remedies: REMEDIES_DATA,
      bookmarkedRemedies: [],
      recentlyViewed: [],
      triedRemedies: [],

      setRemedies: (remedies) => set({ remedies }),

      toggleBookmark: (remedyId) =>
        set((state) => ({
          bookmarkedRemedies: state.bookmarkedRemedies.includes(remedyId)
            ? state.bookmarkedRemedies.filter((id) => id !== remedyId)
            : [...state.bookmarkedRemedies, remedyId],
        })),

      addToRecentlyViewed: (remedyId) =>
        set((state) => {
          const filtered = state.recentlyViewed.filter((id) => id !== remedyId);
          return {
            recentlyViewed: [remedyId, ...filtered].slice(0, 20), // Keep last 20
          };
        }),

      markAsTried: (remedyId) =>
        set((state) => ({
          triedRemedies: state.triedRemedies.includes(remedyId)
            ? state.triedRemedies
            : [...state.triedRemedies, remedyId],
        })),

      unmarkAsTried: (remedyId) =>
        set((state) => ({
          triedRemedies: state.triedRemedies.filter((id) => id !== remedyId),
        })),

      getRemedyById: (id) => {
        const state = get();
        return state.remedies.find((remedy) => remedy.id === id);
      },

      getBookmarkedRemedies: () => {
        const state = get();
        return state.remedies.filter((remedy) =>
          state.bookmarkedRemedies.includes(remedy.id)
        );
      },

      getRecentlyViewedRemedies: () => {
        const state = get();
        return state.recentlyViewed
          .map((id) => state.remedies.find((remedy) => remedy.id === id))
          .filter((remedy): remedy is Remedy => remedy !== undefined);
      },

      getTriedRemedies: () => {
        const state = get();
        return state.remedies.filter((remedy) =>
          state.triedRemedies.includes(remedy.id)
        );
      },

      clearHistory: () =>
        set({
          recentlyViewed: [],
        }),
    }),
    {
      name: "ayurspace-remedies-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
