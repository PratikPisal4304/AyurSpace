// Authentic Ayurvedic Wellness Data

export interface WellnessTip {
  id: string;
  title: string;
  category: string;
  description: string;
  benefits: string[];
  howTo: string[];
  bestTime: string;
  duration: string;
  difficulty: "Easy" | "Medium" | "Hard";
  doshas: string[];
  icon: string;
  sanskritName?: string;
}

export const WELLNESS_TIPS: WellnessTip[] = [
  {
    id: "oil-pulling",
    title: "Oil Pulling (Gandusha)",
    category: "Oral Care",
    sanskritName: "गंडूष",
    description:
      "Ancient Ayurvedic practice of swishing oil in the mouth to remove toxins and promote oral health. Draws out bacteria and impurities from the mouth and gums.",
    benefits: [
      "Whitens teeth naturally",
      "Strengthens gums and jaw",
      "Removes harmful bacteria",
      "Freshens breath",
      "Supports overall detoxification",
      "Improves oral hygiene",
    ],
    howTo: [
      "Use 1 tablespoon of sesame or coconut oil",
      "Swish gently in mouth for 10-20 minutes",
      "Do not gargle or swallow",
      "Spit into trash (not sink)",
      "Rinse mouth with warm water",
      "Brush teeth as normal",
    ],
    bestTime: "Morning, before eating or drinking",
    duration: "10-20 minutes",
    difficulty: "Easy",
    doshas: ["vata", "pitta", "kapha"],
    icon: "water-outline",
  },
  {
    id: "tongue-scraping",
    title: "Tongue Scraping (Jihwa Prakshalana)",
    category: "Oral Care",
    sanskritName: "जिह्वा प्रक्षालन",
    description:
      "Removes bacteria, food debris, and dead cells from the tongue surface. Essential daily practice for oral hygiene and improved taste sensitivity.",
    benefits: [
      "Removes bacteria and toxins (ama)",
      "Improves taste sensitivity",
      "Promotes fresh breath",
      "Improves digestion",
      "Enhances oral immunity",
      "Stimulates internal organs",
    ],
    howTo: [
      "Use copper or stainless steel tongue scraper",
      "Extend tongue and scrape from back to front",
      "Repeat 7-14 times",
      "Rinse scraper between strokes",
      "Rinse mouth with water",
      "Do before brushing teeth",
    ],
    bestTime: "Morning, upon waking",
    duration: "2-3 minutes",
    difficulty: "Easy",
    doshas: ["vata", "pitta", "kapha"],
    icon: "medical-outline",
  },
  {
    id: "abhyanga",
    title: "Self-Oil Massage (Abhyanga)",
    category: "Body Care",
    sanskritName: "अभ्यंग",
    description:
      "Daily self-massage with warm oil nourishes the body, calms the nervous system, and promotes deep relaxation. Considered one of the most important Ayurvedic practices.",
    benefits: [
      "Nourishes and rejuvenates skin",
      "Improves circulation",
      "Calms nervous system",
      "Promotes better sleep",
      "Increases flexibility",
      "Removes toxins through skin",
      "Grounds Vata dosha",
    ],
    howTo: [
      "Warm organic sesame oil (or dosha-specific oil)",
      "Apply oil starting from head",
      "Massage in circular motions on joints",
      "Use long strokes on limbs",
      "Spend extra time on head and feet",
      "Leave oil on for 10-20 minutes",
      "Shower with warm water",
    ],
    bestTime: "Morning before shower",
    duration: "15-20 minutes",
    difficulty: "Medium",
    doshas: ["vata"],
    icon: "hand-left-outline",
  },
  {
    id: "nasya",
    title: "Nasal Oil Application (Nasya)",
    category: "Respiratory",
    sanskritName: "नस्य",
    description:
      "Application of herbal oil drops in the nose to lubricate nasal passages, support sinus health, and calm the mind. Especially beneficial during dry seasons.",
    benefits: [
      "Lubricates nasal passages",
      "Prevents and relieves sinus congestion",
      "Improves voice quality",
      "Strengthens vision",
      "Prevents headaches",
      "Calms mind and emotions",
      "Protects against allergies",
    ],
    howTo: [
      "Tilt head back or lie down",
      "Place 2-3 drops of warm nasya oil in each nostril",
      "Sniff deeply to draw oil in",
      "Rest for few minutes",
      "Gently massage bridge of nose and sinuses",
      "Best done after oil pulling",
    ],
    bestTime: "Morning, after oil pulling",
    duration: "5 minutes",
    difficulty: "Easy",
    doshas: ["vata", "kapha"],
    icon: "nose-outline",
  },
  {
    id: "warm-water",
    title: "Warm Water Drinking (Ushapan)",
    category: "Digestion",
    sanskritName: "उषापान",
    description:
      "Drinking warm water first thing in the morning cleanses the digestive system, flushes toxins, and awakens the body's natural detoxification processes.",
    benefits: [
      "Flushes out toxins (ama)",
      "Stimulates digestive fire (agni)",
      "Improves bowel movements",
      "Hydrates body tissues",
      "Balances all three doshas",
      "Awakens metabolism",
    ],
    howTo: [
      "Boil water and let cool to warm temperature",
      "Drink 1-2 glasses slowly",
      "Sip mindfully, not gulp",
      "Wait 30 minutes before eating",
      "Can add lemon for extra cleansing",
      "Make it part of morning ritual",
    ],
    bestTime: "First thing upon waking",
    duration: "5 minutes",
    difficulty: "Easy",
    doshas: ["vata", "pitta", "kapha"],
    icon: "water-outline",
  },
  {
    id: "pranayama",
    title: "Breathing Exercises (Pranayama)",
    category: "Breath Work",
    sanskritName: "प्राणायाम",
    description:
      "Ancient yogic breathing techniques that control prana (life force energy). Regular practice improves respiratory health, mental clarity, and emotional balance.",
    benefits: [
      "Increases lung capacity",
      "Calms nervous system",
      "Reduces stress and anxiety",
      "Improves focus and concentration",
      "Balances emotions",
      "Enhances energy levels",
      "Supports heart health",
    ],
    howTo: [
      "Sit in comfortable position with straight spine",
      "Begin with alternate nostril breathing (Nadi Shodhana)",
      "Inhale through left nostril, exhale through right",
      "Continue alternating for 5-10 minutes",
      "Focus on smooth, even breaths",
      "End with few deep belly breaths",
    ],
    bestTime: "Morning or evening, empty stomach",
    duration: "10-15 minutes",
    difficulty: "Medium",
    doshas: ["vata", "pitta", "kapha"],
    icon: "fitness-outline",
  },
  {
    id: "meditation",
    title: "Meditation (Dhyana)",
    category: "Mental Wellness",
    sanskritName: "ध्यान",
    description:
      "Practice of focused attention and mindfulness to calm the mind, reduce stress, and develop inner awareness. Essential for mental and spiritual health.",
    benefits: [
      "Reduces stress and anxiety",
      "Improves concentration",
      "Enhances self-awareness",
      "Promotes emotional health",
      "Increases patience and tolerance",
      "Balances all doshas",
      "Develops inner peace",
    ],
    howTo: [
      "Find quiet, comfortable space",
      "Sit with straight spine",
      "Close eyes or soft gaze",
      "Focus on breath or mantra",
      "When mind wanders, gently return focus",
      "Start with 5-10 minutes",
      "Gradually increase duration",
    ],
    bestTime: "Morning or evening, same time daily",
    duration: "10-30 minutes",
    difficulty: "Medium",
    doshas: ["vata", "pitta", "kapha"],
    icon: "infinite-outline",
  },
  {
    id: "triphala",
    title: "Triphala Before Sleep",
    category: "Digestion",
    sanskritName: "त्रिफला",
    description:
      "Taking Triphala (three fruits) before bed supports gentle detoxification, regular elimination, and rejuvenation of digestive system.",
    benefits: [
      "Gentle colon cleansing",
      "Promotes regular bowel movements",
      "Supports healthy digestion",
      "Rich in antioxidants",
      "Improves nutrient absorption",
      "Balances all three doshas",
      "Rejuvenates body tissues",
    ],
    howTo: [
      "Mix 1/2 teaspoon Triphala powder in warm water",
      "Or take 2 capsules with water",
      "Take 30 minutes before bed",
      "Take on empty stomach",
      "Start with small dose, adjust as needed",
      "Take consistently for best results",
    ],
    bestTime: "30 minutes before bedtime",
    duration: "2 minutes",
    difficulty: "Easy",
    doshas: ["vata", "pitta", "kapha"],
    icon: "leaf-outline",
  },
  {
    id: "early-sleep",
    title: "Early Bedtime Routine (Ratricharya)",
    category: "Sleep Hygiene",
    sanskritName: "रात्रिचर्या",
    description:
      "Following natural circadian rhythms by sleeping early and waking early optimizes health and aligns with natural dosic cycles.",
    benefits: [
      "Improves sleep quality",
      "Allows proper rest and repair",
      "Balances hormones",
      "Enhances mental clarity",
      "Supports immune function",
      "Promotes healthy digestion",
      "Aligns with natural rhythms",
    ],
    howTo: [
      "Finish dinner by 7 PM",
      "Dim lights after sunset",
      "Avoid screens 1 hour before bed",
      "Practice relaxation or light reading",
      "Massage feet with oil",
      "Go to bed by 10 PM (Kapha time)",
      "Wake with sunrise (before 6 AM)",
    ],
    bestTime: "Bedtime: 9:30-10:00 PM",
    duration: "Full night (7-8 hours)",
    difficulty: "Medium",
    doshas: ["vata", "pitta", "kapha"],
    icon: "moon-outline",
  },
  {
    id: "yoga-practice",
    title: "Daily Yoga Practice (Yoga Sadhana)",
    category: "Physical Exercise",
    sanskritName: "योग साधना",
    description:
      "Regular yoga practice combining physical postures, breath work, and meditation supports overall health, flexibility, and mind-body connection.",
    benefits: [
      "Increases flexibility and strength",
      "Improves posture and balance",
      "Reduces chronic pain",
      "Enhances cardiovascular health",
      "Balances hormones",
      "Reduces stress significantly",
      "Improves body awareness",
    ],
    howTo: [
      "Practice 20-30 minutes daily",
      "Start with Sun Salutations (Surya Namaskar)",
      "Include standing, seated, and lying poses",
      "Focus on breath with movement",
      "End with Shavasana (corpse pose)",
      "Adjust intensity based on dosha",
      "Practice consistently, not intensely",
    ],
    bestTime: "Morning, empty stomach",
    duration: "20-60 minutes",
    difficulty: "Medium",
    doshas: ["vata", "pitta", "kapha"],
    icon: "body-outline",
  },
];

