/**
 * Advanced Chat Components
 * Production-grade UI components for enhanced chat experience
 */

import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize } from "../../constants/Colors";

// ============================================================================
// Typing Indicator Component
// ============================================================================

interface TypingIndicatorProps {
  visible: boolean;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({
  visible,
}) => {
  const dot1Anim = useRef(new Animated.Value(0)).current;
  const dot2Anim = useRef(new Animated.Value(0)).current;
  const dot3Anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      const animateDot = (anim: Animated.Value, delay: number) => {
        Animated.loop(
          Animated.sequence([
            Animated.delay(delay),
            Animated.timing(anim, {
              toValue: -8,
              duration: 400,
              easing: Easing.ease,
              useNativeDriver: true,
            }),
            Animated.timing(anim, {
              toValue: 0,
              duration: 400,
              easing: Easing.ease,
              useNativeDriver: true,
            }),
          ])
        ).start();
      };

      animateDot(dot1Anim, 0);
      animateDot(dot2Anim, 150);
      animateDot(dot3Anim, 300);
    } else {
      dot1Anim.setValue(0);
      dot2Anim.setValue(0);
      dot3Anim.setValue(0);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <View style={styles.typingContainer}>
      <View style={styles.typingAvatar}>
        <Ionicons name="leaf" size={16} color={Colors.sacred.tulsi} />
      </View>
      <View style={styles.typingBubble}>
        <Animated.View
          style={[styles.typingDot, { transform: [{ translateY: dot1Anim }] }]}
        />
        <Animated.View
          style={[styles.typingDot, { transform: [{ translateY: dot2Anim }] }]}
        />
        <Animated.View
          style={[styles.typingDot, { transform: [{ translateY: dot3Anim }] }]}
        />
      </View>
      <Text style={styles.typingText}>AI is thinking...</Text>
    </View>
  );
};

// ============================================================================
// Message Actions Component
// ============================================================================

interface MessageActionsProps {
  messageId: string;
  messageText: string;
  isLiked?: boolean;
  onLike: (id: string) => void;
  onCopy: (text: string) => void;
  onShare?: (text: string) => void;
  onRetry?: (id: string) => void;
  showRetry?: boolean;
}

