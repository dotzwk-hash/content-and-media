import type { DrillQuestion } from '../types';

export interface GradeResult {
  isCorrect: boolean;
  details: Record<string, boolean>;
}

export function gradeDrill(question: DrillQuestion, userAnswer: unknown): GradeResult {
  const details: Record<string, boolean> = {};

  switch (question.type) {
    case 'single_choice': {
      const expected = Array.isArray(question.correctAnswer)
        ? [...question.correctAnswer].sort()
        : [];
      const actual = Array.isArray(userAnswer)
        ? [...(userAnswer as string[])].filter((v) => typeof v === 'string').sort()
        : [];

      const isMatch =
        expected.length > 0 &&
        expected.length === actual.length &&
        expected.every((val, idx) => val === actual[idx]);

      expected.forEach((id) => {
        details[id] = actual.includes(id);
      });
      actual.forEach((id) => {
        if (!expected.includes(id)) {
          details[id] = false;
        }
      });

      return { isCorrect: isMatch, details };
    }

    case 'ordering': {
      const expected = Array.isArray(question.correctAnswer) ? question.correctAnswer : [];
      const actual = Array.isArray(userAnswer) ? (userAnswer as string[]) : [];

      if (expected.length === 0 || expected.length !== actual.length) {
        return { isCorrect: false, details };
      }

      let allMatch = true;
      expected.forEach((id, idx) => {
        const matched = actual[idx] === id;
        details[id] = matched;
        if (!matched) {
          allMatch = false;
        }
      });

      return { isCorrect: allMatch, details };
    }

    case 'fill_blank':
    case 'inclusion':
    case 'tree_build':
    case 'matrix_plot': {
      const expected =
        !Array.isArray(question.correctAnswer) && typeof question.correctAnswer === 'object'
          ? question.correctAnswer
          : {};
      const actual =
        userAnswer && !Array.isArray(userAnswer) && typeof userAnswer === 'object'
          ? (userAnswer as Record<string, string>)
          : {};

      const keys = Object.keys(expected);
      if (keys.length === 0) {
        return { isCorrect: false, details };
      }

      let allMatch = true;
      for (const key of keys) {
        const matched = actual[key] === expected[key];
        details[key] = matched;
        if (!matched) {
          allMatch = false;
        }
      }

      return { isCorrect: allMatch, details };
    }

    default:
      return { isCorrect: false, details };
  }
}
