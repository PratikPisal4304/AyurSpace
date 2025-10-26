/**
 * Plant Care Tips Service
 * Provides detailed care instructions based on plant type and Ayurvedic properties
 */

export interface CareTip {
  category: string;
  icon: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
}

export interface PlantCareGuide {
  watering: CareTip[];
  sunlight: CareTip[];
  soil: CareTip[];
  temperature: CareTip[];
  ayurvedic: CareTip[];
  seasonal: CareTip[];
}

/**
 * Get comprehensive care guide for a plant
 */
export function getPlantCareGuide(
  plantName: string,
  dosha?: string
): PlantCareGuide {
  return {
    watering: getWateringTips(plantName),
    sunlight: getSunlightTips(plantName),
    soil: getSoilTips(plantName),
    temperature: getTemperatureTips(plantName),
    ayurvedic: getAyurvedicTips(dosha || ""),
    seasonal: getSeasonalTips(),
  };
}

/**
 * Get watering tips
 */
function getWateringTips(plantName: string): CareTip[] {
  const tips: CareTip[] = [
    {
      category: "watering",
      icon: "💧",
      title: "Watering Frequency",
      description: "Water when the top 1-2 inches of soil feel dry to touch",
      priority: "high",
    },
    {
      category: "watering",
      icon: "⏰",
      title: "Best Time",
      description: "Early morning watering is ideal for most plants",
      priority: "medium",
    },
    {
      category: "watering",
      icon: "🚰",
      title: "Water Quality",
      description:
        "Use room temperature water, avoid chlorinated water if possible",
      priority: "medium",
    },
    {
      category: "watering",
      icon: "🌊",
      title: "Drainage",
      description: "Ensure proper drainage to prevent root rot",
      priority: "high",
    },
  ];

  // Add specific tips based on plant type
  if (
    plantName.toLowerCase().includes("tulsi") ||
    plantName.toLowerCase().includes("basil")
  ) {
    tips.push({
      category: "watering",
      icon: "☀️",
      title: "Tulsi Special",
      description: "Tulsi prefers consistently moist soil but not waterlogged",
      priority: "high",
    });
  }

  return tips;
}

/**
 * Get sunlight tips
 */
function getSunlightTips(plantName: string): CareTip[] {
  return [
    {
      category: "sunlight",
      icon: "☀️",
      title: "Light Requirements",
      description: "Most herbs need 4-6 hours of sunlight daily",
      priority: "high",
    },
    {
      category: "sunlight",
      icon: "🌤️",
      title: "Indirect Light",
      description:
        "Bright indirect light is preferable to harsh direct sunlight",
      priority: "medium",
    },
    {
      category: "sunlight",
      icon: "🪟",
      title: "Indoor Placement",
      description: "Place near south or east-facing windows for best results",
      priority: "medium",
    },
    {
      category: "sunlight",
      icon: "🌙",
      title: "Night Care",
      description:
        "Some plants benefit from darkness at night for proper growth",
      priority: "low",
    },
  ];
}

/**
 * Get soil tips
 */
function getSoilTips(plantName: string): CareTip[] {
  return [
    {
      category: "soil",
      icon: "🌱",
      title: "Soil Type",
      description: "Use well-draining potting mix rich in organic matter",
      priority: "high",
    },
    {
      category: "soil",
      icon: "📊",
      title: "pH Level",
      description: "Most plants prefer slightly acidic to neutral pH (6.0-7.0)",
      priority: "medium",
    },
    {
      category: "soil",
      icon: "🪴",
      title: "Repotting",
      description:
        "Repot when roots outgrow container, typically every 1-2 years",
      priority: "low",
    },
    {
      category: "soil",
      icon: "🍂",
      title: "Nutrients",
      description: "Add compost or organic fertilizer during growing season",
      priority: "medium",
    },
  ];
}

/**
 * Get temperature tips
 */
function getTemperatureTips(plantName: string): CareTip[] {
  return [
    {
      category: "temperature",
      icon: "🌡️",
      title: "Ideal Range",
      description: "Maintain temperatures between 18-25°C (64-77°F)",
      priority: "high",
    },
    {
      category: "temperature",
      icon: "❄️",
      title: "Cold Protection",
      description: "Protect from frost and temperatures below 10°C (50°F)",
      priority: "high",
    },
    {
      category: "temperature",
      icon: "💨",
      title: "Air Circulation",
      description: "Ensure good air circulation but avoid cold drafts",
      priority: "medium",
    },
    {
      category: "temperature",
      icon: "🌡️",
      title: "Humidity",
      description: "Maintain moderate humidity levels (40-60%)",
      priority: "medium",
    },
  ];
}

/**
 * Get Ayurvedic-specific tips
 */
function getAyurvedicTips(dosha: string): CareTip[] {
  const tips: CareTip[] = [
    {
      category: "ayurvedic",
      icon: "🕉️",
      title: "Traditional Use",
      description:
        "Consult Ayurvedic texts for traditional preparation methods",
      priority: "high",
    },
    {
      category: "ayurvedic",
      icon: "🌿",
      title: "Harvesting",
      description:
        "Harvest in early morning after dew dries for maximum potency",
      priority: "medium",
    },
    {
      category: "ayurvedic",
      icon: "⚖️",
      title: "Dosha Balance",
      description: `This plant balances ${dosha}`,
      priority: "high",
    },
  ];

  // Add dosha-specific tips
  if (dosha.toLowerCase().includes("vata")) {
    tips.push({
      category: "ayurvedic",
      icon: "💨",
      title: "Vata Balancing",
      description: "Best consumed with warm liquids and grounding spices",
      priority: "high",
    });
  }

  if (dosha.toLowerCase().includes("pitta")) {
    tips.push({
      category: "ayurvedic",
      icon: "🔥",
      title: "Pitta Balancing",
      description: "Cooling properties help reduce heat and inflammation",
      priority: "high",
    });
  }

  if (dosha.toLowerCase().includes("kapha")) {
    tips.push({
      category: "ayurvedic",
      icon: "🌊",
      title: "Kapha Balancing",
      description: "Stimulating properties help reduce stagnation",
      priority: "high",
    });
  }

  return tips;
}

