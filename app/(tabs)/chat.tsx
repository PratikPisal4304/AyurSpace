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
  ScrollView,
  Animated,
  Dimensions,
  ActivityIndicator,
  Share,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize } from "@/constants/Colors";
import { REMEDIES_DATA } from "../../src/data/remediesData";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { aiChatService } from "../../src/services/aiChatService";
import {
  MessageActions,
  SuggestedFollowUps,
  ConfidenceIndicator,
  VoiceInputButton,
  ContextBadge,
  ConversationStats,
} from "../../src/components/chat/ChatComponents";

const { width } = Dimensions.get("window");
const MESSAGES_STORAGE_KEY = "@ayurspace_chat_messages";
const MAX_MESSAGES = 100; // Limit stored messages

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  type?:
    | "text"
    | "suggestion"
    | "info"
    | "remedy"
    | "tip"
    | "plant"
    | "error"
    | "dosha";
  liked?: boolean;
  remedyIds?: string[];
  plantIds?: string[];
  suggestedQuestions?: string[];
  confidence?: number;
  sources?: string[];
  isStreaming?: boolean;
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
  const [isVoiceRecording, setIsVoiceRecording] = useState(false);
  const [useStreamingResponse, setUseStreamingResponse] = useState(true);
  const flatListRef = useRef<FlatList>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  // Animated dots for typing indicator
  const dot1Anim = useRef(new Animated.Value(0)).current;
  const dot2Anim = useRef(new Animated.Value(0)).current;
  const dot3Anim = useRef(new Animated.Value(0)).current;

  // Initialize AI service on mount
  useEffect(() => {
    initializeAIService();
  }, []);

  const initializeAIService = async () => {
    try {
      await aiChatService.initialize();
      console.log("AI Chat Service initialized successfully");
    } catch (error) {
      console.error("Error initializing AI service:", error);
    }
  };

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
          text: "Namaste! 🙏 I'm your enhanced Ayurveda AI assistant with advanced context awareness and production-grade features. I can help you with medicinal plants, doshas, remedies, and holistic wellness. How can I assist you today?",
          isUser: false,
          timestamp: new Date(),
          type: "info",
          confidence: 1.0,
          suggestedQuestions: [
            "Find remedies for specific conditions",
            "Learn about powerful Ayurvedic herbs",
            "Discover your dosha constitution",
            "Get personalized wellness guidance",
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
              text: "Namaste! 🙏 I'm your enhanced Ayurveda AI assistant with advanced context awareness and production-grade features. I can help you with medicinal plants, doshas, remedies, and holistic wellness. How can I assist you today?",
              isUser: false,
              timestamp: new Date(),
              type: "info",
              suggestedQuestions: [
                "Find remedies for specific conditions",
                "Learn about powerful Ayurvedic herbs",
                "Discover your dosha constitution",
                "Get personalized wellness guidance",
              ],
            };
            setMessages([welcomeMessage]);
            setShowSuggestions(true);
            try {
              await AsyncStorage.removeItem(MESSAGES_STORAGE_KEY);
              await aiChatService.clearContext();
            } catch (error) {
              console.error("Error clearing messages:", error);
            }
          },
        },
      ]
    );
  }, []);

  // Old getSmartResponse function removed - now using aiChatService

  const handleSend = useCallback(
    async (text?: string) => {
      const messageText = text || inputText.trim();
      if (!messageText) return;

      // Validate message length
      if (messageText.length > 1000) {
        Alert.alert(
          "Message Too Long",
          "Please keep your message under 1000 characters."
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

        // Get AI-powered response
        setTimeout(async () => {
          try {
            const aiResponse = await aiChatService.generateResponse(
              messageText
            );

            const responseMessage: Message = {
              id: `ai-${Date.now()}`,
              text: aiResponse.text,
              isUser: false,
              timestamp: new Date(),
              type: aiResponse.type,
              suggestedQuestions: aiResponse.suggestedFollowUps,
              remedyIds: aiResponse.context?.remedyIds,
              plantIds: aiResponse.context?.plantIds,
              confidence: aiResponse.confidence,
              sources: aiResponse.sources,
            };

            setMessages((prev) => [...prev, responseMessage]);
          } catch (error) {
            console.error("Error getting AI response:", error);
            const errorMessage: Message = {
              id: `error-${Date.now()}`,
              text: "I apologize, but I encountered an error. Please try rephrasing your question.",
              isUser: false,
              timestamp: new Date(),
              type: "error",
              suggestedQuestions: [
                "What is Ayurveda?",
                "Show me remedies",
                "Learn about herbs",
              ],
            };
            setMessages((prev) => [...prev, errorMessage]);
          } finally {
            setIsTyping(false);
          }
        }, 800 + Math.random() * 700); // Natural typing delay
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

  const handleCopyMessage = useCallback(async (text: string) => {
    try {
      await Clipboard.setStringAsync(text);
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
    if (isVoiceRecording) {
      // Stop recording
      setIsVoiceRecording(false);
      Alert.alert(
        "Voice Recording",
        "Voice input feature coming soon! This will allow you to speak your questions instead of typing.",
        [{ text: "OK" }]
      );
    } else {
      // Start recording
      setIsVoiceRecording(true);
      // In future: implement actual voice recording
      setTimeout(() => {
        setIsVoiceRecording(false);
      }, 3000);
    }
  }, [isVoiceRecording]);

  const handleShareMessage = useCallback(async (text: string) => {
    try {
      await Share.share({
        message: `Ayurveda Wisdom:\n\n${text}\n\nShared from AyurSpace App 🌿`,
      });
    } catch (error) {
      console.error("Error sharing message:", error);
    }
  }, []);

  const handleRetryMessage = useCallback(
    async (messageId: string) => {
      const messageIndex = messages.findIndex((m) => m.id === messageId);
      if (messageIndex === -1 || messageIndex === 0) return;

      const previousUserMessage = messages
        .slice(0, messageIndex)
        .reverse()
        .find((m) => m.isUser);

      if (previousUserMessage) {
        // Remove failed message
        setMessages((prev) => prev.filter((m) => m.id !== messageId));
        // Retry
        await handleSend(previousUserMessage.text);
      }
    },
    [messages, handleSend]
  );

  const handleExportConversation = useCallback(async () => {
    try {
      const exportText = aiChatService.exportConversation();
      const summary = aiChatService.getConversationSummary();

      await Share.share({
        message: `AyurSpace Conversation Export\n\nSummary: ${summary}\n\n${exportText}\n\n🌿 Exported from AyurSpace`,
      });
    } catch (error) {
      console.error("Error exporting conversation:", error);
      Alert.alert("Error", "Failed to export conversation");
    }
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
            <SuggestedFollowUps
              suggestions={item.suggestedQuestions}
              onPress={(suggestion) => handleSend(suggestion)}
            />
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
          {/* Suggested Follow-ups */}
          {!item.isUser &&
            item.suggestedQuestions &&
            item.suggestedQuestions.length > 0 && (
              <SuggestedFollowUps
                suggestions={item.suggestedQuestions}
                onPress={(suggestion) => handleSend(suggestion)}
              />
            )}
          {/* Context Badge */}
          {!item.isUser &&
            item.type &&
            ["remedy", "plant", "tip", "error"].includes(item.type) && (
              <ContextBadge
                type={
                  item.type as "remedy" | "plant" | "dosha" | "tip" | "error"
                }
                count={item.remedyIds?.length || item.plantIds?.length}
              />
            )}
          {/* Confidence Indicator */}
          {!item.isUser &&
            item.confidence !== undefined &&
            item.confidence > 0 && (
              <ConfidenceIndicator
                confidence={item.confidence}
                sources={item.sources}
              />
            )}
          {/* Message Actions */}
          {!item.isUser && (
            <MessageActions
              messageId={item.id}
              messageText={item.text}
              isLiked={item.liked}
              onLike={handleLikeMessage}
              onCopy={handleCopyMessage}
              onShare={handleShareMessage}
              onRetry={item.type === "error" ? handleRetryMessage : undefined}
              showRetry={item.type === "error"}
            />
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
              {messages.length > 2 && (
                <TouchableOpacity
                  style={styles.headerActionBtn}
                  onPress={handleExportConversation}
                >
                  <Ionicons
                    name="download-outline"
                    size={22}
                    color={Colors.sacred.tulsi}
                  />
                </TouchableOpacity>
              )}
              {messages.length > 1 && (
                <TouchableOpacity
                  style={styles.headerActionBtn}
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
                style={styles.headerActionBtn}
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
              <VoiceInputButton
                isRecording={isVoiceRecording}
                onPress={handleVoiceInput}
                disabled={isTyping}
              />
              <TextInput
                style={styles.input}
                placeholder="Ask about Ayurveda..."
                placeholderTextColor={Colors.neutral[400]}
                value={inputText}
                onChangeText={setInputText}
                multiline
                maxLength={1000}
                editable={!isTyping}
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
  headerActionBtn: {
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
  // Message action styles moved to ChatComponents.tsx
  // Suggested questions styles moved to ChatComponents.tsx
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
