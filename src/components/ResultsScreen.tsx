import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Clock,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRACTICE_QUESTIONS } from '../data/questions';
import { OFFICIAL_SYLLABUS_34281 } from '../data/syllabus34281';
import { PracticeMode, QuizSessionResult, ScreenId, UserProgressState } from '../types/civics';

interface ResultsScreenProps {
  progress: UserProgressState;
  selectedSessionId: string | null;
  onSelectSessionId: (id: string | null) => void;
  onStartPractice: (mode: PracticeMode, topicId?: string) => void;
  onOpenLesson: (topicId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

const HEBREW_LETTERS = ['א', 'ב', 'ג', 'ד'] as const;

export function ResultsScreen({
  progress,
  selectedSessionId,
  onSelectSessionId,
  onStartPractice,
  onOpenLesson,
  onNavigate,
}: ResultsScreenProps) {
  const [filterMode, setFilterMode] = useState<'mistakes' | 'all'>('mistakes');

  const activeSession: QuizSessionResult | undefined =
    progress.sessions.find((s) => s.session_id === selectedSessionId) ?? progress.sessions[0];

  useEffect(() => {
    if (activeSession) {
      const mistakesCount = activeSession.records.filter((r) => !r.is_correct).length;
      setFilterMode(mistakesCount > 0 ? 'mistakes' : 'all');
    }
  }, [activeSession]);

  if (!activeSession) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center mx-auto">
          <Target className="w-7 h-7" />
        </div>
        <h1 className="text-xl font-bold text-slate-900">עדיין אין תוצאות תרגול</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          לאחר שתסיים סשן תרגול ראשון, יוצגו כאן הציון שלך, השוואה ליעד הבגרות (90+) ופירוט מלא של כל הטעויות וההסברים.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onStartPractice('mixed')}
            className="min-h-[46px] w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0F2A4A] hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
          >
            התחל תרגול עכשיו
          </button>
          <button
            type="button"
            onClick={() => onNavigate('study')}
            className="min-h-[46px] w-full sm:w-auto px-6 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors"
          >
            עבור לחומר הלימוד
          </button>
        </div>
      </div>
    );
  }

  const mistakes = activeSession.records.filter((r) => !r.is_correct);
  const displayedRecords = filterMode === 'mistakes' ? mistakes : activeSession.records;
  const reachedTarget = activeSession.score >= 90;

  const formatDuration = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('he-IL', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  return (
    <div className="space-y-6 pb-8 max-w-4xl mx-auto">
      {/* Header & Session Picker */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-sky-700">סיכום תרגול וניתוח טעויות</p>
            <h1 className="text-2xl font-bold text-slate-900">{activeSession.topic_title}</h1>
          </div>
          <span className="text-xs text-slate-500 font-mono-num">
            {formatDate(activeSession.completed_at)}
          </span>
        </div>

        {progress.sessions.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
              תרגולים אחרונים:
            </span>
            {progress.sessions.slice(0, 6).map((sess) => {
              const isCurrent = sess.session_id === activeSession.session_id;
              return (
                <button
                  key={sess.session_id}
                  type="button"
                  onClick={() => onSelectSessionId(sess.session_id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? 'bg-[#0F2A4A] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="font-mono-num">{sess.score}</span> · {sess.topic_title}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Score Banner */}
      <section
        className={`rounded-2xl p-5 sm:p-6 border ${
          reachedTarget
            ? 'bg-emerald-50/70 border-emerald-200'
            : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div
              className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center shrink-0 ${
                reachedTarget
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#0F2A4A] text-white'
              }`}
            >
              <span className="text-2xl font-bold font-mono-num">{activeSession.score}</span>
              <span className="text-[11px] opacity-85">מתוך 100</span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {reachedTarget ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-sky-700" />
                )}
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  {reachedTarget
                    ? 'מעולה! עברת את יעד הציון (90+)'
                    : `חסרות ${90 - activeSession.score} נקודות ליעד 90`}
                </h2>
              </div>

              <p className="text-sm text-slate-700">
                ענית נכון על{' '}
                <span className="font-bold font-mono-num">{activeSession.correct_count}</span> מתוך{' '}
                <span className="font-bold font-mono-num">{activeSession.total_count}</span> שאלות
                <span className="mx-2" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-mono-num text-xs text-slate-600">
                  <Clock className="w-3.5 h-3.5" />
                  {formatDuration(activeSession.duration_seconds)}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {mistakes.length > 0 && (
              <button
                type="button"
                onClick={() => onStartPractice('mistakes')}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>תרגל את הטעויות ({mistakes.length})</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onStartPractice('mixed')}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0F2A4A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Target className="w-4 h-4" />
              <span>תרגול חדש</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter & Answers Breakdown */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900">פירוט תשובות והסברים</h2>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
            <button
              type="button"
              onClick={() => setFilterMode('mistakes')}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                filterMode === 'mistakes'
                  ? 'bg-white text-[#0F2A4A] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              טעויות בלבד ({mistakes.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                filterMode === 'all'
                  ? 'bg-white text-[#0F2A4A] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              כל השאלות ({activeSession.records.length})
            </button>
          </div>
        </div>

        {displayedRecords.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-6 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <p className="text-sm font-bold text-slate-900">לא היו טעויות בסשן זה!</p>
            <p className="text-xs text-slate-600">
              ניתן ללחוץ על "כל השאלות" כדי לעבור על כל הפתרונות וההסברים.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {displayedRecords.map((rec, index) => {
              const q = PRACTICE_QUESTIONS.find((item) => item.question_id === rec.question_id);
              if (!q) return null;
              const topic = OFFICIAL_SYLLABUS_34281.find((t) => t.topic_id === q.topic_id);
              const selectedOpt = q.options.find((o) => o.id === rec.selected_option_id);
              const correctOpt = q.options.find((o) => o.id === q.correct_option_id);
              const selectedLetter =
                typeof rec.selected_position === 'number' && HEBREW_LETTERS[rec.selected_position]
                  ? ` (${HEBREW_LETTERS[rec.selected_position]})`
                  : '';
              const correctLetter =
                typeof rec.correct_position === 'number' && HEBREW_LETTERS[rec.correct_position]
                  ? ` (${HEBREW_LETTERS[rec.correct_position]})`
                  : '';

              return (
                <article
                  key={`${rec.question_id}-${index}`}
                  className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-500">
                      {topic ? `פרק ${topic.chapter_number}: ${topic.title}` : ''}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{q.related_term}</span>
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 ${
                        rec.is_correct ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {rec.is_correct ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>נכון</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          <span>שגוי</span>
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                    {q.question_text}
                  </h3>

                  <div className="space-y-2 text-sm">
                    {!rec.is_correct && selectedOpt && (
                      <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-rose-950">
                        <span className="font-semibold">הבחירה שלך{selectedLetter}: </span>
                        <span>{selectedOpt.text}</span>
                      </div>
                    )}

                    {correctOpt && (
                      <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-emerald-950">
                        <span className="font-semibold">התשובה הנכונה{correctLetter}: </span>
                        <span>{correctOpt.text}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1">
                    {q.explanation}
                  </p>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(q.topic_id)}
                      className="min-h-[38px] inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:underline"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>חזור לשיעור בפרק זה</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