/**
 * Get seasonal tips
 */
function getSeasonalTips(): CareTip[] {
  const month = new Date().getMonth();
  const season = getSeason(month);

  const tips: CareTip[] = [
    {
      category: "seasonal",
      icon: "📅",
      title: `${season} Care`,
      description: getSeasonalDescription(season),
      priority: "high",
    },
  ];

  if (season === "Summer") {
    tips.push(
      {
        category: "seasonal",
        icon: "☀️",
        title: "Summer Watering",
        description: "Increase watering frequency due to higher evaporation",
        priority: "high",
      },
      {
        category: "seasonal",
        icon: "🌳",
        title: "Shade Protection",
        description: "Provide afternoon shade to prevent leaf burn",
        priority: "medium",
      }
    );
  }

  if (season === "Monsoon") {
    tips.push(
      {
        category: "seasonal",
        icon: "🌧️",
        title: "Monsoon Care",
        description: "Reduce watering as natural rainfall increases",
        priority: "high",
      },
      {
        category: "seasonal",
        icon: "🦠",
        title: "Disease Prevention",
        description: "Watch for fungal diseases in high humidity",
        priority: "high",
      }
    );
  }

  if (season === "Winter") {
    tips.push(
      {
        category: "seasonal",
        icon: "❄️",
        title: "Winter Protection",
        description: "Protect from frost and cold winds",
        priority: "high",
      },
      {
        category: "seasonal",
        icon: "💧",
        title: "Reduced Watering",
        description: "Water less frequently as growth slows",
        priority: "medium",
      }
    );
  }

  return tips;
}

/**
 * Determine current season based on month (Indian calendar)
 */
function getSeason(month: number): string {
  if (month >= 2 && month <= 5) return "Summer"; // Mar-Jun
  if (month >= 6 && month <= 9) return "Monsoon"; // Jul-Oct
  return "Winter"; // Nov-Feb
}

/**
 * Get seasonal description
 */
function getSeasonalDescription(season: string): string {
  const descriptions = {
    Summer: "Hot and dry season - plants need extra care and frequent watering",
    Monsoon:
      "Rainy season - reduce watering, improve drainage, watch for diseases",
    Winter:
      "Cool season - protect from cold, reduce watering, ensure adequate sunlight",
  };
  return descriptions[season as keyof typeof descriptions] || "";
}

/**
 * Get quick daily care checklist
 */
export function getDailyChecklist(): CareTip[] {
  return [
    {
      category: "daily",
      icon: "👀",
      title: "Visual Inspection",
      description: "Check leaves for discoloration, spots, or pests",
      priority: "high",
    },
    {
      category: "daily",
      icon: "🌱",
      title: "Soil Check",
      description: "Feel the soil to assess moisture level",
      priority: "high",
    },
    {
      category: "daily",
      icon: "✂️",
      title: "Pruning",
      description: "Remove dead or yellowing leaves promptly",
      priority: "medium",
    },
    {
      category: "daily",
      icon: "🔄",
      title: "Rotation",
      description: "Rotate pot 1/4 turn for even light exposure",
      priority: "low",
    },
  ];
}

/**
 * Get pest and disease prevention tips
 */
export function getPestPreventionTips(): CareTip[] {
  return [
    {
      category: "pest",
      icon: "🐛",
      title: "Early Detection",
      description: "Inspect plants regularly for signs of pests or disease",
      priority: "high",
    },
    {
      category: "pest",
      icon: "🌿",
      title: "Neem Oil",
      description: "Use neem oil spray as natural pest deterrent",
      priority: "high",
    },
    {
      category: "pest",
      icon: "💨",
      title: "Air Circulation",
      description: "Good airflow prevents fungal diseases",
      priority: "medium",
    },
    {
      category: "pest",
      icon: "🧼",
      title: "Clean Environment",
      description: "Remove fallen leaves and maintain cleanliness",
      priority: "medium",
    },
    {
      category: "pest",
      icon: "🚿",
      title: "Water Spray",
      description: "Rinse leaves with water to remove dust and small pests",
      priority: "low",
    },
  ];
}

/**
 * Get propagation tips
 */
export function getPropagationTips(plantName: string): CareTip[] {
  return [
    {
      category: "propagation",
      icon: "✂️",
      title: "Cutting Method",
      description: "Take 4-6 inch cuttings from healthy stems",
      priority: "high",
    },
    {
      category: "propagation",
      icon: "💧",
      title: "Water Rooting",
      description: "Place cuttings in water until roots develop (1-2 weeks)",
      priority: "high",
    },
    {
      category: "propagation",
      icon: "🌱",
      title: "Transplanting",
      description: "Plant rooted cuttings in well-draining soil",
      priority: "medium",
    },
    {
      category: "propagation",
      icon: "🕐",
      title: "Best Time",
      description: "Spring and early summer are ideal for propagation",
      priority: "medium",
    },
  ];
}
