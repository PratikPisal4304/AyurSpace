import { Plant, Remedy, DoshaType } from "@/types";

export const MOCK_PLANTS: Plant[] = [
  {
    id: "1",
    name: "Tulsi (Holy Basil)",
    scientificName: "Ocimum sanctum",
    imageUrl: "https://via.placeholder.com/400x300/22c55e/ffffff?text=Tulsi",
    description:
      'Sacred plant in Ayurveda, known as the "Queen of Herbs". Powerful adaptogen with numerous health benefits.',
    doshaTypes: ["vata", "kapha"],
    medicinalProperties: [
      "Antibacterial",
      "Antiviral",
      "Adaptogenic",
      "Immunomodulator",
      "Anti-inflammatory",
    ],
    uses: [
      "Boosts immunity",
      "Reduces stress",
      "Improves respiratory health",
      "Supports heart health",
    ],
    lifespan: "Perennial",
    origin: "India",
    isBookmarked: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    name: "Ashwagandha",
    scientificName: "Withania somnifera",
    imageUrl:
      "https://via.placeholder.com/400x300/16a34a/ffffff?text=Ashwagandha",
    description:
      'Ancient medicinal herb known as "Indian Ginseng". Powerful adaptogen for stress relief.',
    doshaTypes: ["vata", "kapha"],
    medicinalProperties: [
      "Adaptogenic",
      "Anti-stress",
      "Neuroprotective",
      "Anti-inflammatory",
    ],
    uses: [
      "Reduces anxiety and stress",
      "Improves brain function",
      "Enhances strength and vitality",
      "Supports thyroid function",
    ],
    lifespan: "Perennial shrub",
    origin: "India, Middle East",
    isBookmarked: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    name: "Neem",
    scientificName: "Azadirachta indica",
    imageUrl: "https://via.placeholder.com/400x300/15803d/ffffff?text=Neem",
    description:
      'Versatile medicinal tree known as "Village Pharmacy". Used for centuries in traditional medicine.',
    doshaTypes: ["pitta", "kapha"],
    medicinalProperties: [
      "Antibacterial",
      "Antifungal",
      "Antiviral",
      "Blood purifier",
    ],
    uses: [
      "Treats skin conditions",
      "Purifies blood",
      "Supports dental health",
      "Boosts immunity",
    ],
    lifespan: "Long-lived tree",
    origin: "Indian subcontinent",
    isBookmarked: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "4",
    name: "Turmeric",
    scientificName: "Curcuma longa",
    imageUrl: "https://via.placeholder.com/400x300/eab308/ffffff?text=Turmeric",
    description:
      "Golden spice with powerful anti-inflammatory properties. Contains curcumin, a potent antioxidant.",
    doshaTypes: ["kapha", "vata"],
    medicinalProperties: [
      "Anti-inflammatory",
      "Antioxidant",
      "Antimicrobial",
      "Hepatoprotective",
    ],
    uses: [
      "Reduces inflammation",
      "Supports joint health",
      "Improves digestion",
      "Enhances skin complexion",
    ],
    lifespan: "Perennial rhizome",
    origin: "Southeast Asia",
    isBookmarked: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "5",
    name: "Brahmi",
    scientificName: "Bacopa monnieri",
    imageUrl: "https://via.placeholder.com/400x300/4ade80/ffffff?text=Brahmi",
    description:
      "Brain tonic herb that enhances memory and cognitive function. Revered in Ayurvedic texts.",
    doshaTypes: ["pitta", "kapha"],
    medicinalProperties: [
      "Neuroprotective",
      "Memory enhancer",
      "Antioxidant",
      "Anxiolytic",
    ],
    uses: [
      "Improves memory and learning",
      "Reduces anxiety",
      "Enhances cognitive function",
      "Supports mental clarity",
    ],
    lifespan: "Perennial creeper",
    origin: "India",
    isBookmarked: false,
    createdAt: new Date(),
    updatedAt: new Date(),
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
  const colors = {
    vata: "#8b5cf6", // Purple
    pitta: "#ef4444", // Red
    kapha: "#3b82f6", // Blue
  };
  return colors[dosha];
};

export const getDoshaDescription = (dosha: DoshaType): string => {
  const descriptions = {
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
