import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Clipboard,
  ScrollView,
  Animated,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize } from "@/constants/Colors";
import { REMEDIES_DATA } from "../../src/data/remediesData";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width } = Dimensions.get("window");
const MESSAGES_STORAGE_KEY = "@ayurspace_chat_messages";
const MAX_MESSAGES = 100; // Limit stored messages

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  type?: "text" | "suggestion" | "info" | "remedy" | "tip" | "plant" | "error";
  category?: string;
  liked?: boolean;
  remedyIds?: string[];
  plantIds?: string[];
  suggestedQuestions?: string[];
}

type ChatCategory = "All" | "Remedies" | "Dosha" | "Plants" | "General";

const CHAT_CATEGORIES: ChatCategory[] = [
  "All",
  "Remedies",
  "Dosha",
  "Plants",
  "General",
];

const QUICK_SUGGESTIONS = [
  {
    text: "What is Ayurveda?",
    icon: "help-circle-outline",
    category: "General",
  },
  {
    text: "Find remedies for immunity",
    icon: "shield-checkmark-outline",
    category: "Remedies",
  },
  {
    text: "Discover my Dosha type",
    icon: "body-outline",
    category: "Dosha",
  },
  {
    text: "Benefits of Tulsi",
    icon: "leaf-outline",
    category: "Plants",
  },
  {
    text: "Natural stress relief",
    icon: "heart-outline",
    category: "General",
  },
  {
    text: "Morning wellness routine",
    icon: "sunny-outline",
    category: "General",
  },
];

// Helper function to format message time
const formatMessageTime = (timestamp: Date): string => {
  const now = new Date();
  const diff = now.getTime() - timestamp.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;

  return timestamp.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
};

