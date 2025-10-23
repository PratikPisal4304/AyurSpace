import React, { useState, useRef } from "react";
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
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize } from "@/constants/Colors";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  type?: "text" | "suggestion" | "info";
  category?: string;
  liked?: boolean;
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
  "What is Ayurveda?",
  "Benefits of Tulsi",
  "Find my Dosha type",
  "Natural immunity boosters",
  "Stress relief remedies",
];

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Namaste! 🙏 I'm your Ayurveda AI assistant. I can help you with medicinal plants, doshas, remedies, and holistic wellness.",
      isUser: false,
      timestamp: new Date(),
      type: "info",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<ChatCategory>("All");
  const [showHistory, setShowHistory] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const handleSend = (text?: string) => {
    const messageText = text || inputText.trim();
    if (messageText) {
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

      // Simulate AI response
      setTimeout(() => {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: "Based on your query, I can provide insights about Ayurvedic remedies, dosha balance, and natural healing practices. How can I assist you further?",
          isUser: false,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiResponse]);
        setIsTyping(false);
      }, 1500);
    }
  };

  const handleSuggestionPress = (suggestion: string) => {
    handleSend(suggestion);
  };

  const handleCopyMessage = (text: string) => {
    Clipboard.setString(text);
    Alert.alert("Copied", "Message copied to clipboard");
  };

  const handleLikeMessage = (messageId: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, liked: !msg.liked } : msg
      )
    );
  };

  const handleVoiceInput = () => {
    Alert.alert("Voice Input", "Voice input feature coming soon!");
  };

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
          {/* Message Actions */}
          {!item.isUser &&
            (item.type === "text" || item.type === undefined) && (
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
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons
            name="chatbubbles"
            size={28}
            color={Colors.sacred.saffron}
          />
          <Text style={styles.headerTitle}>Ayurveda AI Chat</Text>
        </View>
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
                  selectedCategory === category && styles.categoryTextActive,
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
                  <Text style={styles.historyItemPreview}>{conv.preview}</Text>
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
            <Text style={styles.suggestionsTitle}>Try asking about:</Text>
            {QUICK_SUGGESTIONS.map((suggestion, index) => (
              <TouchableOpacity
                key={index}
                style={styles.suggestionButton}
                onPress={() => handleSuggestionPress(suggestion)}
              >
                <Ionicons
                  name="bulb-outline"
                  size={16}
                  color={Colors.sacred.turmeric}
                />
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {isTyping && (
          <View style={styles.typingIndicator}>
            <View style={styles.typingDot} />
            <View style={[styles.typingDot, { animationDelay: 0.2 }]} />
            <View style={[styles.typingDot, { animationDelay: 0.4 }]} />
            <Text style={styles.typingText}>AI is typing...</Text>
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
            disabled={!inputText.trim()}
          >
            <Ionicons
              name="send"
              size={24}
              color={inputText.trim() ? Colors.white : Colors.neutral[400]}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
    gap: Spacing.md,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.neutral[900],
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
    backgroundColor: Colors.neutral[50],
  },
  suggestionsTitle: {
    fontSize: FontSize.md,
    fontWeight: "600",
    color: Colors.neutral[700],
    marginBottom: Spacing.sm,
  },
  suggestionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    padding: Spacing.md,
    borderRadius: 8,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    gap: Spacing.xs,
  },
  suggestionText: {
    flex: 1,
    fontSize: 14,
    color: Colors.vata[600],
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
  typingIndicator: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
    gap: 6,
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.neutral[400],
  },
  typingText: {
    fontSize: 12,
    color: Colors.neutral[500],
    marginLeft: Spacing.xs,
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
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    flex: 1,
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
});
