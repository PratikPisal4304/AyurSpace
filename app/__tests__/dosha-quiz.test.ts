/**
 * Dosha Quiz Retake Functionality Tests
 */

import {
  calculateDoshaScore,
  determineDoshaProfile,
  DOSHA_QUIZ_QUESTIONS,
} from "../../src/data/doshaQuizData";

describe("Dosha Quiz Data", () => {
  test("should have 28 questions", () => {
    expect(DOSHA_QUIZ_QUESTIONS).toHaveLength(28);
  });

  test("each question should have required properties", () => {
    DOSHA_QUIZ_QUESTIONS.forEach((question) => {
      expect(question).toHaveProperty("id");
      expect(question).toHaveProperty("question");
      expect(question).toHaveProperty("questionHi");
      expect(question).toHaveProperty("questionMr");
      expect(question).toHaveProperty("category");
      expect(question).toHaveProperty("options");
      expect(question.options).toHaveLength(3);
    });
  });

  test("each option should have dosha and score properties", () => {
    DOSHA_QUIZ_QUESTIONS.forEach((question) => {
      question.options.forEach((option) => {
        expect(option).toHaveProperty("dosha");
        expect(option).toHaveProperty("score");
        expect(option).toHaveProperty("text");
        expect(option).toHaveProperty("textHi");
        expect(option).toHaveProperty("textMr");
        expect(["vata", "pitta", "kapha"]).toContain(option.dosha);
        expect(typeof option.score).toBe("number");
      });
    });
  });
});

describe("calculateDoshaScore", () => {
  test("should calculate correct scores for all vata answers", () => {
    const answers: Record<string, number> = {};
    DOSHA_QUIZ_QUESTIONS.forEach((q, index) => {
      answers[q.id] = 0; // First option (typically vata-dominant)
    });

    const scores = calculateDoshaScore(answers);
    expect(scores).toHaveProperty("vata");
    expect(scores).toHaveProperty("pitta");
    expect(scores).toHaveProperty("kapha");
    expect(scores.vata).toBeGreaterThan(0);
  });

  test("should handle empty answers", () => {
    const scores = calculateDoshaScore({});
    expect(scores.vata).toBe(0);
    expect(scores.pitta).toBe(0);
    expect(scores.kapha).toBe(0);
  });

  test("should handle partial answers", () => {
    const answers = {
      [DOSHA_QUIZ_QUESTIONS[0].id]: 0,
      [DOSHA_QUIZ_QUESTIONS[1].id]: 1,
    };
    const scores = calculateDoshaScore(answers);
    expect(scores.vata + scores.pitta + scores.kapha).toBeGreaterThan(0);
  });
});

describe("determineDoshaProfile", () => {
  test("should identify single dosha dominance", () => {
    const scores = { vata: 100, pitta: 30, kapha: 20 };
    const profile = determineDoshaProfile(scores);
    expect(profile.primary).toBe("vata");
    expect(profile.constitution).toBe("single");
    expect(profile.percentage.vata).toBeGreaterThan(60);
  });

  test("should identify dual dosha", () => {
    const scores = { vata: 45, pitta: 40, kapha: 15 };
    const profile = determineDoshaProfile(scores);
    expect(profile.constitution).toBe("dual");
    expect(profile.secondary).toBeDefined();
    expect(profile.secondary).toBe("pitta");
  });

  test("should identify tri-doshic", () => {
    const scores = { vata: 35, pitta: 33, kapha: 32 };
    const profile = determineDoshaProfile(scores);
    expect(profile.constitution).toBe("tri-doshic");
    expect(profile.secondary).toBeDefined();
  });

  test("should handle all zero scores gracefully", () => {
    const scores = { vata: 0, pitta: 0, kapha: 0 };
    const profile = determineDoshaProfile(scores);
    expect(profile).toBeDefined();
    expect(profile.primary).toBeDefined();
    expect(profile.constitution).toBeDefined();
    // When all scores are 0, percentages will be NaN, but profile should still be defined
    expect(["vata", "pitta", "kapha"]).toContain(profile.primary);
  });
});

describe("Dosha Quiz Integration", () => {
  test("complete quiz flow should work", () => {
    // Simulate answering all questions
    const answers: Record<string, number> = {};
    DOSHA_QUIZ_QUESTIONS.forEach((q, index) => {
      answers[q.id] = index % 3; // Mix of answers
    });

    // Calculate scores
    const scores = calculateDoshaScore(answers);
    expect(scores.vata + scores.pitta + scores.kapha).toBeGreaterThan(0);

    // Determine profile
    const profile = determineDoshaProfile(scores);
    expect(profile).toBeDefined();
    expect(profile.primary).toBeDefined();
    expect(["vata", "pitta", "kapha"]).toContain(profile.primary);
  });

  test("retake should allow resetting answers", () => {
    // First quiz
    const answers1: Record<string, number> = {};
    DOSHA_QUIZ_QUESTIONS.slice(0, 5).forEach((q) => {
      answers1[q.id] = 0;
    });
    const scores1 = calculateDoshaScore(answers1);

    // Retake (reset answers)
    const answers2: Record<string, number> = {};
    DOSHA_QUIZ_QUESTIONS.slice(0, 5).forEach((q) => {
      answers2[q.id] = 2;
    });
    const scores2 = calculateDoshaScore(answers2);

    // Scores should be different
    expect(scores1).not.toEqual(scores2);
  });
});

describe("Dosha Quiz Retake Functionality", () => {
  test("should have all quiz categories", () => {
    const categories = new Set(DOSHA_QUIZ_QUESTIONS.map((q) => q.category));
    expect(categories.size).toBeGreaterThan(0);
    expect(categories).toContain("physical");
  });

  test("should support multilingual questions", () => {
    const firstQuestion = DOSHA_QUIZ_QUESTIONS[0];
    expect(firstQuestion.question).toBeDefined();
    expect(firstQuestion.questionHi).toBeDefined();
    expect(firstQuestion.questionMr).toBeDefined();
    expect(typeof firstQuestion.question).toBe("string");
    expect(typeof firstQuestion.questionHi).toBe("string");
    expect(typeof firstQuestion.questionMr).toBe("string");
  });
});