export default function ChatScreen() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<ChatCategory>("All");
  const [showHistory, setShowHistory] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  // Animated dots for typing indicator
  const dot1Anim = useRef(new Animated.Value(0)).current;
  const dot2Anim = useRef(new Animated.Value(0)).current;
  const dot3Anim = useRef(new Animated.Value(0)).current;

  // Load messages from storage on mount
  useEffect(() => {
    loadMessages();
  }, []);

  // Save messages to storage whenever they change
  useEffect(() => {
    if (!isLoading && messages.length > 1) {
      saveMessages();
    }
  }, [messages, isLoading]);

  // Typing indicator animation
  useEffect(() => {
    if (isTyping) {
      const animateDot = (anim: Animated.Value, delay: number) => {
        Animated.loop(
          Animated.sequence([
            Animated.delay(delay),
            Animated.timing(anim, {
              toValue: -8,
              duration: 300,
              useNativeDriver: true,
            }),
            Animated.timing(anim, {
              toValue: 0,
              duration: 300,
              useNativeDriver: true,
            }),
          ])
        ).start();
      };
      animateDot(dot1Anim, 0);
      animateDot(dot2Anim, 100);
      animateDot(dot3Anim, 200);
    } else {
      dot1Anim.setValue(0);
      dot2Anim.setValue(0);
      dot3Anim.setValue(0);
    }
  }, [isTyping]);

  // Load messages from AsyncStorage
  const loadMessages = async () => {
    try {
      const stored = await AsyncStorage.getItem(MESSAGES_STORAGE_KEY);
      if (stored) {
        const parsedMessages = JSON.parse(stored);
        // Convert timestamp strings back to Date objects
        const messagesWithDates = parsedMessages.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }));
        setMessages(messagesWithDates);
        setShowSuggestions(messagesWithDates.length <= 1);
      } else {
        // First time user - show welcome message
        const welcomeMessage: Message = {
          id: "welcome-" + Date.now(),
          text: "Namaste! 🙏 I'm your Ayurveda AI assistant. I can help you with medicinal plants, doshas, remedies, and holistic wellness. How can I assist you today?",
          isUser: false,
          timestamp: new Date(),
          type: "info",
          suggestedQuestions: [
            "Find remedies for common ailments",
            "Learn about Ayurvedic herbs",
            "Discover your dosha type",
          ],
        };
        setMessages([welcomeMessage]);
        setShowSuggestions(true);
      }
    } catch (error) {
      console.error("Error loading messages:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Save messages to AsyncStorage
  const saveMessages = async () => {
    try {
      // Keep only last MAX_MESSAGES messages
      const messagesToSave = messages.slice(-MAX_MESSAGES);
      await AsyncStorage.setItem(
        MESSAGES_STORAGE_KEY,
        JSON.stringify(messagesToSave)
      );
    } catch (error) {
      console.error("Error saving messages:", error);
    }
  };

  // Clear conversation history
  const clearConversation = useCallback(() => {
    Alert.alert(
      "Clear Conversation",
      "Are you sure you want to clear the entire conversation? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            const welcomeMessage: Message = {
              id: `welcome-${Date.now()}`,
              text: "Namaste! 🙏 I'm your Ayurveda AI assistant. I can help you with medicinal plants, doshas, remedies, and holistic wellness. How can I assist you today?",
              isUser: false,
              timestamp: new Date(),
              type: "info",
              suggestedQuestions: [
                "Find remedies for common ailments",
                "Learn about Ayurvedic herbs",
                "Discover your dosha type",
              ],
            };
            setMessages([welcomeMessage]);
            setShowSuggestions(true);
            try {
              await AsyncStorage.removeItem(MESSAGES_STORAGE_KEY);
            } catch (error) {
              console.error("Error clearing messages:", error);
            }
          },
        },
      ]
    );
  }, []);

  // Smart AI response based on query
  const getSmartResponse = (query: string): Message => {
    const lowerQuery = query.toLowerCase();

    try {
      // Check for remedy-related queries
      if (
        lowerQuery.includes("remedy") ||
        lowerQuery.includes("cure") ||
        lowerQuery.includes("treatment") ||
        lowerQuery.includes("immunity") ||
        lowerQuery.includes("digestive") ||
        lowerQuery.includes("stress") ||
        lowerQuery.includes("pain") ||
        lowerQuery.includes("skin") ||
        lowerQuery.includes("hair")
      ) {
        const relevantRemedies = REMEDIES_DATA.filter((remedy) => {
          const remedyText = `${remedy.title} ${remedy.description} ${
            remedy.category
          } ${remedy.benefits.join(" ")}`.toLowerCase();
          return (
            (lowerQuery.includes("immunity") &&
              remedyText.includes("immunity")) ||
            (lowerQuery.includes("digestive") &&
              remedyText.includes("digest")) ||
            (lowerQuery.includes("stress") && remedyText.includes("stress")) ||
            (lowerQuery.includes("pain") && remedyText.includes("pain")) ||
            (lowerQuery.includes("skin") && remedyText.includes("skin")) ||
            (lowerQuery.includes("hair") && remedyText.includes("hair")) ||
            remedyText.includes(lowerQuery.split(" ")[0])
          );
        }).slice(0, 3);

        if (relevantRemedies.length > 0) {
          const remedyList = relevantRemedies
            .map((r, i) => `${i + 1}. ${r.title}`)
            .join("\n");
          return {
            id: Date.now().toString(),
            text: `I found ${relevantRemedies.length} relevant Ayurvedic remedies for you:\n\n${remedyList}\n\nTap on any remedy below to view full details!`,
            isUser: false,
            timestamp: new Date(),
            type: "remedy",
            remedyIds: relevantRemedies.map((r) => r.id),
            suggestedQuestions: [
              "How to prepare these remedies?",
              "What ingredients do I need?",
              "Are there any side effects?",
            ],
          };
        }
      }

      // Dosha-related queries
      if (
        lowerQuery.includes("dosha") ||
        lowerQuery.includes("vata") ||
        lowerQuery.includes("pitta") ||
        lowerQuery.includes("kapha")
      ) {
        return {
          id: Date.now().toString(),
          text: "In Ayurveda, doshas are the three fundamental energies:\n\n🌬️ **Vata** (Air & Space): Governs movement, creativity, and flexibility\n🔥 **Pitta** (Fire & Water): Controls digestion, metabolism, and transformation\n💧 **Kapha** (Water & Earth): Manages structure, stability, and lubrication\n\nEveryone has a unique combination of these doshas. Would you like to take a quick quiz to discover your dominant dosha?",
          isUser: false,
          timestamp: new Date(),
          type: "tip",
          suggestedQuestions: [
            "Take dosha quiz",
            "Vata balancing tips",
            "Best foods for my dosha",
          ],
        };
      }

      // Plant/herb queries
      if (
        lowerQuery.includes("tulsi") ||
        lowerQuery.includes("ashwagandha") ||
        lowerQuery.includes("turmeric") ||
        lowerQuery.includes("herb") ||
        lowerQuery.includes("plant")
      ) {
        return {
          id: Date.now().toString(),
          text: "Ayurvedic herbs are powerful natural medicines! Some commonly used herbs include:\n\n🌿 **Tulsi** (Holy Basil): Immunity booster, stress relief\n🌿 **Ashwagandha**: Adaptogen, reduces anxiety\n🌿 **Turmeric**: Anti-inflammatory, antioxidant\n🌿 **Neem**: Blood purifier, skin health\n🌿 **Triphala**: Digestive health, detoxification\n\nWould you like to explore our plant encyclopedia for more details?",
          isUser: false,
          timestamp: new Date(),
          type: "plant",
          suggestedQuestions: [
            "Benefits of Ashwagandha",
            "How to use Tulsi",
            "Turmeric recipes",
          ],
        };
      }

      // General Ayurveda info
      if (
        lowerQuery.includes("ayurveda") ||
        lowerQuery.includes("what is") ||
        lowerQuery.includes("about")
      ) {
        return {
          id: Date.now().toString(),
          text: "Ayurveda is a 5,000-year-old holistic healing system from India 🇮🇳\n\nKey Principles:\n✨ Balance between mind, body, and spirit\n✨ Prevention is better than cure\n✨ Individualized treatment based on constitution\n✨ Natural remedies using herbs, diet, and lifestyle\n\nAyurveda views health as a perfect balance of the three doshas (Vata, Pitta, Kapha) and emphasizes harmony with nature.",
          isUser: false,
          timestamp: new Date(),
          type: "tip",
          suggestedQuestions: [
            "History of Ayurveda",
            "Ayurvedic daily routine",
            "Key Ayurvedic concepts",
          ],
        };
      }

      // Wellness/lifestyle queries
      if (
        lowerQuery.includes("wellness") ||
        lowerQuery.includes("routine") ||
        lowerQuery.includes("lifestyle") ||
        lowerQuery.includes("morning")
      ) {
        return {
          id: Date.now().toString(),
          text: "An Ayurvedic morning routine (Dinacharya) for optimal wellness:\n\n🌅 Wake up before sunrise (Brahma Muhurta)\n💧 Drink warm water to flush toxins\n👅 Tongue scraping for oral hygiene\n🧘 Oil pulling with sesame or coconut oil\n🚿 Self-massage (Abhyanga) with warm oil\n🧘‍♀️ Yoga or light exercise\n🧘‍♂️ Meditation for mental clarity\n\nConsistency is key to experiencing the benefits!",
          isUser: false,
          timestamp: new Date(),
          type: "tip",
          suggestedQuestions: [
            "Evening wellness routine",
            "Ayurvedic diet tips",
            "Stress management practices",
          ],
        };
      }

      // Default response
      return {
        id: Date.now().toString(),
        text: "I'm here to help with Ayurvedic wisdom! I can assist you with:\n\n🌿 Natural remedies for common ailments\n🔬 Information about Ayurvedic herbs\n⚖️ Understanding your dosha type\n🧘 Wellness and lifestyle guidance\n💊 Safe usage of herbal treatments\n\nWhat would you like to know more about?",
        isUser: false,
        timestamp: new Date(),
        suggestedQuestions: [
          "Show me remedies",
          "Teach me about doshas",
          "Daily wellness tips",
        ],
      };
    } catch (error) {
      console.error("Error generating response:", error);
      // Return error message
      return {
        id: Date.now().toString(),
        text: "I apologize, but I encountered an error processing your request. Please try again or rephrase your question.",
        isUser: false,
        timestamp: new Date(),
        type: "error",
        suggestedQuestions: [
          "What is Ayurveda?",
          "Show me remedies",
          "Find herbs",
        ],
      };
    }
  };

  const handleSend = useCallback(
    (text?: string) => {
      const messageText = text || inputText.trim();
      if (!messageText) return;

      // Validate message length
      if (messageText.length > 500) {
        Alert.alert(
          "Message Too Long",
          "Please keep your message under 500 characters."
        );
        return;
      }

      try {
        setShowSuggestions(false);
        const userMessage: Message = {
          id: Date.now().toString(),
          text: messageText,
          isUser: true,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputText("");
        setIsTyping(true);
        setShowSuggestions(false);

        // Smart AI response with typing delay
        setTimeout(() => {
          try {
            const aiResponse = getSmartResponse(messageText);
            setMessages((prev) => [...prev, aiResponse]);
          } catch (error) {
            console.error("Error getting AI response:", error);
            const errorMessage: Message = {
              id: `error-${Date.now()}`,
              text: "Sorry, I encountered an error. Please try again.",
              isUser: false,
              timestamp: new Date(),
              type: "error",
            };
            setMessages((prev) => [...prev, errorMessage]);
          } finally {
            setIsTyping(false);
          }
        }, 1000 + Math.random() * 1000); // Random delay for natural feel
      } catch (error) {
        console.error("Error sending message:", error);
        Alert.alert("Error", "Failed to send message. Please try again.");
        setIsTyping(false);
      }
    },
    [inputText]
  );

  const handleSuggestionPress = useCallback(
    (suggestion: string | { text: string; icon: string; category: string }) => {
      const text =
        typeof suggestion === "string" ? suggestion : suggestion.text;
      handleSend(text);
    },
    [handleSend]
  );

  const handleCopyMessage = useCallback((text: string) => {
    try {
      Clipboard.setString(text);
      Alert.alert("Success", "Message copied to clipboard ✓", [{ text: "OK" }]);
    } catch (error) {
      console.error("Error copying message:", error);
      Alert.alert("Error", "Failed to copy message");
    }
  }, []);

  const handleLikeMessage = useCallback((messageId: string) => {
    try {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId ? { ...msg, liked: !msg.liked } : msg
        )
      );
    } catch (error) {
      console.error("Error liking message:", error);
    }
  }, []);

  const handleVoiceInput = useCallback(() => {
    Alert.alert(
      "Voice Input",
      "Voice input feature coming soon! This will allow you to speak your questions instead of typing.",
      [{ text: "OK" }]
    );
  }, []);

  const conversationHistory = [
    {
      id: "1",
      title: "Benefits of Tulsi",
      date: "Today",
      preview: "Tulsi is known for...",
    },
    {
      id: "2",
      title: "Vata Dosha Balance",
      date: "Yesterday",
      preview: "To balance Vata...",
    },
    {
      id: "3",
      title: "Immunity Boosters",
      date: "2 days ago",
      preview: "Natural immunity...",
    },
  ];

  const renderMessage = ({ item }: { item: Message }) => {
    if (item.type === "info") {
      return (
        <View style={styles.infoMessageContainer}>
          <View style={styles.infoBubble}>
            <Ionicons
              name="information-circle"
              size={20}
              color={Colors.sacred.saffron}
            />
            <Text style={styles.infoText}>{item.text}</Text>
          </View>
          {item.suggestedQuestions && item.suggestedQuestions.length > 0 && (
            <View style={styles.suggestedQuestionsContainer}>
              {item.suggestedQuestions.map((question, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.suggestedQuestionChip}
                  onPress={() => handleSend(question)}
                >
                  <Text style={styles.suggestedQuestionText}>{question}</Text>
                  <Ionicons
                    name="arrow-forward"
                    size={14}
                    color={Colors.sacred.saffron}
                  />
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      );
    }

    return (
      <View
        style={[
          styles.messageContainer,
          item.isUser ? styles.userMessage : styles.aiMessage,
        ]}
      >
        {!item.isUser && (
          <View style={styles.avatarContainer}>
            <Ionicons name="leaf" size={20} color={Colors.sacred.tulsi} />
          </View>
        )}
        <View style={{ flex: 1 }}>
          <View
            style={[
              styles.messageBubble,
              item.isUser ? styles.userBubble : styles.aiBubble,
            ]}
          >
            <Text
              style={[
                styles.messageText,
                item.isUser ? styles.userText : styles.aiText,
              ]}
            >
              {item.text}
            </Text>
            <Text
              style={[
                styles.timestamp,
                item.isUser ? styles.userTimestamp : styles.aiTimestamp,
              ]}
            >
              {item.timestamp.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Text>
          </View>

          {/* Remedy Cards */}
          {item.remedyIds && item.remedyIds.length > 0 && (
            <View style={styles.remedyCardsContainer}>
              {item.remedyIds.map((remedyId) => {
                const remedy = REMEDIES_DATA.find((r) => r.id === remedyId);
                if (!remedy) return null;
                return (
                  <TouchableOpacity
                    key={remedyId}
                    style={styles.remedyCard}
                    onPress={() =>
                      router.push({
                        pathname: "/remedy-detail",
                        params: { id: remedyId },
                      })
                    }
                  >
                    <View style={styles.remedyCardIcon}>
                      <Text style={styles.remedyCardEmoji}>{remedy.icon}</Text>
                    </View>
                    <View style={styles.remedyCardContent}>
                      <Text style={styles.remedyCardTitle}>{remedy.title}</Text>
                      <Text
                        style={styles.remedyCardDescription}
                        numberOfLines={2}
                      >
                        {remedy.description}
                      </Text>
                      <View style={styles.remedyCardMeta}>
                        <Ionicons
                          name="time-outline"
                          size={12}
                          color={Colors.neutral[500]}
                        />
                        <Text style={styles.remedyCardMetaText}>
                          {remedy.duration}
                        </Text>
                        <Ionicons
                          name="star"
                          size={12}
                          color={Colors.sacred.turmeric}
                        />
                        <Text style={styles.remedyCardMetaText}>
                          {remedy.rating}
                        </Text>
                      </View>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={Colors.neutral[400]}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          {/* Suggested Questions */}
          {!item.isUser &&
            item.suggestedQuestions &&
            item.suggestedQuestions.length > 0 && (
              <View style={styles.suggestedQuestionsContainer}>
                {item.suggestedQuestions.map((question, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.suggestedQuestionChip}
                    onPress={() => handleSend(question)}
                  >
                    <Text style={styles.suggestedQuestionText}>{question}</Text>
                    <Ionicons
                      name="arrow-forward"
                      size={14}
                      color={Colors.sacred.saffron}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            )}

          {/* Message Actions */}
          {!item.isUser && (
            <View style={styles.messageActions}>
              <TouchableOpacity
                style={styles.messageActionBtn}
                onPress={() => handleLikeMessage(item.id)}
              >
                <Ionicons
                  name={item.liked ? "heart" : "heart-outline"}
                  size={16}
                  color={
                    item.liked ? Colors.sacred.kumkum : Colors.neutral[500]
                  }
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.messageActionBtn}
                onPress={() => handleCopyMessage(item.text)}
              >
                <Ionicons
                  name="copy-outline"
                  size={16}
                  color={Colors.neutral[500]}
                />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  };

  const suggestedQuestions = [
    "What are the benefits of Ashwagandha?",
    "Tell me about Tulsi",
    "How to balance Pitta dosha?",
    "Best herbs for immunity",
  ];

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Loading state */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.sacred.saffron} />
          <Text style={styles.loadingText}>Loading conversation...</Text>
        </View>
      ) : (
        <>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Ionicons
                name="sparkles"
                size={28}
                color={Colors.sacred.saffron}
              />
              <View>
                <Text style={styles.headerTitle}>Ask AI</Text>
                <Text style={styles.headerSubtitle}>
                  {messages.length - 1} messages
                </Text>
              </View>
            </View>
            <View style={styles.headerRight}>
              {messages.length > 1 && (
                <TouchableOpacity
                  style={styles.clearBtn}
                  onPress={clearConversation}
                >
                  <Ionicons
                    name="trash-outline"
                    size={22}
                    color={Colors.sacred.kumkum}
                  />
                </TouchableOpacity>
              )}
              <TouchableOpacity
                style={styles.historyBtn}
                onPress={() => setShowHistory(!showHistory)}
              >
                <Ionicons
                  name={showHistory ? "close" : "time-outline"}
                  size={24}
                  color={Colors.sacred.saffron}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Chat Categories */}
          {!showHistory && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.categoriesContainer}
              contentContainerStyle={styles.categoriesContent}
            >
              {CHAT_CATEGORIES.map((category) => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.categoryChip,
                    selectedCategory === category && styles.categoryChipActive,
                  ]}
                  onPress={() => setSelectedCategory(category)}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      selectedCategory === category &&
                        styles.categoryTextActive,
                    ]}
                  >
                    {category}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {/* Conversation History */}
          {showHistory && (
            <View style={styles.historySection}>
              <Text style={styles.historySectionTitle}>
                💬 Conversation History
              </Text>
              {conversationHistory.map((conv) => (
                <TouchableOpacity
                  key={conv.id}
                  style={styles.historyItem}
                  onPress={() => setShowHistory(false)}
                >
                  <View style={styles.historyItemLeft}>
                    <Ionicons
                      name="chatbubble-ellipses-outline"
                      size={20}
                      color={Colors.sacred.saffron}
                    />
                    <View style={styles.historyItemInfo}>
                      <Text style={styles.historyItemTitle}>{conv.title}</Text>
                      <Text style={styles.historyItemPreview}>
                        {conv.preview}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.historyItemDate}>{conv.date}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <KeyboardAvoidingView
            style={styles.content}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
          >
            <FlatList
              ref={flatListRef}
              data={messages}
              renderItem={renderMessage}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.messageList}
              onContentSizeChange={() =>
                flatListRef.current?.scrollToEnd({ animated: true })
              }
            />

            {messages.length === 1 && showSuggestions && (
              <View style={styles.suggestionsContainer}>
                <Text style={styles.suggestionsTitle}>
                  ✨ Quick Suggestions
                </Text>
                {QUICK_SUGGESTIONS.map((suggestion, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.suggestionButton}
                    onPress={() => handleSuggestionPress(suggestion)}
                  >
                    <View style={styles.suggestionIconContainer}>
                      <Ionicons
                        name={suggestion.icon as any}
                        size={20}
                        color={Colors.sacred.saffron}
                      />
                    </View>
                    <View style={styles.suggestionTextContainer}>
                      <Text style={styles.suggestionText}>
                        {suggestion.text}
                      </Text>
                      <Text style={styles.suggestionCategory}>
                        {suggestion.category}
                      </Text>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color={Colors.neutral[300]}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {isTyping && (
              <View style={styles.typingIndicatorContainer}>
                <View style={styles.avatarContainer}>
                  <Ionicons name="leaf" size={16} color={Colors.sacred.tulsi} />
                </View>
                <View style={styles.typingBubble}>
                  <Animated.View
                    style={[
                      styles.typingDot,
                      { transform: [{ translateY: dot1Anim }] },
                    ]}
                  />
                  <Animated.View
                    style={[
                      styles.typingDot,
                      { transform: [{ translateY: dot2Anim }] },
                    ]}
                  />
                  <Animated.View
                    style={[
                      styles.typingDot,
                      { transform: [{ translateY: dot3Anim }] },
                    ]}
                  />
                </View>
              </View>
            )}

            <View style={styles.inputContainer}>
              <TouchableOpacity
                style={styles.voiceButton}
                onPress={handleVoiceInput}
              >
                <MaterialCommunityIcons
                  name="microphone"
                  size={24}
                  color={Colors.sacred.saffron}
                />
              </TouchableOpacity>
              <TextInput
                style={styles.input}
                placeholder="Ask about Ayurveda..."
                placeholderTextColor={Colors.neutral[400]}
                value={inputText}
                onChangeText={setInputText}
                multiline
                maxLength={500}
              />
              <TouchableOpacity
                style={[
                  styles.sendButton,
                  !inputText.trim() && styles.sendButtonDisabled,
                ]}
                onPress={() => handleSend()}
                disabled={!inputText.trim() || isTyping}
              >
                <Ionicons
                  name="send"
                  size={24}
                  color={inputText.trim() ? Colors.white : Colors.neutral[400]}
                />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background.lotus,
  },
  loadingText: {
    marginTop: Spacing.lg,
    fontSize: FontSize.md,
    color: Colors.neutral[600],
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    flex: 1,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  headerSubtitle: {
    fontSize: 12,
    color: Colors.neutral[500],
    marginTop: 2,
  },
  clearBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  historyBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flex: 1,
  },
  messageList: {
    padding: Spacing.lg,
  },
  messageContainer: {
    marginBottom: Spacing.md,
  },
  userMessage: {
    alignItems: "flex-end",
  },
  aiMessage: {
    alignItems: "flex-start",
  },
  messageBubble: {
    maxWidth: "80%",
    padding: Spacing.md,
    borderRadius: 16,
  },
  userBubble: {
    backgroundColor: Colors.sacred.saffron,
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: Colors.neutral[100],
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: FontSize.md,
    lineHeight: 20,
  },
  userText: {
    color: Colors.white,
  },
  aiText: {
    color: Colors.neutral[900],
  },
  timestamp: {
    fontSize: 12,
    marginTop: Spacing.xs,
  },
  userTimestamp: {
    color: Colors.vata[100],
  },
  aiTimestamp: {
    color: Colors.neutral[500],
  },
  suggestionsContainer: {
    padding: Spacing.lg,
    backgroundColor: Colors.background.lotus,
  },
  suggestionsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral[900],
    marginBottom: Spacing.lg,
  },
  suggestionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    borderRadius: 16,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  suggestionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.sacred.saffron + "15",
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  suggestionTextContainer: {
    flex: 1,
  },
  suggestionText: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.neutral[900],
    marginBottom: 2,
  },
  suggestionCategory: {
    fontSize: 12,
    color: Colors.neutral[500],
  },
  infoMessageContainer: {
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  infoBubble: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.sacred.saffron + "15",
    padding: Spacing.md,
    borderRadius: 12,
    gap: Spacing.sm,
    maxWidth: "90%",
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: Colors.neutral[700],
    lineHeight: 20,
  },
  avatarContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.sacred.tulsi + "20",
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.xs,
  },
  typingIndicatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    marginBottom: Spacing.xs,
  },
  typingBubble: {
    flexDirection: "row",
    backgroundColor: Colors.neutral[100],
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    gap: 4,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.neutral[400],
  },
  inputContainer: {
    flexDirection: "row",
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[200],
    backgroundColor: Colors.white,
    alignItems: "flex-end",
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.neutral[50],
    borderRadius: 20,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    fontSize: FontSize.md,
    maxHeight: 100,
    color: Colors.neutral[900],
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.sacred.saffron,
    justifyContent: "center",
    alignItems: "center",
  },
  sendButtonDisabled: {
    backgroundColor: Colors.neutral[200],
  },
  categoriesContainer: {
    maxHeight: 50,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[100],
  },
  categoriesContent: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
    borderRadius: 20,
    backgroundColor: Colors.neutral[100],
  },
  categoryChipActive: {
    backgroundColor: Colors.sacred.saffron,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[600],
  },
  categoryTextActive: {
    color: Colors.white,
  },
  historySection: {
    flex: 1,
    padding: Spacing.lg,
    backgroundColor: Colors.background.lotus,
  },
  historySectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.lg,
  },
  historyItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    backgroundColor: Colors.white,
    borderRadius: 12,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  historyItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    flex: 1,
  },
  historyItemInfo: {
    flex: 1,
  },
  historyItemTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.neutral[900],
    marginBottom: 4,
  },
  historyItemPreview: {
    fontSize: 13,
    color: Colors.neutral[500],
  },
  historyItemDate: {
    fontSize: 12,
    color: Colors.neutral[400],
  },
  messageActions: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.xs,
    marginLeft: Spacing.sm,
  },
  messageActionBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.neutral[100],
    alignItems: "center",
    justifyContent: "center",
  },
  voiceButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.sacred.saffron + "30",
  },
  suggestedQuestionsContainer: {
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },
  suggestedQuestionChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.sacred.saffron + "40",
    gap: Spacing.xs,
    alignSelf: "flex-start",
  },
  suggestedQuestionText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.sacred.saffron,
  },
  remedyCardsContainer: {
    marginTop: Spacing.md,
    gap: Spacing.md,
  },
  remedyCard: {
    flexDirection: "row",
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    alignItems: "center",
  },
  remedyCardIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.sacred.tulsi + "15",
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  remedyCardEmoji: {
    fontSize: 24,
  },
  remedyCardContent: {
    flex: 1,
  },
  remedyCardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.neutral[900],
    marginBottom: 4,
  },
  remedyCardDescription: {
    fontSize: 13,
    color: Colors.neutral[600],
    lineHeight: 18,
    marginBottom: Spacing.xs,
  },
  remedyCardMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  remedyCardMetaText: {
    fontSize: 12,
    color: Colors.neutral[500],
    marginRight: Spacing.sm,
  },
});
