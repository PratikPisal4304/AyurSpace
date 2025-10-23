import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, FontSize, BorderRadius } from "@/constants/Colors";

interface Question {
  id: number;
  question: string;
  questionHindi: string;
  options: {
    text: string;
    dosha: "vata" | "pitta" | "kapha";
  }[];
}

interface DoshaQuizProps {
  visible: boolean;
  onClose: () => void;
  onComplete: (result: { primary: string; secondary: string }) => void;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "What is your body frame like?",
    questionHindi: "आपका शरीर का आकार कैसा है?",
    options: [
      { text: "Thin, light build", dosha: "vata" },
      { text: "Medium, athletic build", dosha: "pitta" },
      { text: "Heavy, solid build", dosha: "kapha" },
    ],
  },
  {
    id: 2,
    question: "How is your skin?",
    questionHindi: "आपकी त्वचा कैसी है?",
    options: [
      { text: "Dry, rough, cool", dosha: "vata" },
      { text: "Warm, oily, prone to rashes", dosha: "pitta" },
      { text: "Thick, oily, smooth", dosha: "kapha" },
    ],
  },
  {
    id: 3,
    question: "How is your appetite?",
    questionHindi: "आपकी भूख कैसी है?",
    options: [
      { text: "Variable, irregular", dosha: "vata" },
      { text: "Strong, sharp", dosha: "pitta" },
      { text: "Steady, can skip meals", dosha: "kapha" },
    ],
  },
  {
    id: 4,
    question: "How do you handle stress?",
    questionHindi: "आप तनाव को कैसे संभालते हैं?",
    options: [
      { text: "Anxious, worried", dosha: "vata" },
      { text: "Irritable, angry", dosha: "pitta" },
      { text: "Calm, withdrawn", dosha: "kapha" },
    ],
  },
  {
    id: 5,
    question: "How is your sleep?",
    questionHindi: "आपकी नींद कैसी है?",
    options: [
      { text: "Light, interrupted", dosha: "vata" },
      { text: "Moderate, short", dosha: "pitta" },
      { text: "Heavy, long", dosha: "kapha" },
    ],
  },
];

export const DoshaQuiz: React.FC<DoshaQuizProps> = ({
  visible,
  onClose,
  onComplete,
}) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<
    Record<number, "vata" | "pitta" | "kapha">
  >({});
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (dosha: "vata" | "pitta" | "kapha") => {
    const newAnswers = { ...answers, [currentQuestion]: dosha };
    setAnswers(newAnswers);

    if (currentQuestion < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 300);
    } else {
      // Calculate result
      const scores = { vata: 0, pitta: 0, kapha: 0 };
      Object.values(newAnswers).forEach((answer) => {
        scores[answer]++;
      });

      const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
      const result = {
        primary: sorted[0][0].charAt(0).toUpperCase() + sorted[0][0].slice(1),
        secondary: sorted[1][0].charAt(0).toUpperCase() + sorted[1][0].slice(1),
      };

      setShowResult(true);
      setTimeout(() => {
        onComplete(result);
        resetQuiz();
      }, 3000);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
  };

  const handleClose = () => {
    resetQuiz();
    onClose();
  };

  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;
  const question = QUESTIONS[currentQuestion];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Dosha Assessment</Text>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Ionicons name="close" size={28} color={Colors.neutral[700]} />
          </TouchableOpacity>
        </View>

        {!showResult ? (
          <>
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View
                  style={[styles.progressFill, { width: `${progress}%` }]}
                />
              </View>
              <Text style={styles.progressText}>
                Question {currentQuestion + 1} of {QUESTIONS.length}
              </Text>
            </View>

            <ScrollView
              style={styles.content}
              contentContainerStyle={styles.contentContainer}
            >
              <View style={styles.questionCard}>
                <Ionicons
                  name="fitness"
                  size={48}
                  color={Colors.sacred.saffron}
                  style={styles.questionIcon}
                />
                <Text style={styles.questionText}>{question.question}</Text>
                <Text style={styles.questionTextHindi}>
                  {question.questionHindi}
                </Text>
              </View>

              <View style={styles.optionsContainer}>
                {question.options.map((option, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.optionButton,
                      answers[currentQuestion] === option.dosha &&
                        styles.optionButtonSelected,
                    ]}
                    onPress={() => handleAnswer(option.dosha)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        answers[currentQuestion] === option.dosha &&
                          styles.optionTextSelected,
                      ]}
                    >
                      {option.text}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </>
        ) : (
          <View style={styles.resultContainer}>
            <Ionicons
              name="checkmark-circle"
              size={80}
              color={Colors.sacred.tulsi}
            />
            <Text style={styles.resultTitle}>Assessment Complete!</Text>
            <Text style={styles.resultSubtitle}>
              Calculating your dosha type...
            </Text>
          </View>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.lotus,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.neutral[900],
  },
  closeButton: {
    padding: Spacing.xs,
  },
  progressContainer: {
    padding: Spacing.lg,
    backgroundColor: Colors.white,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.neutral[100],
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: Spacing.sm,
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.sacred.saffron,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 14,
    color: Colors.neutral[600],
    textAlign: "center",
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: Spacing.lg,
  },
  questionCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: "center",
    marginBottom: Spacing.xl,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  questionIcon: {
    marginBottom: Spacing.lg,
  },
  questionText: {
    fontSize: 20,
    fontWeight: "600",
    color: Colors.neutral[900],
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  questionTextHindi: {
    fontSize: 16,
    color: Colors.neutral[600],
    textAlign: "center",
  },
  optionsContainer: {
    gap: Spacing.md,
  },
  optionButton: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    borderWidth: 2,
    borderColor: Colors.neutral[200],
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  optionButtonSelected: {
    borderColor: Colors.sacred.saffron,
    backgroundColor: Colors.sacred.saffron + "10",
  },
  optionText: {
    fontSize: 16,
    color: Colors.neutral[700],
    textAlign: "center",
  },
  optionTextSelected: {
    color: Colors.sacred.saffron,
    fontWeight: "600",
  },
  resultContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.xl,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.neutral[900],
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  resultSubtitle: {
    fontSize: 16,
    color: Colors.neutral[600],
    textAlign: "center",
  },
});