export const MessageActions: React.FC<MessageActionsProps> = ({
  messageId,
  messageText,
  isLiked,
  onLike,
  onCopy,
  onShare,
  onRetry,
  showRetry,
}) => {
  return (
    <View style={styles.messageActionsContainer}>
      <TouchableOpacity
        style={styles.actionBtn}
        onPress={() => onLike(messageId)}
      >
        <Ionicons
          name={isLiked ? "heart" : "heart-outline"}
          size={18}
          color={isLiked ? Colors.sacred.kumkum : Colors.neutral[500]}
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionBtn}
        onPress={() => onCopy(messageText)}
      >
        <Ionicons name="copy-outline" size={18} color={Colors.neutral[500]} />
      </TouchableOpacity>

      {onShare && (
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => onShare(messageText)}
        >
          <Ionicons
            name="share-outline"
            size={18}
            color={Colors.neutral[500]}
          />
        </TouchableOpacity>
      )}

      {showRetry && onRetry && (
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => onRetry(messageId)}
        >
          <Ionicons
            name="refresh-outline"
            size={18}
            color={Colors.sacred.saffron}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

// ============================================================================
// Suggested Follow-ups Component
// ============================================================================

interface SuggestedFollowUpsProps {
  suggestions: string[];
  onPress: (suggestion: string) => void;
}

export const SuggestedFollowUps: React.FC<SuggestedFollowUpsProps> = ({
  suggestions,
  onPress,
}) => {
  if (suggestions.length === 0) return null;

  return (
    <View style={styles.followUpsContainer}>
      <Text style={styles.followUpsTitle}>💬 Continue conversation:</Text>
      {suggestions.map((suggestion, index) => (
        <TouchableOpacity
          key={index}
          style={styles.followUpChip}
          onPress={() => onPress(suggestion)}
          activeOpacity={0.7}
        >
          <Text style={styles.followUpText}>{suggestion}</Text>
          <Ionicons
            name="arrow-forward"
            size={14}
            color={Colors.sacred.saffron}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

// ============================================================================
// Confidence Indicator Component
// ============================================================================

interface ConfidenceIndicatorProps {
  confidence: number;
  sources?: string[];
}

export const ConfidenceIndicator: React.FC<ConfidenceIndicatorProps> = ({
  confidence,
  sources,
}) => {
  const getConfidenceColor = () => {
    if (confidence >= 0.8) return Colors.sacred.tulsi;
    if (confidence >= 0.6) return Colors.sacred.turmeric;
    return Colors.neutral[400];
  };

  const getConfidenceLabel = () => {
    if (confidence >= 0.8) return "High confidence";
    if (confidence >= 0.6) return "Moderate confidence";
    return "Low confidence";
  };

  return (
    <View style={styles.confidenceContainer}>
      <View
        style={[
          styles.confidenceDot,
          { backgroundColor: getConfidenceColor() },
        ]}
      />
      <Text style={styles.confidenceText}>{getConfidenceLabel()}</Text>
      {sources && sources.length > 0 && (
        <View style={styles.sourcesContainer}>
          <Ionicons name="book-outline" size={12} color={Colors.neutral[500]} />
          <Text style={styles.sourcesText}>{sources.length} sources</Text>
        </View>
      )}
    </View>
  );
};

// ============================================================================
// Voice Input Button Component
// ============================================================================

interface VoiceInputButtonProps {
  isRecording: boolean;
  onPress: () => void;
  disabled?: boolean;
}

export const VoiceInputButton: React.FC<VoiceInputButtonProps> = ({
  isRecording,
  onPress,
  disabled,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isRecording) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 800,
            easing: Easing.ease,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            easing: Easing.ease,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isRecording]);

  return (
    <TouchableOpacity
      style={[
        styles.voiceButton,
        isRecording && styles.voiceButtonRecording,
        disabled && styles.voiceButtonDisabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
        <MaterialCommunityIcons
          name={isRecording ? "microphone" : "microphone-outline"}
          size={24}
          color={isRecording ? Colors.white : Colors.sacred.saffron}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

// ============================================================================
// Message Streaming Component
// ============================================================================

interface MessageStreamProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

export const MessageStream: React.FC<MessageStreamProps> = ({
  text,
  speed = 30,
  onComplete,
}) => {
  const [displayedText, setDisplayedText] = React.useState("");
  const indexRef = useRef(0);

  useEffect(() => {
    indexRef.current = 0;
    setDisplayedText("");

    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayedText(text.slice(0, indexRef.current + 1));
        indexRef.current++;
      } else {
        clearInterval(interval);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text]);

  return <Text style={styles.streamText}>{displayedText}</Text>;
};

// ============================================================================
// Context Badge Component
// ============================================================================

interface ContextBadgeProps {
  type: "remedy" | "plant" | "dosha" | "tip" | "error";
  count?: number;
}

export const ContextBadge: React.FC<ContextBadgeProps> = ({ type, count }) => {
  const getIconAndColor = () => {
    switch (type) {
      case "remedy":
        return { icon: "medical", color: Colors.sacred.tulsi, label: "Remedy" };
      case "plant":
        return { icon: "leaf", color: Colors.sacred.tulsi, label: "Herb" };
      case "dosha":
        return {
          icon: "fitness",
          color: Colors.sacred.saffron,
          label: "Dosha",
        };
      case "tip":
        return { icon: "bulb", color: Colors.sacred.turmeric, label: "Tip" };
      case "error":
        return {
          icon: "alert-circle",
          color: Colors.sacred.kumkum,
          label: "Error",
        };
    }
  };

  const { icon, color, label } = getIconAndColor();

  return (
    <View style={[styles.contextBadge, { backgroundColor: color + "20" }]}>
      <Ionicons name={icon as any} size={14} color={color} />
      <Text style={[styles.contextBadgeText, { color }]}>{label}</Text>
      {count !== undefined && count > 0 && (
        <View style={[styles.contextBadgeCount, { backgroundColor: color }]}>
          <Text style={styles.contextBadgeCountText}>{count}</Text>
        </View>
      )}
    </View>
  );
};

// ============================================================================
// Conversation Stats Component
// ============================================================================

interface ConversationStatsProps {
  messageCount: number;
  topicsDiscussed: string[];
  timestamp: Date;
}

export const ConversationStats: React.FC<ConversationStatsProps> = ({
  messageCount,
  topicsDiscussed,
  timestamp,
}) => {
  return (
    <View style={styles.statsContainer}>
      <View style={styles.statItem}>
        <Ionicons name="chatbubbles" size={16} color={Colors.neutral[500]} />
        <Text style={styles.statText}>{messageCount} messages</Text>
      </View>
      <View style={styles.statItem}>
        <Ionicons name="pricetags" size={16} color={Colors.neutral[500]} />
        <Text style={styles.statText}>{topicsDiscussed.length} topics</Text>
      </View>
      <View style={styles.statItem}>
        <Ionicons name="time" size={16} color={Colors.neutral[500]} />
        <Text style={styles.statText}>{timestamp.toLocaleDateString()}</Text>
      </View>
    </View>
  );
};

// ============================================================================
// Empty State Component
// ============================================================================

interface EmptyStateProps {
  onQuickStart: (action: string) => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onQuickStart }) => {
  const quickActions = [
    { icon: "medical", label: "Find Remedies", action: "remedies" },
    { icon: "leaf", label: "Explore Herbs", action: "herbs" },
    { icon: "fitness", label: "Learn Doshas", action: "doshas" },
    { icon: "sunny", label: "Wellness Tips", action: "wellness" },
  ];

  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyStateIcon}>
        <Ionicons name="sparkles" size={48} color={Colors.sacred.saffron} />
      </View>
      <Text style={styles.emptyStateTitle}>Welcome to Ayurveda AI</Text>
      <Text style={styles.emptyStateSubtitle}>
        Your personal guide to holistic wellness, herbal remedies, and Ayurvedic
        wisdom
      </Text>
      <View style={styles.quickActionsGrid}>
        {quickActions.map((action, index) => (
          <TouchableOpacity
            key={index}
            style={styles.quickActionCard}
            onPress={() => onQuickStart(action.action)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={action.icon as any}
              size={32}
              color={Colors.sacred.saffron}
            />
            <Text style={styles.quickActionLabel}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// ============================================================================
// Styles
// ============================================================================

const styles = StyleSheet.create({
  // Typing Indicator
  typingContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    marginBottom: Spacing.xs,
  },
  typingAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.sacred.tulsi + "20",
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.xs,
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
  typingText: {
    fontSize: 12,
    color: Colors.neutral[500],
    marginLeft: Spacing.sm,
    fontStyle: "italic",
  },

  // Message Actions
  messageActionsContainer: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.xs,
    marginLeft: Spacing.sm,
  },
  actionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.neutral[100],
    alignItems: "center",
    justifyContent: "center",
  },

  // Follow-ups
  followUpsContainer: {
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },
  followUpsTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.neutral[700],
    marginBottom: Spacing.xs,
  },
  followUpChip: {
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
  followUpText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.sacred.saffron,
  },

  // Confidence
  confidenceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.xs,
    gap: Spacing.xs,
  },
  confidenceDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  confidenceText: {
    fontSize: 11,
    color: Colors.neutral[500],
    fontStyle: "italic",
  },
  sourcesContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: Spacing.sm,
    gap: 4,
  },
  sourcesText: {
    fontSize: 11,
    color: Colors.neutral[500],
  },

  // Voice Input
  voiceButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: Colors.sacred.saffron + "40",
  },
  voiceButtonRecording: {
    backgroundColor: Colors.sacred.kumkum,
    borderColor: Colors.sacred.kumkum,
  },
  voiceButtonDisabled: {
    opacity: 0.5,
  },

  // Message Stream
  streamText: {
    fontSize: FontSize.md,
    color: Colors.neutral[900],
    lineHeight: 20,
  },

  // Context Badge
  contextBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
    alignSelf: "flex-start",
    marginBottom: Spacing.xs,
  },
  contextBadgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  contextBadgeCount: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  contextBadgeCountText: {
    fontSize: 10,
    fontWeight: "700",
    color: Colors.white,
  },

  // Stats
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: Spacing.md,
    backgroundColor: Colors.neutral[50],
    borderRadius: 12,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statText: {
    fontSize: 12,
    color: Colors.neutral[600],
  },

  // Empty State
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  emptyStateIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.sacred.saffron + "15",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },
  emptyStateTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  emptyStateSubtitle: {
    fontSize: 15,
    color: Colors.neutral[600],
    textAlign: "center",
    marginBottom: Spacing.xl,
    lineHeight: 22,
  },
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: Spacing.md,
  },
  quickActionCard: {
    width: 150,
    padding: Spacing.lg,
    backgroundColor: Colors.white,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral[900],
    marginTop: Spacing.sm,
    textAlign: "center",
  },
});
