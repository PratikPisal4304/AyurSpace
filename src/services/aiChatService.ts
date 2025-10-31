/**
 * AI Chat Service
 * Production-grade AI chatbot service with context awareness,
 * RAG (Retrieval Augmented Generation), and intelligent responses
 */

import { REMEDIES_DATA } from "../data/remediesData";
import plantsData from "../data/plants.json";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ============================================================================
// Types & Interfaces
// ============================================================================

export interface ChatContext {
  conversationHistory: ConversationTurn[];
  userProfile?: {
    dosha?: string;
    preferences?: string[];
    healthGoals?: string[];
  };
  lastTopic?: string;
  lastCategory?: string;
}

export interface ConversationTurn {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  topic?: string;
  entities?: string[];
}

export interface AIResponse {
  text: string;
  type: "text" | "remedy" | "plant" | "tip" | "dosha" | "error";
  confidence: number;
  context?: {
    remedyIds?: string[];
    plantIds?: string[];
    doshaType?: string;
  };
  suggestedFollowUps: string[];
  sources?: string[];
}

export interface KnowledgeEntry {
  id: string;
  content: string;
  category: string;
  keywords: string[];
  embedding?: number[];
}

// ============================================================================
// Constants
// ============================================================================

const CONTEXT_STORAGE_KEY = "@ayurspace_chat_context";
const MAX_CONTEXT_TURNS = 10;

// Ayurvedic knowledge base
const AYURVEDA_KNOWLEDGE: KnowledgeEntry[] = [
  {
    id: "dosha_intro",
    content:
      "Doshas are the three fundamental energies in Ayurveda: Vata (air & space), Pitta (fire & water), and Kapha (water & earth). They govern all physical and mental processes.",
    category: "dosha",
    keywords: ["dosha", "vata", "pitta", "kapha", "energy", "constitution"],
  },
  {
    id: "vata_characteristics",
    content:
      "Vata dosha governs movement, breathing, circulation, and nervous system. Vata individuals are creative, energetic, but can experience anxiety and irregular digestion when imbalanced.",
    category: "dosha",
    keywords: [
      "vata",
      "movement",
      "anxiety",
      "creativity",
      "irregular",
      "nervous",
    ],
  },
  {
    id: "pitta_characteristics",
    content:
      "Pitta dosha controls digestion, metabolism, and body temperature. Pitta types are intelligent, focused, but prone to anger, inflammation, and acidity when out of balance.",
    category: "dosha",
    keywords: [
      "pitta",
      "digestion",
      "metabolism",
      "anger",
      "inflammation",
      "heat",
    ],
  },
  {
    id: "kapha_characteristics",
    content:
      "Kapha dosha provides structure, stability, and lubrication. Kapha individuals are calm, strong, but may struggle with weight gain, lethargy, and congestion when imbalanced.",
    category: "dosha",
    keywords: ["kapha", "structure", "stability", "lethargy", "weight", "calm"],
  },
  {
    id: "tulsi_benefits",
    content:
      'Tulsi (Holy Basil) is called "Queen of Herbs" in Ayurveda. It boosts immunity, reduces stress, fights infections, improves respiratory health, and balances all three doshas.',
    category: "herbs",
    keywords: [
      "tulsi",
      "holy basil",
      "immunity",
      "stress",
      "adaptogen",
      "respiratory",
    ],
  },
  {
    id: "ashwagandha_benefits",
    content:
      "Ashwagandha is a powerful adaptogen that reduces stress, improves sleep, boosts energy, enhances cognitive function, and balances hormones. Particularly good for Vata and Kapha.",
    category: "herbs",
    keywords: [
      "ashwagandha",
      "adaptogen",
      "stress",
      "sleep",
      "energy",
      "hormones",
    ],
  },
  {
    id: "turmeric_benefits",
    content:
      "Turmeric (Haldi) contains curcumin with powerful anti-inflammatory and antioxidant properties. It supports joint health, digestion, skin, and immune function. Best with black pepper for absorption.",
    category: "herbs",
    keywords: [
      "turmeric",
      "haldi",
      "curcumin",
      "anti-inflammatory",
      "antioxidant",
      "joints",
    ],
  },
  {
    id: "triphala_benefits",
    content:
      "Triphala is a combination of three fruits (Amalaki, Bibhitaki, Haritaki). It supports digestion, detoxification, eye health, and rejuvenation. Safe for long-term use.",
    category: "herbs",
    keywords: [
      "triphala",
      "digestion",
      "detox",
      "rejuvenation",
      "three fruits",
    ],
  },
  {
    id: "dinacharya_routine",
    content:
      "Dinacharya (daily routine) includes: wake before sunrise, drink warm water, tongue scraping, oil pulling, self-massage (abhyanga), yoga, meditation, and proper meal timing for optimal health.",
    category: "lifestyle",
    keywords: [
      "dinacharya",
      "routine",
      "abhyanga",
      "tongue scraping",
      "oil pulling",
      "daily",
    ],
  },
  {
    id: "agni_digestion",
    content:
      "Agni is the digestive fire in Ayurveda. Strong agni ensures proper digestion, absorption, and elimination. To improve agni: eat warm cooked foods, use digestive spices, avoid overeating.",
    category: "digestion",
    keywords: ["agni", "digestive fire", "digestion", "metabolism", "spices"],
  },
  {
    id: "immunity_boosters",
    content:
      "Ayurvedic immunity boosters include: Tulsi, Ashwagandha, Turmeric, Amla, Guduchi (Giloy), Ginger, and Chyawanprash. Combine with proper sleep, stress management, and seasonal routines.",
    category: "immunity",
    keywords: [
      "immunity",
      "immune system",
      "defense",
      "protection",
      "resistance",
    ],
  },
  {
    id: "stress_management",
    content:
      "Ayurvedic stress relief: Ashwagandha, Brahmi, meditation, pranayama (breathing exercises), abhyanga (oil massage), warm milk with nutmeg before bed, and regular sleep schedule.",
    category: "wellness",
    keywords: ["stress", "anxiety", "calm", "relaxation", "mental health"],
  },
];