// Daily Routine Templates (Dinacharya)
export interface DailyRoutine {
  id: string;
  name: string;
  dosha: string;
  description: string;
  schedule: {
    time: string;
    activity: string;
    duration: string;
    details: string;
  }[];
}

export const DAILY_ROUTINES: DailyRoutine[] = [
  {
    id: "vata-routine",
    name: "Vata Pacifying Routine",
    dosha: "vata",
    description:
      "Grounding, warming, and regular routine to balance Vata dosha. Focus on stability, nourishment, and calm.",
    schedule: [
      {
        time: "6:00 AM",
        activity: "Wake Up",
        duration: "5 mins",
        details: "Wake gently, express gratitude, set intention for the day",
      },
      {
        time: "6:05 AM",
        activity: "Elimination",
        duration: "10 mins",
        details: "Natural bowel movement, drink warm water if needed",
      },
      {
        time: "6:15 AM",
        activity: "Oral Care",
        duration: "15 mins",
        details: "Tongue scraping, oil pulling, brush teeth",
      },
      {
        time: "6:30 AM",
        activity: "Abhyanga (Oil Massage)",
        duration: "20 mins",
        details: "Warm sesame oil massage, focus on joints and extremities",
      },
      {
        time: "6:50 AM",
        activity: "Warm Shower",
        duration: "10 mins",
        details: "Gentle warm shower, avoid hot water",
      },
      {
        time: "7:00 AM",
        activity: "Gentle Yoga & Pranayama",
        duration: "30 mins",
        details: "Grounding poses, slow movements, calming breathwork",
      },
      {
        time: "7:30 AM",
        activity: "Meditation",
        duration: "15 mins",
        details: "Grounding meditation, body scan, or mantra",
      },
      {
        time: "8:00 AM",
        activity: "Warm Breakfast",
        duration: "20 mins",
        details: "Cooked oatmeal, warm milk, nuts, dates - nourishing foods",
      },
      {
        time: "12:30 PM",
        activity: "Lunch (Largest Meal)",
        duration: "30 mins",
        details: "Warm, moist, grounding foods with healthy oils",
      },
      {
        time: "3:00 PM",
        activity: "Light Snack",
        duration: "10 mins",
        details: "Warm herbal tea with nuts or sweet fruit",
      },
      {
        time: "6:30 PM",
        activity: "Light Dinner",
        duration: "20 mins",
        details: "Warm soup or cooked vegetables with grains",
      },
      {
        time: "8:00 PM",
        activity: "Relaxation",
        duration: "60 mins",
        details: "Gentle activities, reading, light conversation",
      },
      {
        time: "9:30 PM",
        activity: "Bedtime Routine",
        duration: "30 mins",
        details: "Foot massage, warm milk with nutmeg, prepare for sleep",
      },
      {
        time: "10:00 PM",
        activity: "Sleep",
        duration: "8 hours",
        details: "Early to bed for deep, restorative rest",
      },
    ],
  },
  {
    id: "pitta-routine",
    name: "Pitta Pacifying Routine",
    dosha: "pitta",
    description:
      "Cooling, moderating routine to balance Pitta dosha. Focus on staying cool, avoiding excess, and cultivating patience.",
    schedule: [
      {
        time: "5:30 AM",
        activity: "Wake Up",
        duration: "5 mins",
        details: "Wake naturally, avoid alarm if possible",
      },
      {
        time: "5:35 AM",
        activity: "Elimination",
        duration: "10 mins",
        details: "Natural bowel movement",
      },
      {
        time: "5:45 AM",
        activity: "Oral Care",
        duration: "15 mins",
        details: "Tongue scraping, oil pulling with coconut oil, brush teeth",
      },
      {
        time: "6:00 AM",
        activity: "Cool Shower",
        duration: "10 mins",
        details: "Cool to lukewarm shower to refresh and cool body",
      },
      {
        time: "6:10 AM",
        activity: "Moderate Yoga",
        duration: "30 mins",
        details: "Moon salutations, cooling poses, avoid hot yoga",
      },
      {
        time: "6:40 AM",
        activity: "Pranayama & Meditation",
        duration: "20 mins",
        details: "Cooling breath (Shitali), mindfulness meditation",
      },
      {
        time: "7:30 AM",
        activity: "Breakfast",
        duration: "20 mins",
        details: "Cool, fresh foods - fruit, oatmeal, fresh juice",
      },
      {
        time: "12:00 PM",
        activity: "Lunch (Largest Meal)",
        duration: "30 mins",
        details: "Abundant vegetables, grains, cooling spices, avoid spicy",
      },
      {
        time: "3:00 PM",
        activity: "Cool Break",
        duration: "15 mins",
        details: "Coconut water, fresh fruit, or herbal tea",
      },
      {
        time: "6:00 PM",
        activity: "Light Dinner",
        duration: "20 mins",
        details: "Cooling salad, steamed vegetables, light proteins",
      },
      {
        time: "7:30 PM",
        activity: "Leisure Time",
        duration: "90 mins",
        details: "Relaxing activities, moonlight walk, creative pursuits",
      },
      {
        time: "9:30 PM",
        activity: "Bedtime Routine",
        duration: "30 mins",
        details: "Cool foot massage, chamomile tea, relaxing music",
      },
      {
        time: "10:00 PM",
        activity: "Sleep",
        duration: "7-8 hours",
        details: "Cool, dark room for quality rest",
      },
    ],
  },
  {
    id: "kapha-routine",
    name: "Kapha Stimulating Routine",
    dosha: "kapha",
    description:
      "Energizing, light routine to balance Kapha dosha. Focus on activity, stimulation, and avoiding excess sleep and food.",
    schedule: [
      {
        time: "5:00 AM",
        activity: "Wake Up (Before Sunrise)",
        duration: "5 mins",
        details:
          "Wake early to avoid Kapha lethargy, splash face with cold water",
      },
      {
        time: "5:05 AM",
        activity: "Elimination",
        duration: "10 mins",
        details: "Natural bowel movement, may need ginger tea to stimulate",
      },
      {
        time: "5:15 AM",
        activity: "Oral Care",
        duration: "15 mins",
        details: "Vigorous tongue scraping, oil pulling, brush teeth well",
      },
      {
        time: "5:30 AM",
        activity: "Vigorous Exercise",
        duration: "45 mins",
        details: "Running, aerobics, vigorous yoga, get heart rate up",
      },
      {
        time: "6:15 AM",
        activity: "Dry Brushing & Shower",
        duration: "15 mins",
        details: "Dry brush skin, followed by warm shower",
      },
      {
        time: "6:30 AM",
        activity: "Energizing Pranayama",
        duration: "15 mins",
        details: "Kapalabhati (skull shining breath), Bhastrika",
      },
      {
        time: "6:45 AM",
        activity: "Meditation",
        duration: "15 mins",
        details: "Energizing meditation, visualization",
      },
      {
        time: "7:30 AM",
        activity: "Light Breakfast",
        duration: "15 mins",
        details: "Warm spiced tea, light fruits, avoid heavy foods",
      },
      {
        time: "12:00 PM",
        activity: "Lunch (Largest Meal)",
        duration: "25 mins",
        details: "Warming spices, light proteins, vegetables, minimal oils",
      },
      {
        time: "3:00 PM",
        activity: "Afternoon Activity",
        duration: "15 mins",
        details: "Brief walk, avoid sitting, stay active",
      },
      {
        time: "5:30 PM",
        activity: "Very Light Dinner",
        duration: "15 mins",
        details: "Soup or steamed vegetables, minimal grains",
      },
      {
        time: "7:00 PM",
        activity: "Active Evening",
        duration: "120 mins",
        details: "Social activities, hobbies, avoid TV and napping",
      },
      {
        time: "9:30 PM",
        activity: "Bedtime Preparation",
        duration: "15 mins",
        details: "Light reading, avoid heavy foods or excessive rest",
      },
      {
        time: "10:00 PM",
        activity: "Sleep",
        duration: "6-7 hours",
        details: "Adequate but not excessive sleep",
      },
    ],
  },
];

