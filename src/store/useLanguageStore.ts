import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import i18n from "../i18n";

export type Language = "en" | "hi" | "mr";

interface LanguageState {
  currentLanguage: Language;
  setLanguage: (lang: Language) => Promise<void>;
  isLoading: boolean;
}

const LANGUAGE_KEY = "@ayurspace_language";

export const useLanguageStore = create<LanguageState>((set) => ({
  currentLanguage: "en",
  isLoading: false,

  setLanguage: async (lang: Language) => {
    set({ isLoading: true });
    try {
      await i18n.changeLanguage(lang);
      await AsyncStorage.setItem(LANGUAGE_KEY, lang);
      set({ currentLanguage: lang, isLoading: false });
    } catch (error) {
      console.error("Error changing language:", error);
      set({ isLoading: false });
    }
  },
}));

// Initialize language from storage
AsyncStorage.getItem(LANGUAGE_KEY).then((lang) => {
  if (lang) {
    useLanguageStore.getState().setLanguage(lang as Language);
  }
});
