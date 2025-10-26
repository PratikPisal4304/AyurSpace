// Authentic Ayurvedic Dosha Information

export interface DoshaCharacteristic {
  physical: string[];
  mental: string[];
  emotional: string[];
  dietary: string[];
}

export interface DoshaBalance {
  balancingFoods: string[];
  avoidFoods: string[];
  balancingHerbs: string[];
  lifestyle: string[];
  bestExercises: string[];
  idealRoutine: string[];
}

export interface Dosha {
  id: string;
  name: string;
  sanskrit: string;
  elements: string[];
  qualities: string[];
  description: string;
  characteristics: DoshaCharacteristic;
  balance: DoshaBalance;
  imbalanceSigns: string[];
  seasonalInfluence: {
    season: string;
    effect: string;
  }[];
  color: string;
  icon: string;
}

export const DOSHA_DATA: Dosha[] = [
  {
    id: "vata",
    name: "Vata",
    sanskrit: "वात",
    elements: ["Air", "Space (Ether)"],
    qualities: ["Dry", "Light", "Cold", "Rough", "Subtle", "Mobile", "Clear"],
    description:
      "Vata is the energy of movement, governing all biological movement including breathing, blood circulation, and nerve impulses. It is the most powerful of the three doshas and controls the other two.",
    characteristics: {
      physical: [
        "Thin, light frame with prominent joints",
        "Dry skin and hair",
        "Cold hands and feet",
        "Variable appetite and digestion",
        "Light, interrupted sleep",
        "Quick movements and speech",
      ],
      mental: [
        "Quick to learn, quick to forget",
        "Creative and imaginative",
        "Alert and restless mind",
        "Enthusiastic and vivacious",
        "Multiple interests",
        "Prone to overthinking",
      ],
      emotional: [
        "Enthusiastic and excitable",
        "Prone to anxiety and worry",
        "Fearful under stress",
        "Mood changes quickly",
        "Loves travel and new experiences",
        "Can be indecisive",
      ],
      dietary: [
        "Irregular eating habits",
        "Prefers warm, cooked foods",
        "Often forgets to eat",
        "Variable hunger and thirst",
        "Sensitive digestion",
        "Prone to gas and bloating",
      ],
    },
    balance: {
      balancingFoods: [
        "Warm, moist, grounding foods",
        "Sweet, sour, and salty tastes",
        "Cooked vegetables (asparagus, beets, carrots)",
        "Sweet fruits (bananas, avocados, mangoes)",
        "Whole grains (rice, wheat, oats)",
        "Warming spices (ginger, cinnamon, cardamom)",
        "Nuts and seeds (almonds, sesame)",
        "Dairy products (warm milk, ghee)",
      ],
      avoidFoods: [
        "Cold, raw, and frozen foods",
        "Dry and light foods",
        "Bitter, pungent, astringent tastes",
        "Beans (except mung and tofu)",
        "Raw vegetables",
        "Caffeine and stimulants",
        "Dried fruits",
      ],
      balancingHerbs: [
        "Ashwagandha - Calms nervous system",
        "Brahmi - Supports mental clarity",
        "Shatavari - Nourishes and grounds",
        "Licorice - Soothing and sweet",
        "Ginger - Warming digestive aid",
        "Triphala - Gentle detoxification",
      ],
      lifestyle: [
        "Maintain regular daily routine",
        "Get adequate rest (7-8 hours)",
        "Practice grounding exercises",
        "Stay warm in cold weather",
        "Self-massage with sesame oil (Abhyanga)",
        "Avoid excessive travel",
        "Practice meditation and yoga",
      ],
      bestExercises: [
        "Gentle yoga (Hatha, Yin)",
        "Walking in nature",
        "Swimming",
        "Tai Chi",
        "Dance (slow, rhythmic)",
        "Avoid excessive cardio",
      ],
      idealRoutine: [
        "Wake up: 6:00 AM",
        "Morning: Warm water with ginger",
        "Breakfast: 7:30-8:00 AM (warm, nourishing)",
        "Lunch: 12:00-1:00 PM (largest meal)",
        "Dinner: 6:00-7:00 PM (light, warm)",
        "Bedtime: 10:00 PM",
      ],
    },
    imbalanceSigns: [
      "Anxiety, fear, nervousness",
      "Insomnia or restless sleep",
      "Constipation and gas",
      "Dry skin and hair",
      "Weight loss",
      "Joint pain and stiffness",
      "Mental confusion",
      "Fatigue",
    ],
    seasonalInfluence: [
      {
        season: "Fall/Autumn (Vata Season)",
        effect:
          "Naturally increases Vata - dry, cold, windy weather aggravates",
      },
      {
        season: "Early Winter",
        effect: "Continued Vata influence - need extra warmth and grounding",
      },
    ],
    color: "#9C27B0",
    icon: "air",
  },
  {
    id: "pitta",
    name: "Pitta",
    sanskrit: "पित्त",
    elements: ["Fire", "Water"],
    qualities: ["Hot", "Sharp", "Light", "Oily", "Liquid", "Spreading", "Sour"],
    description:
      "Pitta is the energy of transformation and metabolism. It governs digestion, absorption, assimilation, nutrition, metabolism, and body temperature.",
    characteristics: {
      physical: [
        "Medium build and frame",
        "Warm body temperature",
        "Strong appetite and digestion",
        "Soft, oily skin (prone to rashes)",
        "Penetrating eyes",
        "Sharp features",
        "Premature graying or balding",
      ],
      mental: [
        "Sharp intellect and focus",
        "Good memory and concentration",
        "Organized and efficient",
        "Natural leaders",
        "Perfectionist tendencies",
        "Analytical and logical",
      ],
      emotional: [
        "Passionate and intense",
        "Ambitious and goal-oriented",
        "Prone to anger and irritability",
        "Impatient under stress",
        "Competitive nature",
        "Confident and courageous",
      ],
      dietary: [
        "Strong, regular hunger",
        "Cannot skip meals",
        "Enjoys spicy foods",
        "Good digestion",
        "Prefers cool drinks",
        "Moderate to strong thirst",
      ],
    },
    balance: {
      balancingFoods: [
        "Cool, refreshing foods",
        "Sweet, bitter, and astringent tastes",
        "Raw vegetables (cucumbers, leafy greens)",
        "Sweet fruits (melons, grapes, coconut)",
        "Whole grains (basmati rice, barley, oats)",
        "Cooling spices (coriander, fennel, mint)",
        "Legumes (mung beans, chickpeas)",
        "Dairy (milk, ghee, butter)",
      ],
      avoidFoods: [
        "Hot, spicy, and oily foods",
        "Sour and salty tastes",
        "Red meat and seafood",
        "Fermented foods",
        "Alcohol and caffeine",
        "Tomatoes, garlic, onions (in excess)",
        "Yogurt",
      ],
      balancingHerbs: [
        "Brahmi - Cools and calms the mind",
        "Shatavari - Cooling and nourishing",
        "Amalaki - Cooling and rejuvenating",
        "Neem - Purifies and cools blood",
        "Aloe Vera - Cooling and soothing",
        "Rose - Calming and heart-opening",
      ],
      lifestyle: [
        "Avoid excessive heat and sun",
        "Practice moderation in all activities",
        "Take time to relax and play",
        "Avoid overwork and competitiveness",
        "Practice cooling breathing exercises",
        "Spend time in nature and water",
        "Cultivate patience and compassion",
      ],
      bestExercises: [
        "Swimming and water sports",
        "Moderate yoga (avoid hot yoga)",
        "Walking in nature (evening)",
        "Team sports (non-competitive)",
        "Cycling",
        "Avoid excessive competition",
      ],
      idealRoutine: [
        "Wake up: 5:30-6:00 AM",
        "Morning: Cool water or coconut water",
        "Breakfast: 7:00-8:00 AM (cooling, moderate)",
        "Lunch: 12:00-1:00 PM (largest meal, avoid spicy)",
        "Dinner: 6:00-7:00 PM (light, cooling)",
        "Bedtime: 10:00-10:30 PM",
      ],
    },
    imbalanceSigns: [
      "Anger, irritability, criticism",
      "Acid reflux and heartburn",
      "Skin rashes and inflammation",
      "Excessive sweating",
      "Diarrhea or loose stools",
      "Red, inflamed eyes",
      "Premature graying",
      "Excessive hunger",
    ],
    seasonalInfluence: [
      {
        season: "Summer (Pitta Season)",
        effect:
          "Naturally increases Pitta - hot weather aggravates significantly",
      },
      {
        season: "Late Spring",
        effect: "Pitta begins to accumulate - start cooling practices",
      },
    ],
    color: "#FF5722",
    icon: "flame",
  },
  {
    id: "kapha",
    name: "Kapha",
    sanskrit: "कफ",
    elements: ["Earth", "Water"],
    qualities: [
      "Heavy",
      "Slow",
      "Cool",
      "Oily",
      "Smooth",
      "Dense",
      "Soft",
      "Stable",
    ],
    description:
      "Kapha is the energy of structure and lubrication. It provides the body with physical form, structure, and the smooth functioning of all its parts.",
    characteristics: {
      physical: [
        "Solid, heavy build",
        "Gains weight easily, loses slowly",
        "Soft, smooth, oily skin",
        "Thick hair",
        "Large, soft eyes",
        "Strong stamina and endurance",
        "Slow, steady movements",
      ],
      mental: [
        "Slow to learn, excellent retention",
        "Methodical and thorough",
        "Calm and steady mind",
        "Good long-term memory",
        "Resistant to change",
        "Deliberate in decisions",
      ],
      emotional: [
        "Calm, peaceful, loving",
        "Forgiving and compassionate",
        "Loyal and supportive",
        "Prone to attachment and possessiveness",
        "Resistant to stress",
        "Can become lethargic or depressed",
      ],
      dietary: [
        "Slow digestion",
        "Can skip meals easily",
        "Prefers sweet and comfort foods",
        "Moderate appetite",
        "Tendency to overeat",
        "Slow metabolism",
      ],
    },
    balance: {
      balancingFoods: [
        "Light, dry, warm foods",
        "Pungent, bitter, and astringent tastes",
        "Cooked vegetables (leafy greens, broccoli)",
        "Astringent fruits (apples, pears, berries)",
        "Light grains (quinoa, millet, barley)",
        "Warming spices (black pepper, ginger, turmeric)",
        "Legumes (all types)",
        "Minimal dairy and oils",
      ],
      avoidFoods: [
        "Heavy, oily, cold foods",
        "Sweet, sour, and salty tastes",
        "Dairy products (excess)",
        "Red meat and fried foods",
        "Wheat and refined carbs",
        "Sweet fruits (bananas, dates)",
        "Nuts in excess",
        "Ice cream and frozen foods",
      ],
      balancingHerbs: [
        "Trikatu - Stimulates digestion and metabolism",
        "Guggulu - Supports metabolism and weight",
        "Punarnava - Reduces water retention",
        "Tulsi - Energizing and clarifying",
        "Ginger - Warming and digestive",
        "Turmeric - Anti-inflammatory",
      ],
      lifestyle: [
        "Stay active and exercise regularly",
        "Vary daily routine",
        "Wake up early (before 6 AM)",
        "Avoid daytime napping",
        "Stay warm and dry",
        "Seek stimulation and new experiences",
        "Practice vigorous exercise",
      ],
      bestExercises: [
        "Vigorous yoga (Vinyasa, Ashtanga)",
        "Running and jogging",
        "Aerobic exercises",
        "Competitive sports",
        "Dancing (energetic)",
        "Weight training",
        "Hiking and climbing",
      ],
      idealRoutine: [
        "Wake up: 5:00-6:00 AM (before sunrise)",
        "Morning: Warm water with honey and lemon",
        "Breakfast: 7:00-8:00 AM (light, warm)",
        "Lunch: 12:00-1:00 PM (largest meal)",
        "Dinner: 5:30-6:30 PM (very light)",
        "Bedtime: 9:30-10:00 PM",
      ],
    },
    imbalanceSigns: [
      "Weight gain and fluid retention",
      "Congestion and mucus",
      "Lethargy and oversleeping",
      "Depression and heaviness",
      "Difficulty waking up",
      "Slow digestion and metabolism",
      "Diabetes and high cholesterol",
      "Attachment and greed",
    ],
    seasonalInfluence: [
      {
        season: "Late Winter/Spring (Kapha Season)",
        effect: "Naturally increases Kapha - cold, wet weather aggravates",
      },
      {
        season: "Early Spring",
        effect: "Accumulated Kapha from winter melts - cleansing needed",
      },
    ],
    color: "#4CAF50",
    icon: "earth",
  },
];

