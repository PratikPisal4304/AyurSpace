import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import plantsData from "../data/plants.json";

export interface Plant {
  id: string;
  name: string;
  hindi: string;
  scientificName: string;
  image: string;
  doshas: string[];
  benefits: string[];
  rating: number;
  category: string;
  difficulty: string;
  season: string[];
  description: string;
  uses: string[];
  dosage: string;
  precautions: string;
  growingTips: string;
  harvestTime: string;
}

interface PlantsState {
  // Data
  plants: Plant[];
  favoritePlants: string[]; // Array of plant IDs
  recentlyViewed: string[]; // Array of plant IDs
  grownPlants: string[]; // Array of plant IDs user is growing

  // Actions
  setPlants: (plants: Plant[]) => void;
  toggleFavorite: (plantId: string) => void;
  addToRecentlyViewed: (plantId: string) => void;
  markAsGrowing: (plantId: string) => void;
  unmarkAsGrowing: (plantId: string) => void;
  getPlantById: (id: string) => Plant | undefined;
  getFavoritePlants: () => Plant[];
  getRecentlyViewedPlants: () => Plant[];
  getGrowingPlants: () => Plant[];
  searchPlants: (query: string) => Plant[];
  filterByCategory: (category: string) => Plant[];
  filterByDosha: (dosha: string) => Plant[];
  clearHistory: () => void;
}

export const usePlantsStore = create<PlantsState>()(
  persist(
    (set, get) => ({
      plants: plantsData as Plant[],
      favoritePlants: [],
      recentlyViewed: [],
      grownPlants: [],

      setPlants: (plants) => set({ plants }),

      toggleFavorite: (plantId) =>
        set((state) => ({
          favoritePlants: state.favoritePlants.includes(plantId)
            ? state.favoritePlants.filter((id) => id !== plantId)
            : [...state.favoritePlants, plantId],
        })),

      addToRecentlyViewed: (plantId) =>
        set((state) => {
          const filtered = state.recentlyViewed.filter((id) => id !== plantId);
          return {
            recentlyViewed: [plantId, ...filtered].slice(0, 20), // Keep last 20
          };
        }),

      markAsGrowing: (plantId) =>
        set((state) => ({
          grownPlants: state.grownPlants.includes(plantId)
            ? state.grownPlants
            : [...state.grownPlants, plantId],
        })),

      unmarkAsGrowing: (plantId) =>
        set((state) => ({
          grownPlants: state.grownPlants.filter((id) => id !== plantId),
        })),

      getPlantById: (id) => {
        const state = get();
        return state.plants.find((plant) => plant.id === id);
      },

      getFavoritePlants: () => {
        const state = get();
        return state.plants.filter((plant) =>
          state.favoritePlants.includes(plant.id)
        );
      },

      getRecentlyViewedPlants: () => {
        const state = get();
        return state.recentlyViewed
          .map((id) => state.plants.find((plant) => plant.id === id))
          .filter((plant): plant is Plant => plant !== undefined);
      },

      getGrowingPlants: () => {
        const state = get();
        return state.plants.filter((plant) =>
          state.grownPlants.includes(plant.id)
        );
      },

      searchPlants: (query) => {
        const state = get();
        const lowerQuery = query.toLowerCase();
        return state.plants.filter(
          (plant) =>
            plant.name.toLowerCase().includes(lowerQuery) ||
            plant.hindi.toLowerCase().includes(lowerQuery) ||
            plant.scientificName.toLowerCase().includes(lowerQuery) ||
            plant.category.toLowerCase().includes(lowerQuery)
        );
      },

      filterByCategory: (category) => {
        const state = get();
        return state.plants.filter((plant) => plant.category === category);
      },

      filterByDosha: (dosha) => {
        const state = get();
        return state.plants.filter((plant) => plant.doshas.includes(dosha));
      },

      clearHistory: () =>
        set({
          recentlyViewed: [],
        }),
    }),
    {
      name: "ayurspace-plants-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
