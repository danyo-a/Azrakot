import { VERIFIED_LESSONS } from '../data/lessons';
import { OPEN_QUESTIONS } from '../data/openQuestions';
import { PRACTICE_QUESTIONS } from '../data/questions';
import { OFFICIAL_SYLLABUS_34281 } from '../data/syllabus34281';
import {
  PracticeMode,
  QuizAnswerRecord,
  QuizSessionResult,
  Topic,
  UserProgressState,
} from '../types/civics';
import { calculateQuizScore } from './quizEngine';

const STORAGE_KEY = 'civics_master_mvp_progress_v1';

export const INITIAL_PROGRESS_STATE: UserProgressState = {
  completed_topic_ids: [],
  reviewed_open_question_ids: [],
  question_stats: {},
  sessions: [],
  last_active_topic_id: null,
  bagrut_progress: {},
};

export function loadProgress(): UserProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS_STATE;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const rawSessions = Array.isArray(parsed.sessions) ? parsed.sessions : [];
    const normalizedSessions = rawSessions.map((sess) => ({
      ...sess,
      records: Array.isArray(sess.records)
        ? sess.records.map((rec) => {
            const legacyRec = rec as QuizAnswerRecord & {
              selected_answer?: number;
              correct_answer?: number;
            };
            if (legacyRec.selected_option_id && legacyRec.correct_option_id) {
              return legacyRec;
            }
            const q = PRACTICE_QUESTIONS.find((item) => item.question_id === legacyRec.question_id);
            const fallbackCorrectId = q?.correct_option_id ?? '';
            const fallbackSelectedId =
              typeof legacyRec.selected_answer === 'number' && q
                ? q.options[legacyRec.selected_answer]?.id ?? ''
                : '';
            return {
              question_id: legacyRec.question_id,
              topic_id: legacyRec.topic_id,
              selected_option_id: fallbackSelectedId,
              correct_option_id: fallbackCorrectId,
              selected_position: legacyRec.selected_answer,
              correct_position: legacyRec.correct_answer,
              is_correct: Boolean(legacyRec.is_correct),
              answered_at: legacyRec.answered_at,
            };
          })
        : [],
    }));
    return {
      completed_topic_ids: Array.isArray(parsed.completed_topic_ids) ? parsed.completed_topic_ids : [],
      reviewed_open_question_ids: Array.isArray(parsed.reviewed_open_question_ids)
        ? parsed.reviewed_open_question_ids
        : [],
      question_stats: parsed.question_stats && typeof parsed.question_stats === 'object' ? parsed.question_stats : {},
      sessions: normalizedSessions,
      last_active_topic_id: typeof parsed.last_active_topic_id === 'string' ? parsed.last_active_topic_id : null,
      bagrut_progress:
        parsed.bagrut_progress && typeof parsed.bagrut_progress === 'object'
          ? parsed.bagrut_progress
          : {},
    };
  } catch {
    return INITIAL_PROGRESS_STATE;
  }
}

export function saveProgress(state: UserProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetProgress(): UserProgressState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return INITIAL_PROGRESS_STATE;
}

export function getIncludedTopics(): Topic[] {
  return OFFICIAL_SYLLABUS_34281.filter((t) => t.included_in_exam);
}

export function getTopicsWithFullLessons(): Topic[] {
  return OFFICIAL_SYLLABUS_34281.filter((t) => Boolean(VERIFIED_LESSONS[t.topic_id]));
}

export function getTopicById(topicId: string): Topic | undefined {
  return OFFICIAL_SYLLABUS_34281.find((t) => t.topic_id === topicId);
}

export function recordQuestionAttempt(
  state: UserProgressState,
  questionId: string,
  isCorrect: boolean
): UserProgressState {
  const prev = state.question_stats[questionId] ?? {
    attempts: 0,
    correct: 0,
    wrong: 0,
    last_wrong: false,
    last_attempted_at: '',
  };

  return {
    ...state,
    question_stats: {
      ...state.question_stats,
      [questionId]: {
        attempts: prev.attempts + 1,
        correct: prev.correct + (isCorrect ? 1 : 0),
        wrong: prev.wrong + (isCorrect ? 0 : 1),
        last_wrong: !isCorrect,
        last_attempted_at: new Date().toISOString(),
      },
    },
  };
}

export function saveQuizSession(
  state: UserProgressState,
  session: QuizSessionResult
): UserProgressState {
  return {
    ...state,
    sessions: [session, ...state.sessions].slice(0, 25),
  };
}

