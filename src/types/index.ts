// Dosha Types
export type DoshaType = "vata" | "pitta" | "kapha";

export interface DoshaResult {
  vata: number;
  pitta: number;
  kapha: number;
  dominant: DoshaType;
}

// Plant Types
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
  isBookmarked?: boolean;
}

// User Profile
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  doshaResult?: DoshaResult;
  createdAt: Date;
  updatedAt: Date;
}

// Remedy Types
export interface Remedy {
  id: string;
  title: string;
  description: string;
  ingredients: Ingredient[];
  steps: string[];
  doshaTypes: DoshaType[];
  healthGoals: string[];
  duration: string;
  difficulty: "easy" | "medium" | "hard";
  isFavorite?: boolean;
}

export interface Ingredient {
  id: string;
  name: string;
  quantity: string;
  optional: boolean;
  substitutes?: string[];
}

// Chat Types
export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
}

export interface ChatConversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}