// ============================================================================
// AI Chat Service Class
// ============================================================================

class AIChatService {
  private context: ChatContext = {
    conversationHistory: [],
  };

  /**
   * Initialize chat service and load context
   */
  async initialize(): Promise<void> {
    try {
      const stored = await AsyncStorage.getItem(CONTEXT_STORAGE_KEY);
      if (stored) {
        const parsedContext = JSON.parse(stored);
        this.context = {
          ...parsedContext,
          conversationHistory: parsedContext.conversationHistory.map(
            (turn: any) => ({
              ...turn,
              timestamp: new Date(turn.timestamp),
            })
          ),
        };
      }
    } catch (error) {
      console.error("Error loading chat context:", error);
    }
  }

  /**
   * Save context to storage
   */
  private async saveContext(): Promise<void> {
    try {
      await AsyncStorage.setItem(
        CONTEXT_STORAGE_KEY,
        JSON.stringify(this.context)
      );
    } catch (error) {
      console.error("Error saving chat context:", error);
    }
  }

  /**
   * Add conversation turn to context
   */
  private addToContext(
    role: "user" | "assistant",
    content: string,
    topic?: string
  ): void {
    const turn: ConversationTurn = {
      role,
      content,
      timestamp: new Date(),
      topic,
      entities: this.extractEntities(content),
    };

    this.context.conversationHistory.push(turn);

    // Keep only last N turns
    if (this.context.conversationHistory.length > MAX_CONTEXT_TURNS) {
      this.context.conversationHistory = this.context.conversationHistory.slice(
        -MAX_CONTEXT_TURNS
      );
    }

    if (topic) {
      this.context.lastTopic = topic;
    }

    this.saveContext();
  }

  /**
   * Extract entities (herbs, doshas, conditions) from text
   */
  private extractEntities(text: string): string[] {
    const entities: string[] = [];
    const lowerText = text.toLowerCase();

    // Dosha entities
    ["vata", "pitta", "kapha"].forEach((dosha) => {
      if (lowerText.includes(dosha)) entities.push(dosha);
    });

    // Herb entities
    [
      "tulsi",
      "ashwagandha",
      "turmeric",
      "neem",
      "brahmi",
      "triphala",
      "amla",
      "giloy",
      "ginger",
    ].forEach((herb) => {
      if (lowerText.includes(herb)) entities.push(herb);
    });

    // Condition entities
    [
      "stress",
      "anxiety",
      "immunity",
      "digestion",
      "sleep",
      "pain",
      "inflammation",
    ].forEach((condition) => {
      if (lowerText.includes(condition)) entities.push(condition);
    });

    return [...new Set(entities)];
  }

