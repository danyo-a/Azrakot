import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  Play,
  RotateCcw,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useState } from 'react';
import { PRACTICE_QUESTIONS } from '../data/questions';
import { PracticeMode, ScreenId, UserProgressState } from '../types/civics';
import { computeDashboardMetrics } from '../utils/storage';

interface DashboardScreenProps {
  progress: UserProgressState;
  onNavigate: (screen: ScreenId) => void;
  onOpenLesson: (topicId: string) => void;
  onStartPractice: (mode: PracticeMode, topicId?: string) => void;
  onResetProgress: () => void;
}

export function DashboardScreen({
  progress,
  onNavigate,
  onOpenLesson,
  onStartPractice,
  onResetProgress,
}: DashboardScreenProps) {
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const metrics = computeDashboardMetrics(progress);

  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (metrics.syllabusCompletionPct / 100) * circumference;

  const dailyTasks = [
    {
      id: 'task-lesson',
      title: metrics.nextLessonTopic
        ? `למד את פרק ${metrics.nextLessonTopic.chapter_number}: ${metrics.nextLessonTopic.title}`
        : 'כל שיעורי הליבה הושלמו',
      subtitle: 'קריאת שיעור מובנה וסימון הבנה',
      done: metrics.completedCount >= 1 && !metrics.nextLessonTopic,
      actionLabel: 'פתח שיעור',
      onClick: () => {
        if (metrics.nextLessonTopic) {
          onOpenLesson(metrics.nextLessonTopic.topic_id);
        } else {
          onNavigate('study');
        }
      },
    },
    {
      id: 'task-practice',
      title:
        metrics.uniqueAnsweredCount < 5
          ? 'פתור תרגול פתיחה של שאלות אמריקאיות'
          : 'המשך תרגול שאלות לבגרות (שאלון 34281)',
      subtitle: `${metrics.uniqueAnsweredCount} מתוך ${PRACTICE_QUESTIONS.length} שאלות נענו עד כה`,
      done: metrics.uniqueAnsweredCount >= PRACTICE_QUESTIONS.length,
      actionLabel: 'לתרגול',
      onClick: () => onStartPractice('mixed'),
    },
    ...(metrics.wrongQuestionIds.length > 0
      ? [
          {
            id: 'task-mistakes',
            title: `חזרה על ${metrics.wrongQuestionIds.length} שאלות שטעית בהן`,
            subtitle: 'תיקון טעויות לשיפור הציון לכיוון 90+',
            done: false,
            actionLabel: 'תקן עכשיו',
            onClick: () => onStartPractice('mistakes'),
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Header Greeting */}
      <section className="flex flex-col gap-1">
        <p className="text-xs font-medium text-sky-700">
          שאלון 34281 · 2 יחידות לימוד · יעד ציון: 90+
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
          שלום! מוכנים ללמוד אזרחות?
        </h1>
        <p className="text-sm text-slate-600">
          כל פרק ושאלה כאן מבוססים על הסילבוס הרשמי של משרד החינוך ונשמרים מקומית במכשיר.
        </p>
      </section>

      {/* Primary Hero Progress Anchor */}
      <section className="rounded-2xl bg-[#0F2A4A] text-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative w-22 h-22 shrink-0 flex items-center justify-center">
              <svg className="w-22 h-22 -rotate-90" viewBox="0 0 88 88" aria-hidden="true">
                <circle
                  cx="44"
                  cy="44"
                  r={radius}
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="7"
                  fill="none"
                />
                <circle
                  cx="44"
                  cy="44"
                  r={radius}
                  stroke="#38BDF8"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-300"
                />
              </svg>
              <span className="absolute text-lg font-bold font-mono-num">
                {metrics.syllabusCompletionPct}%
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-sky-200 font-medium">התקדמות בתוכנית הלימודים</p>
              <h2 className="text-lg sm:text-xl font-bold leading-snug">
                <span className="font-mono-num">{metrics.completedCount}</span> מתוך{' '}
                <span className="font-mono-num">{metrics.includedTopicsCount}</span> פרקים הושלמו
              </h2>
              <p className="text-xs sm:text-sm text-slate-200">
                {metrics.nextLessonTopic
                  ? `הפרק הבא שלך: פרק ${metrics.nextLessonTopic.chapter_number} — ${metrics.nextLessonTopic.title}`
                  : 'כל פרקי הלימוד מסומנים כהושלמו'}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (metrics.nextLessonTopic) {
                  onOpenLesson(metrics.nextLessonTopic.topic_id);
                } else {
                  onNavigate('study');
                }
              }}
              className="w-full sm:w-auto min-h-[46px] px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 active:scale-[0.99] text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>המשך ללמוד</span>
            </button>
          </div>
        </div>
      </section>

      {/* KPI Metrics Grid */}
      <section aria-label="מדדי למידה">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <p className="text-xs text-slate-500">פרקים שהושלמו</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 font-mono-num">
              {metrics.completedCount}
              <span className="text-sm font-normal text-slate-400">
                /{metrics.includedTopicsCount}
              </span>
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <p className="text-xs text-slate-500">שאלות שנענו</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 font-mono-num">
              {metrics.uniqueAnsweredCount}
              <span className="text-sm font-normal text-slate-400">
                /{metrics.totalQuestionsAvailable}
              </span>
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <p className="text-xs text-slate-500">אחוז הצלחה כללי</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 font-mono-num">
              {metrics.totalAttempts > 0 ? `${metrics.overallAccuracy}%` : '—'}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <p className="text-xs text-slate-500">ציון ממוצע בתרגול</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 font-mono-num">
              {metrics.averageScore !== null ? metrics.averageScore : '—'}
            </p>
          </div>
        </div>
      </section>

      {/* Core Working Action Buttons */}
      <section aria-label="פעולות מהירות" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => onNavigate('study')}
          className="min-h-[54px] rounded-2xl bg-white border border-slate-200 hover:border-sky-300 px-4 py-3 flex items-center justify-between text-right transition-colors"
        >
          <span className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-slate-900">חומר לימוד 34281</span>
              <span className="block text-xs text-slate-500">סילבוס מלא ושיעורים</span>
            </span>
          </span>
          <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => onStartPractice('mixed')}
          className="min-h-[54px] rounded-2xl bg-white border border-slate-200 hover:border-sky-300 px-4 py-3 flex items-center justify-between text-right transition-colors"
        >
          <span className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-slate-100 text-[#0F2A4A] flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-slate-900">תרגול שאלות</span>
              <span className="block text-xs text-slate-500">שאלות אמריקאיות עם הסבר</span>
            </span>
          </span>
          <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('bagrut')}
          className="min-h-[54px] rounded-2xl bg-white border border-slate-200 hover:border-sky-300 px-4 py-3 flex items-center justify-between text-right transition-colors"
        >
          <span className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-indigo-50 text-[#0F2A4A] flex items-center justify-center shrink-0">
              <FileCheck2 className="w-5 h-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-slate-900">בחינות בגרות 34281</span>
              <span className="block text-xs text-slate-500">4 שאלוני בגרות 2025–2026</span>
            </span>
          </span>
          <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() =>
            metrics.wrongQuestionIds.length > 0
              ? onStartPractice('mistakes')
              : onNavigate('results')
          }
          className="min-h-[54px] rounded-2xl bg-white border border-slate-200 hover:border-sky-300 px-4 py-3 flex items-center justify-between text-right transition-colors"
        >
          <span className="flex items-center gap-3">
            <span
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                metrics.wrongQuestionIds.length > 0
                  ? 'bg-rose-50 text-rose-700'
                  : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              <AlertCircle className="w-5 h-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-slate-900">
                {metrics.wrongQuestionIds.length > 0 ? 'חזרה על טעויות' : 'תוצאות וניתוח'}
              </span>
              <span className="block text-xs text-slate-500">
                {metrics.wrongQuestionIds.length > 0
                  ? `${metrics.wrongQuestionIds.length} שאלות ממתינות לתיקון`
                  : 'צפייה בהיסטוריית תרגולים'}
              </span>
            </span>
          </span>
          <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
        </button>
      </section>

      {/* Two-Column Breakdown: Daily Tasks + Strong/Weak Topics */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Today's Tasks */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">משימות לימוד להיום</h2>
            <span className="text-xs text-slate-500 font-mono-num">
              {dailyTasks.length} משימות
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {dailyTasks.map((task) => (
              <div
                key={task.id}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900">{task.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{task.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={task.onClick}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-sky-50 text-[#0F2A4A] hover:text-sky-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  {task.actionLabel}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Strong & Weak Topics */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">נושאים חזקים וטעוני שיפור</h2>
            <TrendingUp className="w-4 h-4 text-slate-400" />
          </div>

          {metrics.totalAttempts === 0 ? (
            <div className="py-4 text-sm text-slate-600 space-y-3">
              <p>
                עדיין לא פתרת שאלות תרגול. ברגע שתשלים תרגול ראשון, נציג כאן את הנושאים החזקים שלך ואת הנושאים שכדאי לחזק לקראת ציון 90+.
              </p>
              <button
                type="button"
                onClick={() => onStartPractice('mixed')}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0F2A4A] hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                התחל תרגול ראשון
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-emerald-700 mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>נושאים חזקים (75%+)</span>
                </p>
                {metrics.strongTopics.length === 0 ? (
                  <p className="text-xs text-slate-500">טרם נרשמו נושאים מעל 75% הצלחה.</p>
                ) : (
                  <ul className="space-y-2">
                    {metrics.strongTopics.map((item) => (
                      <li
                        key={item.topic.topic_id}
                        className="flex items-center justify-between text-sm"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenLesson(item.topic.topic_id)}
                          className="text-slate-800 hover:text-sky-700 text-right truncate max-w-[75%]"
                        >
                          פרק {item.topic.chapter_number}. {item.topic.title}
                        </button>
                        <span className="font-mono-num text-xs font-semibold text-emerald-700">
                          {item.accuracy}%
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100">
                <p className="text-xs font-semibold text-rose-700 mb-2 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>נושאים לחיזוק (מתחת ל-75%)</span>
                </p>
                {metrics.weakTopics.length === 0 ? (
                  <p className="text-xs text-slate-500">אין נושאים חלשים כרגע — כל הכבוד!</p>
                ) : (
                  <ul className="space-y-2">
                    {metrics.weakTopics.map((item) => (
                      <li
                        key={item.topic.topic_id}
                        className="flex items-center justify-between text-sm gap-2"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenLesson(item.topic.topic_id)}
                          className="text-slate-800 hover:text-sky-700 text-right truncate max-w-[65%]"
                        >
                          פרק {item.topic.chapter_number}. {item.topic.title}
                        </button>
                        <span className="flex items-center gap-2 shrink-0">
                          <span className="font-mono-num text-xs font-semibold text-rose-700">
                            {item.accuracy}%
                          </span>
                          <button
                            type="button"
                            onClick={() => onStartPractice('topic', item.topic.topic_id)}
                            className="text-xs font-semibold text-sky-700 hover:underline"
                          >
                            תרגל
                          </button>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Local Data Reset Footer Action */}
      <section className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
        <span>התקדמות הלמידה נשמרת אוטומטית בדפדפן במכשיר זה (ללא הרשמה).</span>
        {!showResetConfirm ? (
          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="min-h-[40px] px-3 py-1.5 rounded-lg hover:bg-slate-100 text-slate-600 font-medium inline-flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>איפוס התקדמות</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-rose-700 font-medium">למחוק את כל הנתונים?</span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setShowResetConfirm(false);
              }}
              className="min-h-[36px] px-3 py-1 rounded-lg bg-rose-600 text-white font-semibold hover:bg-rose-700"
            >
              כן, אפס
            </button>
            <button
              type="button"
              onClick={() => setShowResetConfirm(false)}
              className="min-h-[36px] px-3 py-1 rounded-lg bg-slate-200 text-slate-800 font-medium hover:bg-slate-300"
            >
              ביטול
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