// Seasonal Routines (Ritucharya)
export const SEASONAL_RECOMMENDATIONS = {
  spring: {
    season: "Spring (Vasanta)",
    dosha: "Kapha increases",
    recommendations: [
      "Increase vigorous exercise",
      "Eat light, warm, dry foods",
      "Use pungent, bitter tastes",
      "Practice energizing pranayama",
      "Avoid heavy, oily foods",
      "Wake early, avoid day sleep",
    ],
  },
  summer: {
    season: "Summer (Grishma)",
    dosha: "Pitta increases",
    recommendations: [
      "Stay cool and hydrated",
      "Eat cooling, fresh foods",
      "Practice moderate exercise",
      "Avoid hot, spicy foods",
      "Take cooling showers",
      "Practice cooling pranayama",
    ],
  },
  monsoon: {
    season: "Monsoon (Varsha)",
    dosha: "Vata begins to accumulate",
    recommendations: [
      "Eat warm, light foods",
      "Boost digestive fire",
      "Stay dry and warm",
      "Avoid day sleep",
      "Drink warm beverages",
      "Use digestive spices",
    ],
  },
  fall: {
    season: "Fall (Sharad)",
    dosha: "Pitta accumulates, Vata increases",
    recommendations: [
      "Follow Pitta-pacifying diet",
      "Transition to warming foods gradually",
      "Maintain regular routine",
      "Practice grounding exercises",
      "Stay warm in cool weather",
      "Use sweet, bitter tastes",
    ],
  },
  winter: {
    season: "Winter (Hemanta & Shishira)",
    dosha: "Vata increases",
    recommendations: [
      "Eat warm, nourishing foods",
      "Increase healthy oils",
      "Stay warm and protected",
      "Practice oil massage daily",
      "Moderate exercise indoors",
      "Favor sweet, sour, salty tastes",
    ],
  },
};
