import { AnswerOption, Question, QuizAnswerRecord } from '../types/civics';

/**
 * Checks whether the chosen answer option matches the question's correct option
 * strictly by option ID — never by array index or display letter.
 */
export function checkAnswerById(question: Question, selectedOptionId: string): boolean {
  if (!selectedOptionId || !question.correct_option_id) return false;
  const optionExists = question.options.some((opt) => opt.id === selectedOptionId);
  if (!optionExists) return false;
  return selectedOptionId === question.correct_option_id;
}

/**
 * Returns a copy of the question with its 4 answer options randomly shuffled
 * using Fisher-Yates, preserving each option's id, text, and explanation.
 */
export function shuffleQuestionOptions(
  question: Question,
  rng: () => number = Math.random
): Question {
  const cloned: AnswerOption[] = question.options.map((opt) => ({ ...opt }));
  for (let i = cloned.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = cloned[i];
    cloned[i] = cloned[j];
    cloned[j] = tmp;
  }
  return {
    ...question,
    options: [cloned[0], cloned[1], cloned[2], cloned[3]],
  };
}

/**
 * Prepares a quiz queue by shuffling every question's answer options independently.
 */
export function prepareShuffledQueue(
  questions: Question[],
  rng: () => number = Math.random
): Question[] {
  return questions.map((q) => shuffleQuestionOptions(q, rng));
}

/**
 * Calculates final quiz score and counts from recorded answers.
 */
export function calculateQuizScore(records: QuizAnswerRecord[]) {
  const totalCount = records.length;
  const correctCount = records.filter((r) => r.is_correct).length;
  const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  return { correctCount, totalCount, score };
}