// Dosha Quiz Questions for Assessment
export const DOSHA_QUIZ_QUESTIONS = [
  {
    id: 1,
    category: "Physical Build",
    question: "How would you describe your body frame?",
    options: [
      { text: "Thin, light, hard to gain weight", dosha: "vata", points: 3 },
      { text: "Medium build, athletic", dosha: "pitta", points: 3 },
      { text: "Heavy, solid, gains weight easily", dosha: "kapha", points: 3 },
    ],
  },
  {
    id: 2,
    category: "Skin",
    question: "What best describes your skin?",
    options: [
      { text: "Dry, rough, cool", dosha: "vata", points: 3 },
      { text: "Warm, oily, prone to rashes", dosha: "pitta", points: 3 },
      { text: "Thick, moist, smooth", dosha: "kapha", points: 3 },
    ],
  },
  {
    id: 3,
    category: "Appetite",
    question: "How is your appetite?",
    options: [
      { text: "Irregular, sometimes forget to eat", dosha: "vata", points: 3 },
      {
        text: "Strong, get irritable if skip meals",
        dosha: "pitta",
        points: 3,
      },
      { text: "Steady, can skip meals easily", dosha: "kapha", points: 3 },
    ],
  },
  {
    id: 4,
    category: "Sleep",
    question: "How do you sleep?",
    options: [
      { text: "Light, interrupted, 5-6 hours", dosha: "vata", points: 3 },
      { text: "Sound, moderate, 7-8 hours", dosha: "pitta", points: 3 },
      { text: "Heavy, deep, 8+ hours", dosha: "kapha", points: 3 },
    ],
  },
  {
    id: 5,
    category: "Mental Activity",
    question: "How is your mental activity?",
    options: [
      {
        text: "Quick, restless, creative",
        dosha: "vata",
        points: 3,
      },
      {
        text: "Sharp, focused, organized",
        dosha: "pitta",
        points: 3,
      },
      {
        text: "Calm, slow, methodical",
        dosha: "kapha",
        points: 3,
      },
    ],
  },
  {
    id: 6,
    category: "Stress Response",
    question: "Under stress, you tend to feel:",
    options: [
      { text: "Anxious, worried, fearful", dosha: "vata", points: 3 },
      { text: "Angry, irritable, frustrated", dosha: "pitta", points: 3 },
      { text: "Withdrawn, depressed, lethargic", dosha: "kapha", points: 3 },
    ],
  },
  {
    id: 7,
    category: "Weather Preference",
    question: "Which weather do you prefer?",
    options: [
      { text: "Warm, humid weather", dosha: "vata", points: 3 },
      { text: "Cool, breezy weather", dosha: "pitta", points: 3 },
      { text: "Warm, dry weather", dosha: "kapha", points: 3 },
    ],
  },
  {
    id: 8,
    category: "Energy Levels",
    question: "Your energy throughout the day is:",
    options: [
      { text: "Comes in bursts, erratic", dosha: "vata", points: 3 },
      { text: "Moderate, consistent", dosha: "pitta", points: 3 },
      { text: "Steady, high endurance", dosha: "kapha", points: 3 },
    ],
  },
  {
    id: 9,
    category: "Speech",
    question: "Your speech pattern is:",
    options: [
      { text: "Fast, talkative, jumps topics", dosha: "vata", points: 3 },
      { text: "Sharp, articulate, persuasive", dosha: "pitta", points: 3 },
      { text: "Slow, melodious, thoughtful", dosha: "kapha", points: 3 },
    ],
  },
  {
    id: 10,
    category: "Memory",
    question: "Your memory is:",
    options: [
      { text: "Quick to learn, quick to forget", dosha: "vata", points: 3 },
      { text: "Sharp, clear recall", dosha: "pitta", points: 3 },
      { text: "Slow to learn, never forget", dosha: "kapha", points: 3 },
    ],
  },
];

export function calculateDoshaResults(answers: Record<number, string>): {
  primary: string;
  secondary: string;
  scores: { vata: number; pitta: number; kapha: number };
} {
  const scores = { vata: 0, pitta: 0, kapha: 0 };

  Object.entries(answers).forEach(([questionId, selectedText]) => {
    const question = DOSHA_QUIZ_QUESTIONS.find(
      (q) => q.id === parseInt(questionId)
    );
    const option = question?.options.find((opt) => opt.text === selectedText);
    if (option) {
      scores[option.dosha as keyof typeof scores] += option.points;
    }
  });

  const sortedDoshas = Object.entries(scores).sort(([, a], [, b]) => b - a) as [
    string,
    number
  ][];

  return {
    primary: sortedDoshas[0][0],
    secondary: sortedDoshas[1][0],
    scores,
  };
}