  /**
   * Retrieve relevant knowledge from knowledge base (RAG)
   */
  private retrieveKnowledge(query: string, topK: number = 3): KnowledgeEntry[] {
    const lowerQuery = query.toLowerCase();
    const words = lowerQuery.split(/\s+/);

    // Score each knowledge entry
    const scored = AYURVEDA_KNOWLEDGE.map((entry) => {
      let score = 0;

      // Keyword matching
      entry.keywords.forEach((keyword) => {
        if (lowerQuery.includes(keyword)) {
          score += 10;
        }
      });

      // Word matching in content
      words.forEach((word) => {
        if (word.length > 3 && entry.content.toLowerCase().includes(word)) {
          score += 1;
        }
      });

      // Category boost if it matches context
      if (this.context.lastCategory === entry.category) {
        score += 5;
      }

      return { entry, score };
    });

    // Sort by score and return top K
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, topK)
      .filter((item) => item.score > 0)
      .map((item) => item.entry);
  }

  /**
   * Check if query is contextual (referring to previous conversation)
   */
  private isContextualQuery(query: string): boolean {
    const contextualPhrases = [
      "more about",
      "tell me more",
      "what about",
      "how about",
      "can you explain",
      "elaborate",
      "anything else",
      "more details",
      "also",
      "similarly",
      "what else",
    ];
    const lowerQuery = query.toLowerCase();
    return contextualPhrases.some((phrase) => lowerQuery.includes(phrase));
  }

  /**
   * Resolve contextual references
   */
  private resolveContext(query: string): string {
    if (!this.isContextualQuery(query)) {
      return query;
    }

    // Add context from previous conversation
    const recentContext = this.context.conversationHistory
      .slice(-3)
      .filter((turn) => turn.role === "user" || turn.topic)
      .map((turn) => turn.topic || turn.content)
      .join(" ");

    return `${recentContext} ${query}`;
  }

  /**
   * Generate intelligent response using RAG and context
   */
  async generateResponse(userQuery: string): Promise<AIResponse> {
    try {
      // Add user query to context
      this.addToContext("user", userQuery);

      // Resolve contextual references
      const resolvedQuery = this.resolveContext(userQuery);
      const lowerQuery = resolvedQuery.toLowerCase();

      // Retrieve relevant knowledge
      const relevantKnowledge = this.retrieveKnowledge(resolvedQuery);
      const entities = this.extractEntities(resolvedQuery);

      // === Remedy Queries ===
      if (
        lowerQuery.includes("remedy") ||
        lowerQuery.includes("cure") ||
        lowerQuery.includes("treatment") ||
        lowerQuery.includes("help with") ||
        lowerQuery.includes("good for")
      ) {
        const relevantRemedies = this.findRelevantRemedies(lowerQuery);

        if (relevantRemedies.length > 0) {
          const remedyList = relevantRemedies
            .map(
              (r, i) =>
                `${i + 1}. **${r.title}** - ${r.description.split(".")[0]}`
            )
            .join("\n");

          const knowledgeContext =
            relevantKnowledge.length > 0
              ? `\n\n💡 *Did you know?* ${relevantKnowledge[0].content}`
              : "";

          const responseText = `I found ${relevantRemedies.length} Ayurvedic ${
            relevantRemedies.length === 1 ? "remedy" : "remedies"
          } for you:\n\n${remedyList}${knowledgeContext}\n\nTap any remedy card below for complete details!`;

          const response: AIResponse = {
            text: responseText,
            type: "remedy",
            confidence: 0.9,
            context: {
              remedyIds: relevantRemedies.map((r) => r.id),
            },
            suggestedFollowUps: [
              "How to prepare these remedies?",
              "What are the ingredients?",
              "Are there any precautions?",
              "How long should I use this?",
            ],
            sources: relevantKnowledge.map((k) => k.id),
          };

          this.addToContext("assistant", responseText, "remedies");
          return response;
        }
      }

      // === Plant/Herb Queries ===
      if (
        lowerQuery.includes("plant") ||
        lowerQuery.includes("herb") ||
        entities.some((e) =>
          ["tulsi", "ashwagandha", "turmeric", "neem", "brahmi"].includes(e)
        )
      ) {
        const relevantPlants = this.findRelevantPlants(lowerQuery);
        const herbKnowledge = relevantKnowledge.filter(
          (k) => k.category === "herbs"
        );

        let responseText = "";

        if (relevantPlants.length > 0) {
          const plantList = relevantPlants
            .slice(0, 3)
            .map(
              (p, i) =>
                `${i + 1}. **${p.name}** (${p.scientificName}) - ${
                  p.benefits[0]
                }`
            )
            .join("\n");

          responseText = `Here are some powerful Ayurvedic herbs:\n\n${plantList}`;
        }

        if (herbKnowledge.length > 0) {
          responseText += `\n\n📚 **Insights:**\n${herbKnowledge[0].content}`;
        }

        if (!responseText) {
          responseText =
            "Ayurvedic herbs are nature's pharmacy! Common herbs include:\n\n🌿 **Tulsi** - Immunity & stress relief\n🌿 **Ashwagandha** - Adaptogen for balance\n🌿 **Turmeric** - Anti-inflammatory powerhouse\n🌿 **Neem** - Blood purifier\n🌿 **Triphala** - Digestive health";
        }

        const response: AIResponse = {
          text: responseText,
          type: "plant",
          confidence: 0.85,
          context: {
            plantIds: relevantPlants.slice(0, 3).map((p) => p.id.toString()),
          },
          suggestedFollowUps: [
            "Benefits of Ashwagandha",
            "How to use Tulsi daily",
            "Turmeric dosage",
            "Best herbs for immunity",
          ],
          sources: herbKnowledge.map((k) => k.id),
        };

        this.addToContext("assistant", responseText, "plants");
        return response;
      }

      // === Dosha Queries ===
      if (
        lowerQuery.includes("dosha") ||
        entities.some((e) => ["vata", "pitta", "kapha"].includes(e))
      ) {
        const doshaKnowledge = relevantKnowledge.filter(
          (k) => k.category === "dosha"
        );
        let responseText = "";

        if (doshaKnowledge.length > 0) {
          responseText = doshaKnowledge.map((k) => k.content).join("\n\n");
        } else {
          responseText =
            "In Ayurveda, **doshas** are the three fundamental energies:\n\n🌬️ **Vata** (Air & Space) - Governs movement, creativity, nervous system\n🔥 **Pitta** (Fire & Water) - Controls metabolism, digestion, transformation\n💧 **Kapha** (Water & Earth) - Provides structure, stability, lubrication\n\nEveryone has a unique combination. Understanding your dominant dosha helps you make better lifestyle and dietary choices.";
        }

        const response: AIResponse = {
          text: responseText,
          type: "dosha",
          confidence: 0.9,
          suggestedFollowUps: [
            "Take dosha quiz",
            "Vata balancing foods",
            "Pitta cooling practices",
            "Kapha energizing tips",
          ],
          sources: doshaKnowledge.map((k) => k.id),
        };

        this.addToContext("assistant", responseText, "dosha");
        return response;
      }

      // === Lifestyle/Wellness Queries ===
      if (
        lowerQuery.includes("routine") ||
        lowerQuery.includes("lifestyle") ||
        lowerQuery.includes("wellness") ||
        lowerQuery.includes("daily") ||
        lowerQuery.includes("morning")
      ) {
        const lifestyleKnowledge = relevantKnowledge.filter(
          (k) => k.category === "lifestyle" || k.category === "wellness"
        );

        const responseText =
          lifestyleKnowledge.length > 0
            ? lifestyleKnowledge.map((k) => k.content).join("\n\n")
            : "🌅 **Ayurvedic Daily Routine (Dinacharya):**\n\n• Wake before sunrise (5-6 AM)\n• Drink warm water with lemon\n• Tongue scraping & oil pulling\n• Self-massage with warm oil\n• Yoga & meditation (20-30 min)\n• Balanced breakfast (8-9 AM)\n• Mindful eating (no screens)\n• Evening walk after sunset\n• Early dinner (6-7 PM)\n• Sleep by 10 PM\n\nConsistency creates transformation! 🙏";

        const response: AIResponse = {
          text: responseText,
          type: "tip",
          confidence: 0.85,
          suggestedFollowUps: [
            "Best time to eat meals",
            "Oil massage techniques",
            "Evening wellness routine",
            "Sleep tips in Ayurveda",
          ],
          sources: lifestyleKnowledge.map((k) => k.id),
        };

        this.addToContext("assistant", responseText, "lifestyle");
        return response;
      }

      // === General Ayurveda Info ===
      if (
        lowerQuery.includes("ayurveda") ||
        lowerQuery.includes("what is") ||
        lowerQuery.includes("about") ||
        lowerQuery.includes("tell me")
      ) {
        const responseText =
          '**Ayurveda** 🕉️ is a 5,000-year-old holistic healing system from India.\n\n**Core Principles:**\n✨ Mind-body-spirit balance\n✨ Prevention over cure\n✨ Individualized treatment\n✨ Natural remedies from nature\n✨ Harmony with seasonal cycles\n\n**Three Pillars:**\n1. **Ahara** (Diet) - Proper nutrition\n2. **Vihara** (Lifestyle) - Daily routines\n3. **Aushadha** (Medicine) - Herbal treatments\n\nAyurveda means "Science of Life" in Sanskrit. 🌿';

        const response: AIResponse = {
          text: responseText,
          type: "tip",
          confidence: 0.95,
          suggestedFollowUps: [
            "History of Ayurveda",
            "Key concepts explained",
            "How to start with Ayurveda",
            "Ayurveda vs modern medicine",
          ],
        };

        this.addToContext("assistant", responseText, "ayurveda");
        return response;
      }

      // === Default Response with Knowledge ===
      let defaultText =
        "I'm your Ayurvedic AI assistant! 🙏 I can help you with:\n\n🌿 **Herbal Remedies** - Natural solutions for health issues\n⚖️ **Dosha Analysis** - Understand your constitution\n🧘 **Wellness Guidance** - Lifestyle & routine tips\n💊 **Plant Encyclopedia** - Learn about medicinal herbs";

      if (relevantKnowledge.length > 0) {
        defaultText += `\n\n💡 **Related Info:**\n${relevantKnowledge[0].content}`;
      }

      const response: AIResponse = {
        text: defaultText,
        type: "text",
        confidence: 0.6,
        suggestedFollowUps: [
          "Show me remedies",
          "What are doshas?",
          "Immunity boosting herbs",
          "Daily wellness routine",
        ],
        sources: relevantKnowledge.map((k) => k.id),
      };

      this.addToContext("assistant", defaultText);
      return response;
    } catch (error) {
      console.error("Error generating AI response:", error);

      const errorResponse: AIResponse = {
        text: "I apologize, but I encountered an error. Please try rephrasing your question or ask about Ayurvedic remedies, herbs, or wellness practices.",
        type: "error",
        confidence: 0,
        suggestedFollowUps: [
          "What is Ayurveda?",
          "Show me remedies",
          "Learn about doshas",
        ],
      };

      return errorResponse;
    }
  }

  /**
   * Find relevant remedies based on query
   */
  private findRelevantRemedies(query: string): typeof REMEDIES_DATA {
    const lowerQuery = query.toLowerCase();

    return REMEDIES_DATA.filter((remedy) => {
      const searchText = `${remedy.title} ${remedy.description} ${
        remedy.category
      } ${remedy.benefits.join(" ")} ${remedy.ingredients.join(
        " "
      )}`.toLowerCase();

      // Check for specific conditions
      const conditions = [
        "immunity",
        "digestive",
        "stress",
        "pain",
        "skin",
        "hair",
        "sleep",
        "energy",
        "cold",
        "cough",
        "inflammation",
      ];

      for (const condition of conditions) {
        if (lowerQuery.includes(condition) && searchText.includes(condition)) {
          return true;
        }
      }

      // Check for general keyword matches
      const queryWords = lowerQuery.split(/\s+/).filter((w) => w.length > 3);
      return queryWords.some((word) => searchText.includes(word));
    }).slice(0, 3);
  }

  /**
   * Find relevant plants based on query
   */
  private findRelevantPlants(query: string): typeof plantsData {
    const lowerQuery = query.toLowerCase();

    return plantsData
      .filter((plant) => {
        const searchText = `${plant.name} ${
          plant.scientificName
        } ${plant.benefits.join(" ")} ${plant.uses.join(" ")}`.toLowerCase();

        return (
          searchText.includes(lowerQuery) ||
          lowerQuery
            .split(/\s+/)
            .some((word) => word.length > 3 && searchText.includes(word))
        );
      })
      .slice(0, 5);
  }

  /**
   * Clear conversation context
   */
  async clearContext(): Promise<void> {
    this.context = {
      conversationHistory: [],
    };
    try {
      await AsyncStorage.removeItem(CONTEXT_STORAGE_KEY);
    } catch (error) {
      console.error("Error clearing context:", error);
    }
  }

  /**
   * Get conversation summary
   */
  getConversationSummary(): string {
    const topics = [
      ...new Set(
        this.context.conversationHistory.map((t) => t.topic).filter(Boolean)
      ),
    ];
    const entities = [
      ...new Set(
        this.context.conversationHistory.flatMap((t) => t.entities || [])
      ),
    ];

    return `Discussed: ${topics.join(", ") || "general"}. Key terms: ${
      entities.slice(0, 5).join(", ") || "none"
    }.`;
  }

  /**
   * Export conversation history
   */
  exportConversation(): string {
    return this.context.conversationHistory
      .map((turn) => {
        const timestamp = turn.timestamp.toLocaleString();
        const role = turn.role === "user" ? "You" : "AI";
        return `[${timestamp}] ${role}: ${turn.content}`;
      })
      .join("\n\n");
  }
}

// ============================================================================
// Singleton Instance
// ============================================================================

export const aiChatService = new AIChatService();
