import { Plant, Remedy, DoshaType } from "@/src/types";

export const MOCK_PLANTS: Plant[] = [
  {
    id: "1",
    name: "Tulsi (Holy Basil)",
    hindi: "तुलसी",
    scientificName: "Ocimum sanctum",
    image: "https://via.placeholder.com/400x300/22c55e/ffffff?text=Tulsi",
    description:
      'Sacred plant in Ayurveda, known as the "Queen of Herbs". Powerful adaptogen with numerous health benefits.',
    doshas: ["vata", "kapha"],
    benefits: [
      "Boosts immunity",
      "Reduces stress",
      "Improves respiratory health",
      "Supports heart health",
    ],
    uses: [
      "Boosts immunity",
      "Reduces stress",
      "Improves respiratory health",
      "Supports heart health",
    ],
    rating: 4.8,
    category: "Medicinal Herb",
    difficulty: "Easy",
    season: ["All Year"],
    dosage: "2-3 fresh leaves daily or 1 cup tulsi tea",
    precautions: "Consult doctor if pregnant or on blood thinners",
    growingTips: "Grows well in warm climate with adequate sunlight",
    harvestTime: "Throughout the year",
    isBookmarked: false,
  },
  {
    id: "2",
    name: "Ashwagandha",
    hindi: "अश्वगंधा",
    scientificName: "Withania somnifera",
    image: "https://via.placeholder.com/400x300/16a34a/ffffff?text=Ashwagandha",
    description:
      'Ancient medicinal herb known as "Indian Ginseng". Powerful adaptogen for stress relief.',
    doshas: ["vata", "kapha"],
    benefits: [
      "Reduces anxiety and stress",
      "Improves brain function",
      "Enhances strength and vitality",
      "Supports thyroid function",
    ],
    uses: [
      "Reduces anxiety and stress",
      "Improves brain function",
      "Enhances strength and vitality",
      "Supports thyroid function",
    ],
    rating: 4.7,
    category: "Adaptogenic Herb",
    difficulty: "Moderate",
    season: ["Winter"],
    dosage: "300-500mg extract twice daily",
    precautions: "Avoid during pregnancy, may interact with thyroid medication",
    growingTips: "Requires dry climate and well-drained soil",
    harvestTime: "After 180 days",
    isBookmarked: true,
  },
  {
    id: "3",
    name: "Neem",
    hindi: "नीम",
    scientificName: "Azadirachta indica",
    image: "https://via.placeholder.com/400x300/15803d/ffffff?text=Neem",
    description:
      'Versatile medicinal tree known as "Village Pharmacy". Used for centuries in traditional medicine.',
    doshas: ["pitta", "kapha"],
    benefits: [
      "Purifies blood",
      "Treats skin conditions",
      "Supports dental health",
      "Boosts immunity",
    ],
    uses: [
      "Purifies blood",
      "Treats skin conditions",
      "Supports dental health",
      "Boosts immunity",
    ],
    rating: 4.6,
    category: "Medicinal Tree",
    difficulty: "Easy",
    season: ["All Year"],
    dosage: "1-2 neem capsules daily or neem tea",
    precautions: "Not for long-term use, avoid during pregnancy",
    growingTips: "Grows in tropical and subtropical regions",
    harvestTime: "Leaves throughout year, fruits in summer",
    isBookmarked: false,
  },
  {
    id: "4",
    name: "Turmeric",
    hindi: "हल्दी",
    scientificName: "Curcuma longa",
    image: "https://via.placeholder.com/400x300/eab308/ffffff?text=Turmeric",
    description:
      "Golden spice with powerful anti-inflammatory properties. Contains curcumin, a potent antioxidant.",
    doshas: ["kapha", "vata"],
    benefits: [
      "Reduces inflammation",
      "Supports joint health",
      "Improves digestion",
      "Enhances skin complexion",
    ],
    uses: [
      "Reduces inflammation",
      "Supports joint health",
      "Improves digestion",
      "Enhances skin complexion",
    ],
    rating: 4.9,
    category: "Culinary & Medicinal",
    difficulty: "Easy",
    season: ["Monsoon", "Winter"],
    dosage: "1-3g powder daily or 400-600mg curcumin extract",
    precautions: "May interact with blood thinners, avoid high doses",
    growingTips: "Requires warm, humid climate with rich soil",
    harvestTime: "7-10 months after planting",
    isBookmarked: true,
  },
  {
    id: "5",
    name: "Brahmi",
    hindi: "ब्राह्मी",
    scientificName: "Bacopa monnieri",
    image: "https://via.placeholder.com/400x300/4ade80/ffffff?text=Brahmi",
    description:
      "Memory-enhancing herb used in Ayurveda for centuries. Excellent brain tonic and nootropic.",
    doshas: ["vata", "pitta", "kapha"],
    benefits: [
      "Enhances memory and cognition",
      "Reduces anxiety",
      "Supports learning",
      "Neuroprotective effects",
    ],
    uses: [
      "Enhances memory and cognition",
      "Reduces anxiety",
      "Supports learning",
      "Neuroprotective effects",
    ],
    rating: 4.5,
    category: "Nootropic Herb",
    difficulty: "Easy",
    season: ["All Year"],
    dosage: "300mg extract twice daily",
    precautions: "May cause digestive upset in some people",
    growingTips: "Grows in wetlands and aquatic environments",
    harvestTime: "60-90 days after planting",
    isBookmarked: false,
  },
];