export function computeDashboardMetrics(state: UserProgressState) {
  const includedTopics = getIncludedTopics();
  const completedCount = state.completed_topic_ids.filter((id) =>
    includedTopics.some((t) => t.topic_id === id)
  ).length;
  const syllabusCompletionPct =
    includedTopics.length > 0 ? Math.round((completedCount / includedTopics.length) * 100) : 0;

  let totalAttempts = 0;
  let totalCorrect = 0;
  const wrongQuestionIds: string[] = [];

  for (const q of PRACTICE_QUESTIONS) {
    const stat = state.question_stats[q.question_id];
    if (stat) {
      totalAttempts += stat.attempts;
      totalCorrect += stat.correct;
      if (stat.last_wrong) {
        wrongQuestionIds.push(q.question_id);
      }
    }
  }

  const uniqueAnsweredCount = Object.keys(state.question_stats).length;
  const overallAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
  const averageScore =
    state.sessions.length > 0
      ? Math.round(state.sessions.reduce((acc, s) => acc + s.score, 0) / state.sessions.length)
      : null;

  // Compute topic-level accuracy for strong vs weak topics
  const topicPerformance = includedTopics
    .map((topic) => {
      const topicQuestions = PRACTICE_QUESTIONS.filter((q) => q.topic_id === topic.topic_id);
      let attempts = 0;
      let correct = 0;
      topicQuestions.forEach((q) => {
        const s = state.question_stats[q.question_id];
        if (s) {
          attempts += s.attempts;
          correct += s.correct;
        }
      });
      return {
        topic,
        attempts,
        correct,
        accuracy: attempts > 0 ? Math.round((correct / attempts) * 100) : null,
      };
    })
    .filter((item) => item.attempts > 0);

  const strongTopics = topicPerformance.filter((t) => (t.accuracy ?? 0) >= 75);
  const weakTopics = topicPerformance.filter((t) => (t.accuracy ?? 0) < 75);

  // Recommend next uncompleted lesson (preferring chapters with full 6-part lessons first)
  const fullLessonTopics = getTopicsWithFullLessons();
  const nextLessonTopic =
    fullLessonTopics.find((t) => !state.completed_topic_ids.includes(t.topic_id)) ??
    includedTopics.find((t) => !state.completed_topic_ids.includes(t.topic_id)) ??
    fullLessonTopics[0];

  return {
    includedTopicsCount: includedTopics.length,
    completedCount,
    syllabusCompletionPct,
    totalAttempts,
    uniqueAnsweredCount,
    totalQuestionsAvailable: PRACTICE_QUESTIONS.length,
    overallAccuracy,
    averageScore,
    wrongQuestionIds,
    strongTopics,
    weakTopics,
    nextLessonTopic,
  };
}

export function computeChapterProgress(state: UserProgressState, topicId: string) {
  const isLessonCompleted = state.completed_topic_ids.includes(topicId);
  const topicMcqs = PRACTICE_QUESTIONS.filter((q) => q.topic_id === topicId);
  const mcqTotal = topicMcqs.length;
  let mcqAnsweredCount = 0;
  let mcqMasteredCount = 0;

  for (const q of topicMcqs) {
    const stat = state.question_stats[q.question_id];
    if (stat && stat.attempts > 0) {
      mcqAnsweredCount += 1;
      if (stat.correct > 0 && !stat.last_wrong) {
        mcqMasteredCount += 1;
      }
    }
  }

  const topicOpen = OPEN_QUESTIONS.filter((oq) => oq.topic_id === topicId);
  const openTotal = topicOpen.length;
  const openReviewedCount = topicOpen.filter((oq) =>
    state.reviewed_open_question_ids.includes(oq.open_question_id)
  ).length;

  const finalExamSessions = state.sessions.filter(
    (s) => s.mode === 'final_exam' && s.topic_id === topicId
  );
  const finalExamBestScore =
    finalExamSessions.length > 0
      ? Math.max(...finalExamSessions.map((s) => s.score))
      : null;

  let overallMasteryPct = 0;
  if (mcqTotal > 0 && openTotal > 0) {
    const lessonPart = isLessonCompleted ? 25 : 0;
    const mcqPart = (mcqMasteredCount / mcqTotal) * 40;
    const openPart = (openReviewedCount / openTotal) * 15;
    const examPart = finalExamBestScore !== null ? (finalExamBestScore / 100) * 20 : 0;
    overallMasteryPct = Math.round(lessonPart + mcqPart + openPart + examPart);
  } else if (mcqTotal > 0) {
    const lessonPart = isLessonCompleted ? 30 : 0;
    const mcqPart = (mcqMasteredCount / mcqTotal) * 50;
    const examPart = finalExamBestScore !== null ? (finalExamBestScore / 100) * 20 : 0;
    overallMasteryPct = Math.round(lessonPart + mcqPart + examPart);
  } else {
    overallMasteryPct = isLessonCompleted ? 100 : 0;
  }

  return {
    isLessonCompleted,
    mcqTotal,
    mcqAnsweredCount,
    mcqMasteredCount,
    openTotal,
    openReviewedCount,
    finalExamBestScore,
    overallMasteryPct,
  };
}

export function buildQuizSessionResult(params: {
  mode: PracticeMode;
  topicId?: string;
  topicTitle: string;
  durationSeconds: number;
  records: QuizAnswerRecord[];
}): QuizSessionResult {
  const { correctCount, totalCount, score } = calculateQuizScore(params.records);

  return {
    session_id: `sess-${Date.now()}`,
    mode: params.mode,
    topic_id: params.topicId,
    topic_title: params.topicTitle,
    completed_at: new Date().toISOString(),
    duration_seconds: Math.max(1, params.durationSeconds),
    score,
    correct_count: correctCount,
    total_count: totalCount,
    records: params.records,
  };
}
