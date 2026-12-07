import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Play,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PRACTICE_QUESTIONS } from '../data/questions';
import { OFFICIAL_SYLLABUS_34281 } from '../data/syllabus34281';
import {
  DifficultyLevel,
  PracticeMode,
  Question,
  QuizAnswerRecord,
  QuizSessionResult,
  UserProgressState,
} from '../types/civics';
import { checkAnswerById, prepareShuffledQueue } from '../utils/quizEngine';
import { buildQuizSessionResult, computeDashboardMetrics } from '../utils/storage';

interface PracticeScreenProps {
  progress: UserProgressState;
  initialMode: PracticeMode | null;
  initialTopicId: string | null;
  onClearInitialParams: () => void;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onCompleteSession: (session: QuizSessionResult) => void;
  onOpenLesson: (topicId: string) => void;
}

const HEBREW_LETTERS = ['א', 'ב', 'ג', 'ד'] as const;

const DIFFICULTY_LABEL: Record<DifficultyLevel, string> = {
  easy: 'רמה קלה',
  medium: 'רמה בינונית',
  hard: 'רמה מתקדמת',
  bagrut: 'רמת בגרות',
};

export function PracticeScreen({
  progress,
  initialMode,
  initialTopicId,
  onClearInitialParams,
  onRecordAnswer,
  onCompleteSession,
  onOpenLesson,
}: PracticeScreenProps) {
  const metrics = computeDashboardMetrics(progress);

  const [activeQueue, setActiveQueue] = useState<Question[] | null>(null);
  const [activeMode, setActiveMode] = useState<PracticeMode>('mixed');
  const [activeTopicId, setActiveTopicId] = useState<string | undefined>(undefined);
  const [activeSessionTitle, setActiveSessionTitle] = useState<string>('תרגול מעורב');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [records, setRecords] = useState<QuizAnswerRecord[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const topicsWithQuestions = useMemo(() => {
    return OFFICIAL_SYLLABUS_34281.map((topic) => ({
      topic,
      questions: PRACTICE_QUESTIONS.filter((q) => q.topic_id === topic.topic_id),
    })).filter((entry) => entry.questions.length > 0);
  }, []);

  const startSession = (mode: PracticeMode, topicId?: string) => {
    let queue: Question[] = [];
    let title = 'תרגול מעורב — שאלון 34281';

    if (mode === 'topic' && topicId) {
      queue = PRACTICE_QUESTIONS.filter((q) => q.topic_id === topicId);
      const topic = OFFICIAL_SYLLABUS_34281.find((t) => t.topic_id === topicId);
      title = topic ? `פרק ${topic.chapter_number}: ${topic.title}` : 'תרגול לפי פרק';
    } else if (mode === 'final_exam' && topicId) {
      const topicQuestions = PRACTICE_QUESTIONS.filter((q) => q.topic_id === topicId);
      const topic = OFFICIAL_SYLLABUS_34281.find((t) => t.topic_id === topicId);
      title = topic
        ? `מבחן מסכם — פרק ${topic.chapter_number}: ${topic.title}`
        : 'מבחן מסכם לפרק';
      if (topicQuestions.length <= 15) {
        queue = topicQuestions;
      } else {
        const byDiff: Record<DifficultyLevel, Question[]> = {
          easy: topicQuestions.filter((q) => q.difficulty === 'easy'),
          medium: topicQuestions.filter((q) => q.difficulty === 'medium'),
          hard: topicQuestions.filter((q) => q.difficulty === 'hard'),
          bagrut: topicQuestions.filter((q) => q.difficulty === 'bagrut'),
        };
        const picked: Question[] = [
          ...byDiff.easy.slice(0, 3),
          ...byDiff.medium.slice(0, 4),
          ...byDiff.hard.slice(0, 4),
          ...byDiff.bagrut.slice(0, 4),
        ];
        const pickedIds = new Set(picked.map((q) => q.question_id));
        for (const q of topicQuestions) {
          if (picked.length >= 15) break;
          if (!pickedIds.has(q.question_id)) {
            picked.push(q);
            pickedIds.add(q.question_id);
          }
        }
        queue = picked;
      }
    } else if (mode === 'mistakes') {
      const wrongSet = new Set(metrics.wrongQuestionIds);
      queue = PRACTICE_QUESTIONS.filter((q) => wrongSet.has(q.question_id));
      title = 'חזרה על טעויות';
    } else {
      const unanswered = PRACTICE_QUESTIONS.filter((q) => !progress.question_stats[q.question_id]);
      const answered = PRACTICE_QUESTIONS.filter((q) => Boolean(progress.question_stats[q.question_id]));
      queue = [...unanswered, ...answered].slice(0, 10);
      title = 'תרגול מעורב (10 שאלות)';
    }

    if (queue.length === 0) return;

    // Shuffle options for every question independently while preserving option IDs & explanations
    const shuffledQueue = prepareShuffledQueue(queue);

    setActiveQueue(shuffledQueue);
    setActiveMode(mode);
    setActiveTopicId(topicId);
    setActiveSessionTitle(title);
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setRecords([]);
    setElapsedSeconds(0);
  };

  useEffect(() => {
    if (initialMode) {
      startSession(initialMode, initialTopicId ?? undefined);
      onClearInitialParams();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode, initialTopicId]);

  useEffect(() => {
    if (!activeQueue) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeQueue]);

  const formatDuration = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  // Active Quiz View
  if (activeQueue && activeQueue.length > 0) {
    const currentQuestion = activeQueue[currentIndex];
    const currentTopic = OFFICIAL_SYLLABUS_34281.find(
      (t) => t.topic_id === currentQuestion.topic_id
    );
    const hasAnswered = selectedOptionId !== null;
    const isCorrect = hasAnswered && checkAnswerById(currentQuestion, selectedOptionId);
    const isLast = currentIndex === activeQueue.length - 1;
    const progressPct = Math.round(((currentIndex + (hasAnswered ? 1 : 0)) / activeQueue.length) * 100);

    const handleSelectOption = (optionId: string, optionIdx: number) => {
      if (hasAnswered) return;
      const correct = checkAnswerById(currentQuestion, optionId);
      const correctPos = currentQuestion.options.findIndex(
        (opt) => opt.id === currentQuestion.correct_option_id
      );

      setSelectedOptionId(optionId);
      onRecordAnswer(currentQuestion.question_id, correct);
      setRecords((prev) => [
        ...prev,
        {
          question_id: currentQuestion.question_id,
          topic_id: currentQuestion.topic_id,
          selected_option_id: optionId,
          correct_option_id: currentQuestion.correct_option_id,
          selected_position: optionIdx,
          correct_position: correctPos,
          is_correct: correct,
          answered_at: new Date().toISOString(),
        },
      ]);
    };

    const handleNext = () => {
      if (!isLast) {
        setCurrentIndex((prev) => prev + 1);
        setSelectedOptionId(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const result = buildQuizSessionResult({
          mode: activeMode,
          topicId: activeTopicId,
          topicTitle: activeSessionTitle,
          durationSeconds: elapsedSeconds,
          records,
        });
        setActiveQueue(null);
        onCompleteSession(result);
      }
    };

    return (
      <div className="space-y-5 pb-24 max-w-3xl mx-auto">
        {/* Quiz Header Bar */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveQueue(null)}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap"
            >
              <ArrowRight className="w-4 h-4" />
              <span>צא מהתרגול</span>
            </button>

            <div className="flex items-center gap-3 text-xs text-slate-600 font-mono-num">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {formatDuration(elapsedSeconds)}
              </span>
              <span className="font-semibold text-[#0F2A4A]">
                שאלה {currentIndex + 1} / {activeQueue.length}
              </span>
            </div>
          </div>

          <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-sky-600 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            {activeMode === 'final_exam' && (
              <>
                <span className="font-bold text-sky-700">מבחן מסכם</span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span className="font-semibold text-[#0F2A4A]">
              {currentTopic ? `פרק ${currentTopic.chapter_number}: ${currentTopic.title}` : ''}
            </span>
            <span aria-hidden="true">·</span>
            <span>{DIFFICULTY_LABEL[currentQuestion.difficulty]}</span>
            <span aria-hidden="true">·</span>
            <span>
              {currentQuestion.source_type === 'official_bagrut'
                ? `בחינת בגרות רשמית (${currentQuestion.source_reference})`
                : currentQuestion.source_reference}
            </span>
          </div>

          <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
            {currentQuestion.question_text}
          </h2>

          {/* 4 Answer Options (checked strictly by option.id) */}
          <div className="space-y-2.5 pt-1" role="radiogroup" aria-label="אפשרויות תשובה">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOptionId === option.id;
              const isOptionCorrect = option.id === currentQuestion.correct_option_id;

              let buttonStyle =
                'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/40 text-slate-900';
              let letterStyle = 'bg-slate-100 text-slate-700';

              if (hasAnswered) {
                if (isOptionCorrect) {
                  buttonStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                  letterStyle = 'bg-emerald-600 text-white';
                } else if (isSelected) {
                  buttonStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                  letterStyle = 'bg-rose-600 text-white';
                } else {
                  buttonStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                  letterStyle = 'bg-slate-200 text-slate-500';
                }
              }

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => handleSelectOption(option.id, idx)}
                  className={`w-full min-h-[54px] px-4 py-3 rounded-xl border text-right flex items-start gap-3 transition-colors ${buttonStyle}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${letterStyle}`}
                  >
                    {HEBREW_LETTERS[idx]}
                  </span>
                  <span className="flex-1 text-sm sm:text-base leading-relaxed font-medium">
                    {option.text}
                  </span>
                  {hasAnswered && isOptionCorrect && (
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-600 shrink-0 mt-1"
                      aria-label="תשובה נכונה"
                    />
                  )}
                  {hasAnswered && isSelected && !isOptionCorrect && (
                    <XCircle
                      className="w-5 h-5 text-rose-600 shrink-0 mt-1"
                      aria-label="תשובה שגויה"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Detailed Explanation After Answer */}
        {hasAnswered && (
          <section
            className={`rounded-2xl border p-5 space-y-4 ${
              isCorrect
                ? 'bg-emerald-50/60 border-emerald-200'
                : 'bg-rose-50/60 border-rose-200'
            }`}
            aria-live="polite"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-700" />
                )}
                <h3
                  className={`text-base font-bold ${
                    isCorrect ? 'text-emerald-900' : 'text-rose-900'
                  }`}
                >
                  {isCorrect ? 'תשובה נכונה!' : 'תשובה שגויה'}
                </h3>
              </div>
              <span className="text-xs text-slate-600">מושג: {currentQuestion.related_term}</span>
            </div>

            <p className="text-sm text-slate-900 leading-relaxed">{currentQuestion.explanation}</p>

            {/* Why each option is right / wrong (bound by option.id) */}
            <div className="rounded-xl bg-white border border-slate-200/80 p-4 space-y-2.5">
              <p className="text-xs font-bold text-slate-700">פירוט כל האפשרויות:</p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                {currentQuestion.options.map((option, idx) => (
                  <li key={option.id} className="flex items-start gap-2">
                    <span
                      className={`font-bold shrink-0 ${
                        option.id === currentQuestion.correct_option_id
                          ? 'text-emerald-700'
                          : 'text-slate-500'
                      }`}
                    >
                      {HEBREW_LETTERS[idx]}.
                    </span>
                    <span className="leading-relaxed">{option.explanation}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => onOpenLesson(currentQuestion.topic_id)}
                className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2A4A] hover:text-sky-700"
              >
                <BookOpen className="w-4 h-4" />
                <span>פתח שיעור בנושא זה</span>
              </button>
            </div>
          </section>
        )}

        {/* Thumb-Zone Sticky Next Action */}
        {hasAnswered && (
          <div className="fixed bottom-16 md:bottom-0 inset-x-0 z-30 p-3 sm:p-4 bg-gradient-to-t from-slate-50 via-slate-50/95 to-transparent pointer-events-none">
            <div className="max-w-3xl mx-auto pointer-events-auto">
              <button
                type="button"
                onClick={handleNext}
                className="w-full h-12 rounded-xl bg-[#0F2A4A] hover:bg-slate-800 active:scale-[0.99] text-white font-semibold text-sm shadow-lg shadow-slate-900/15 flex items-center justify-center gap-2 transition-all"
              >
                <span>{isLast ? 'סיים וצפה בתוצאות' : 'לשאלה הבאה'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Practice Lobby / Mode Selection View
  return (
    <div className="space-y-6 pb-8">
      <header className="space-y-1">
        <p className="text-xs font-medium text-sky-700">
          מאגר שאלות מאומת · {PRACTICE_QUESTIONS.length} שאלות זמינות במאגר
        </p>
        <h1 className="text-2xl font-bold text-slate-900">תרגול שאלות אמריקאיות</h1>
        <p className="text-sm text-slate-600">
          לכל שאלה 4 אפשרויות מעורבבות, בדיקה מיידית, והסבר מלא מדוע התשובה הנכונה נכונה ומדוע האחרות שגויות.
        </p>
      </header>

      {/* Primary Practice Modes */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#0F2A4A] text-white p-5 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sky-300 text-xs font-medium">
              <Layers className="w-4 h-4" />
              <span>מומלץ להתחלה</span>
            </div>
            <h2 className="text-lg font-bold">תרגול מעורב מכל הפרקים</h2>
            <p className="text-sm text-slate-200">
              מקבץ של 10 שאלות ממגוון נושאי הליבה של שאלון 34281 עם דגש על שאלות שטרם פתרת.
            </p>
          </div>
          <button
            type="button"
            onClick={() => startSession('mixed')}
            className="min-h-[46px] w-full sm:w-auto px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>התחל תרגול מעורב</span>
          </button>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-rose-700 text-xs font-medium">
              <AlertCircle className="w-4 h-4" />
              <span>חיזוק ממוקד</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900">חזרה על שאלות שטעית בהן</h2>
            <p className="text-sm text-slate-600">
              {metrics.wrongQuestionIds.length > 0
                ? `יש לך כרגע ${metrics.wrongQuestionIds.length} שאלות שטעית בהן בפעם האחרונה. תרגול חוזר מעלה משמעותית את הציון.`
                : 'כרגע אין לך שאלות פתוחות עם טעות! פתור תרגול מעורב או לפי פרק כדי לבנות מאגר חזרות.'}
            </p>
          </div>

          <button
            type="button"
            disabled={metrics.wrongQuestionIds.length === 0}
            onClick={() => startSession('mistakes')}
            className={`min-h-[46px] w-full sm:w-auto px-5 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors ${
              metrics.wrongQuestionIds.length > 0
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>
              {metrics.wrongQuestionIds.length > 0
                ? `תרגל ${metrics.wrongQuestionIds.length} טעויות`
                : 'אין טעויות לחזרה'}
            </span>
          </button>
        </div>
      </section>

      {/* Practice by Chapter */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">תרגול לפי פרק</h2>
          <span className="text-xs text-slate-500">שאלות מקוריות מבוססות סילבוס 34281</span>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 divide-y divide-slate-100 overflow-hidden">
          {topicsWithQuestions.map(({ topic, questions }) => {
            const answeredInTopic = questions.filter((q) =>
              Boolean(progress.question_stats[q.question_id])
            ).length;

            return (
              <div
                key={topic.topic_id}
                className="px-4 py-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">
                    פרק <span className="font-mono-num">{topic.chapter_number}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="font-mono-num">{questions.length} שאלות</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="font-mono-num">
                      נענו {answeredInTopic}/{questions.length}
                    </span>
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 truncate">
                    {topic.title}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => startSession('topic', topic.topic_id)}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-sky-50 text-[#0F2A4A] hover:text-sky-800 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <Target className="w-3.5 h-3.5" />
                  <span>תרגל</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