export const MOCK_REMEDIES: Remedy[] = [
  {
    id: "1",
    title: "Golden Milk (Turmeric Latte)",
    description:
      "Ancient Ayurvedic beverage known for its anti-inflammatory and immune-boosting properties.",
    ingredients: [
      { id: "1", name: "Turmeric powder", quantity: "1 tsp", optional: false },
      {
        id: "2",
        name: "Milk (dairy or plant-based)",
        quantity: "1 cup",
        optional: false,
      },
      { id: "3", name: "Honey", quantity: "1 tsp", optional: true },
      { id: "4", name: "Black pepper", quantity: "A pinch", optional: false },
      { id: "5", name: "Cinnamon", quantity: "1/4 tsp", optional: true },
    ],
    steps: [
      "Heat milk in a saucepan over medium heat",
      "Add turmeric powder and black pepper",
      "Stir continuously for 5 minutes",
      "Remove from heat and add honey",
      "Pour into a cup and sprinkle cinnamon on top",
      "Consume warm before bedtime",
    ],
    doshaTypes: ["vata", "kapha"],
    healthGoals: ["immunity", "inflammation", "sleep", "digestion"],
    duration: "10 minutes",
    difficulty: "easy",
    isFavorite: true,
  },
  {
    id: "2",
    title: "Triphala Churna",
    description:
      "Traditional herbal powder combining three fruits for digestive health and detoxification.",
    ingredients: [
      { id: "1", name: "Triphala powder", quantity: "1 tsp", optional: false },
      { id: "2", name: "Warm water", quantity: "1 cup", optional: false },
      { id: "3", name: "Honey", quantity: "1/2 tsp", optional: true },
    ],
    steps: [
      "Mix Triphala powder in warm water",
      "Stir well until powder is dissolved",
      "Add honey if desired for taste",
      "Consume on empty stomach in the morning",
      "Wait 30 minutes before eating",
    ],
    doshaTypes: ["vata", "pitta", "kapha"],
    healthGoals: ["digestion", "detox", "immunity"],
    duration: "5 minutes",
    difficulty: "easy",
    isFavorite: false,
  },
];

export const getDoshaColor = (dosha: DoshaType): string => {
  const colors: Record<DoshaType, string> = {
    vata: "#8b5cf6", // Purple
    pitta: "#ef4444", // Red
    kapha: "#3b82f6", // Blue
  };
  return colors[dosha];
};

export const getDoshaDescription = (dosha: DoshaType): string => {
  const descriptions: Record<DoshaType, string> = {
    vata: "Air and space elements. Creative, energetic, quick-thinking.",
    pitta: "Fire and water elements. Intense, intelligent, goal-oriented.",
    kapha: "Earth and water elements. Calm, steady, nurturing.",
  };
  return descriptions[dosha];
};

interface Ingredient {
  id: string;
  name: string;
  quantity: string;
  optional: boolean;
}
