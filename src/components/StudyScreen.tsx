import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ExternalLink,
  FileText,
  HelpCircle,
  Search,
  Target,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { VERIFIED_LESSONS } from '../data/lessons';
import { OPEN_QUESTIONS } from '../data/openQuestions';
import { PRACTICE_QUESTIONS } from '../data/questions';
import { OFFICIAL_SYLLABUS_34281, SYLLABUS_UNITS } from '../data/syllabus34281';
import { Topic, UserProgressState } from '../types/civics';
import { computeChapterProgress } from '../utils/storage';

interface StudyScreenProps {
  progress: UserProgressState;
  selectedTopicId: string | null;
  onSelectTopic: (topicId: string | null) => void;
  onToggleComplete: (topicId: string) => void;
  onToggleOpenQuestionReviewed: (openQuestionId: string) => void;
  onPracticeTopic: (topicId: string) => void;
  onStartChapterFinalExam: (topicId: string) => void;
}

type StudyFilter = 'included' | 'with_lesson' | 'completed' | 'all';
type ChapterTab = 'learn' | 'summary' | 'practice';

export function StudyScreen({
  progress,
  selectedTopicId,
  onSelectTopic,
  onToggleComplete,
  onToggleOpenQuestionReviewed,
  onPracticeTopic,
  onStartChapterFinalExam,
}: StudyScreenProps) {
  const [filter, setFilter] = useState<StudyFilter>('included');
  const [searchQuery, setSearchQuery] = useState('');
  const [chapterTab, setChapterTab] = useState<ChapterTab>('learn');
  const [draftAnswers, setDraftAnswers] = useState<Record<string, string>>({});
  const [structuredDrafts, setStructuredDrafts] = useState<
    Record<string, Record<string, string>>
  >({});
  const [freeformModeIds, setFreeformModeIds] = useState<Record<string, boolean>>({});
  const [visibleHints, setVisibleHints] = useState<Record<string, boolean>>({});
  const [visibleSolutions, setVisibleSolutions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setChapterTab('learn');
  }, [selectedTopicId]);

  const selectedTopic: Topic | undefined = useMemo(
    () => OFFICIAL_SYLLABUS_34281.find((t) => t.topic_id === selectedTopicId),
    [selectedTopicId]
  );

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OFFICIAL_SYLLABUS_34281.filter((topic) => {
      if (filter === 'included' && !topic.included_in_exam) return false;
      if (filter === 'with_lesson' && !VERIFIED_LESSONS[topic.topic_id]) return false;
      if (filter === 'completed' && !progress.completed_topic_ids.includes(topic.topic_id)) {
        return false;
      }
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.description.toLowerCase().includes(q) ||
        String(topic.chapter_number).includes(q)
      );
    });
  }, [filter, searchQuery, progress.completed_topic_ids]);

  if (selectedTopic) {
    const lesson = VERIFIED_LESSONS[selectedTopic.topic_id];
    const isCompleted = progress.completed_topic_ids.includes(selectedTopic.topic_id);
    const topicQuestions = PRACTICE_QUESTIONS.filter(
      (q) => q.topic_id === selectedTopic.topic_id
    );
    const topicQuestionsCount = topicQuestions.length;
    const topicOpenQuestions = OPEN_QUESTIONS.filter(
      (oq) => oq.topic_id === selectedTopic.topic_id
    );
    const chapterMetrics = computeChapterProgress(progress, selectedTopic.topic_id);

    const toggleHint = (id: string) => {
      setVisibleHints((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const toggleSolution = (id: string) => {
      setVisibleSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    return (
      <div className="space-y-5 pb-10 max-w-3xl mx-auto">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectTopic(null)}
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#0F2A4A] hover:text-sky-700 transition-colors whitespace-nowrap"
          >
            <ArrowRight className="w-4 h-4" />
            <span>חזרה לסילבוס 34281</span>
          </button>

          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>פרק הושלם</span>
            </span>
          )}
        </div>

        {/* Chapter Header */}
        <header className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-2">
          <p className="text-xs text-slate-500">
            פרק <span className="font-mono-num">{selectedTopic.chapter_number}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{selectedTopic.unit_title}</span>
            {selectedTopic.is_elective_cluster && (
              <>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>אשכול לבחירה</span>
              </>
            )}
          </p>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 text-balance">
            {selectedTopic.title}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">{selectedTopic.description}</p>
        </header>

        {/* Personal Chapter Progress Tracker (מד התקדמות אישי) */}
        <section
          className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-3"
          aria-label="מד התקדמות אישי בפרק"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#0F2A4A]">מד התקדמות אישי בפרק</h2>
            <span className="text-sm font-bold font-mono-num text-[#0F2A4A]">
              {chapterMetrics.overallMasteryPct}%
            </span>
          </div>

          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                chapterMetrics.overallMasteryPct >= 80 ? 'bg-emerald-600' : 'bg-sky-600'
              }`}
              style={{ width: `${chapterMetrics.overallMasteryPct}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2">
              <p className="text-[11px] text-slate-500">לימוד החומר</p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">
                {chapterMetrics.isLessonCompleted ? 'הושלם' : 'טרם סומן'}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2">
              <p className="text-[11px] text-slate-500">שאלות אמריקאיות</p>
              <p className="text-xs font-bold font-mono-num text-slate-900 mt-0.5">
                {chapterMetrics.mcqTotal > 0
                  ? `${chapterMetrics.mcqMasteredCount} / ${chapterMetrics.mcqTotal}`
                  : 'בהכנה'}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2">
              <p className="text-[11px] text-slate-500">שאלות פתוחות</p>
              <p className="text-xs font-bold font-mono-num text-slate-900 mt-0.5">
                {chapterMetrics.openTotal > 0
                  ? `${chapterMetrics.openReviewedCount} / ${chapterMetrics.openTotal}`
                  : '—'}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2">
              <p className="text-[11px] text-slate-500">מבחן מסכם</p>
              <p className="text-xs font-bold font-mono-num text-slate-900 mt-0.5">
                {chapterMetrics.finalExamBestScore !== null
                  ? `${chapterMetrics.finalExamBestScore} / 100`
                  : 'טרם בוצע'}
              </p>
            </div>
          </div>
        </section>

        {/* Chapter Learning Controls: לימוד החומר, סיכום, תרגול, מבחן מסכם */}
        <nav
          className="grid grid-cols-2 sm:grid-cols-4 gap-2"
          aria-label="מצבי למידה בפרק"
        >
          <button
            type="button"
            onClick={() => setChapterTab('learn')}
            aria-pressed={chapterTab === 'learn'}
            className={`min-h-[46px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 border transition-colors whitespace-nowrap ${
              chapterTab === 'learn'
                ? 'bg-[#0F2A4A] text-white border-[#0F2A4A]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>לימוד החומר</span>
          </button>

          <button
            type="button"
            onClick={() => setChapterTab('summary')}
            aria-pressed={chapterTab === 'summary'}
            className={`min-h-[46px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 border transition-colors whitespace-nowrap ${
              chapterTab === 'summary'
                ? 'bg-[#0F2A4A] text-white border-[#0F2A4A]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>סיכום</span>
          </button>

          <button
            type="button"
            onClick={() => setChapterTab('practice')}
            aria-pressed={chapterTab === 'practice'}
            className={`min-h-[46px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 border transition-colors whitespace-nowrap ${
              chapterTab === 'practice'
                ? 'bg-[#0F2A4A] text-white border-[#0F2A4A]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Target className="w-4 h-4 shrink-0" />
            <span>תרגול</span>
          </button>

          <button
            type="button"
            disabled={topicQuestionsCount === 0}
            onClick={() => onStartChapterFinalExam(selectedTopic.topic_id)}
            className={`min-h-[46px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 border transition-colors whitespace-nowrap ${
              topicQuestionsCount > 0
                ? 'bg-sky-600 hover:bg-sky-700 text-white border-sky-600'
                : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>מבחן מסכם</span>
          </button>
        </nav>

        {/* TAB 1: לימוד החומר */}
        {chapterTab === 'learn' && (
          <div className="space-y-5">
            {/* Official 34281 Subtopics Scope (√ vs X) */}
            <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
              <h2 className="text-sm font-bold text-slate-900">
                פירוט נושאי המשנה לפי מיקוד שאלון 34281
              </h2>
              <ul className="divide-y divide-slate-100">
                {selectedTopic.subtopics.map((sub, idx) => (
                  <li key={idx} className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-2.5 text-sm">
                    {sub.included ? (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                        aria-label="כלול בבחינה"
                      />
                    ) : (
                      <XCircle
                        className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                        aria-label="לא נכלל בבחינה"
                      />
                    )}
                    <span className={sub.included ? 'text-slate-800' : 'text-slate-400 line-through'}>
                      {sub.title}
                      {!sub.included && (
                        <span className="no-underline inline-block mr-2 text-xs text-slate-400">
                          (לא נכלל בבחינה)
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Full Subtopic-by-Subtopic Modules (when available, e.g., Chapter 1) */}
            {lesson?.subtopic_modules && lesson.subtopic_modules.length > 0 ? (
              <div className="space-y-5">
                {lesson.subtopic_modules.map((mod) => (
                  <article
                    key={mod.subtopic_id}
                    className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4"
                  >
                    <h2 className="text-base sm:text-lg font-bold text-[#0F2A4A] leading-snug">
                      {mod.title}
                    </h2>

                    <div className="space-y-1.5">
                      <h3 className="text-xs font-bold text-sky-800">הסבר בשפה פשוטה</h3>
                      <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                        {mod.simple_explanation}
                      </p>
                    </div>

                    <div className="rounded-xl bg-sky-50/70 border border-sky-200 p-4 space-y-1.5">
                      <h3 className="text-xs font-bold text-[#0F2A4A]">
                        הגדרה מקצועית הנדרשת לבגרות
                      </h3>
                      <p className="text-sm sm:text-base text-slate-900 leading-relaxed font-medium">
                        {mod.official_definition}
                      </p>
                    </div>

                    {mod.concepts.length > 0 && (
                      <div className="space-y-2.5">
                        <h3 className="text-xs font-bold text-slate-800">
                          מושגי מפתח בתת-נושא (פשוט + הגדרה לבחינה)
                        </h3>
                        <div className="space-y-2.5">
                          {mod.concepts.map((concept) => (
                            <div
                              key={concept.term}
                              className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-1.5"
                            >
                              <p className="text-sm font-bold text-[#0F2A4A]">{concept.term}</p>
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                <span className="font-semibold text-slate-900">בשפה פשוטה: </span>
                                {concept.simple_explanation}
                              </p>
                              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                                <span className="font-semibold text-sky-900">הגדרה לבחינה: </span>
                                {concept.official_definition}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {mod.practical_examples.length > 0 && (
                      <div className="space-y-2">
                        <h3 className="text-xs font-bold text-sky-800">דוגמאות מעשיות</h3>
                        <ul className="space-y-2 text-sm text-slate-800">
                          {mod.practical_examples.map((ex, exIdx) => (
                            <li key={exIdx} className="flex items-start gap-2.5">
                              <span className="font-mono-num text-xs font-bold text-sky-700 mt-1 shrink-0">
                                0{exIdx + 1}.
                              </span>
                              <span className="leading-relaxed">{ex}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 space-y-1">
                      <h3 className="text-xs font-bold text-slate-900">סיכום ממוקד</h3>
                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                        {mod.focused_summary}
                      </p>
                    </div>
                  </article>
                ))}

                {/* Overall Chapter Deep Exam Notes + Source */}
                <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                  <h2 className="text-sm font-bold text-[#0F2A4A]">דגשים משולבים לבחינת הבגרות</h2>
                  <p className="text-sm text-slate-800 leading-relaxed">{lesson.deep_explanation}</p>
                </section>

                <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-slate-500 px-1">
                  <span>מקור לימודי מאומת: {lesson.source_title}</span>
                  <a
                    href={lesson.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-700 hover:underline font-medium"
                  >
                    <span>מסמך רשמי במשרד החינוך</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ) : lesson ? (
              /* Existing 6-Part Verified Lesson for other verified chapters */
              <article className="space-y-4">
                <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
                  <h2 className="text-sm font-bold text-sky-800">1. הסבר פשוט וברור</h2>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    {lesson.simple_explanation}
                  </p>
                </section>

                <section className="rounded-2xl bg-sky-50/70 border border-sky-200 p-5 space-y-2">
                  <h2 className="text-sm font-bold text-[#0F2A4A]">
                    2. הגדרה מקצועית הנדרשת לבגרות
                  </h2>
                  <p className="text-sm sm:text-base text-slate-900 leading-relaxed font-medium">
                    {lesson.official_definition}
                  </p>
                </section>

                <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
                  <h2 className="text-sm font-bold text-sky-800">3. דוגמה מחיי היום-יום בישראל</h2>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    {lesson.israeli_example}
                  </p>
                </section>

                <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
                  <h2 className="text-sm font-bold text-sky-800">4. הסבר מעמיק ודגשי בחינה</h2>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    {lesson.deep_explanation}
                  </p>
                </section>

                <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                  <h2 className="text-sm font-bold text-sky-800">5. נקודות חשובות לשינון</h2>
                  <ul className="space-y-2 text-sm text-slate-800">
                    {lesson.memorization_points.map((point, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="font-mono-num text-xs font-bold text-[#0F2A4A] mt-0.5 shrink-0">
                          0{index + 1}.
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl bg-slate-100 border border-slate-200 p-5 space-y-2">
                  <h2 className="text-sm font-bold text-slate-900">6. סיכום קצר</h2>
                  <p className="text-sm text-slate-800 leading-relaxed">{lesson.short_summary}</p>
                </section>

                <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-slate-500 px-1">
                  <span>מקור לימודי מאומת: {lesson.source_title}</span>
                  <a
                    href={lesson.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-700 hover:underline font-medium"
                  >
                    <span>מסמך רשמי במשרד החינוך</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ) : (
              <section className="rounded-2xl bg-slate-100 border border-slate-200 p-5 space-y-2">
                <h2 className="text-sm font-bold text-slate-900">שיעור מובנה בבנייה מדורגת</h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  אנו בונים את חומר הלימוד המלא והשאלות פרק אחר פרק על פי תוכנית הלימודים הרשמית 34281. עבור פרק זה מופיעים כאן פירוט הנושאים הרשמי ומושגי המפתח, ובהמשך יתווסף השיעור המורחב.
                </p>
              </section>
            )}

            {/* Key Terms (Simple + Official Definition) */}
            {selectedTopic.key_terms.length > 0 && (
              <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                <h2 className="text-sm font-bold text-slate-900">מושגים חשובים בפרק</h2>
                <dl className="divide-y divide-slate-100">
                  {selectedTopic.key_terms.map((kt) => (
                    <div key={kt.term} className="py-3 first:pt-0 last:pb-0 space-y-1">
                      <dt className="text-sm font-bold text-[#0F2A4A]">{kt.term}</dt>
                      {kt.simple_explanation && (
                        <dd className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          <span className="font-semibold text-slate-800">הסבר פשוט: </span>
                          {kt.simple_explanation}
                        </dd>
                      )}
                      <dd className="text-sm text-slate-800 leading-relaxed">
                        {kt.simple_explanation && (
                          <span className="font-semibold text-sky-900">הגדרה לבגרות: </span>
                        )}
                        {kt.definition}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>
        )}

        {/* TAB 2: סיכום */}
        {chapterTab === 'summary' && (
          <div className="space-y-5">
            {lesson ? (
              <>
                {lesson.subtopic_modules && lesson.subtopic_modules.length > 0 && (
                  <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
                    <h2 className="text-sm font-bold text-[#0F2A4A]">
                      סיכום ממוקד לפי תתי-נושאים
                    </h2>
                    <div className="divide-y divide-slate-100">
                      {lesson.subtopic_modules.map((mod) => (
                        <div key={mod.subtopic_id} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                          <p className="text-sm font-bold text-slate-900">{mod.title}</p>
                          <p className="text-sm text-slate-700 leading-relaxed">
                            {mod.focused_summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                <section className="rounded-2xl bg-sky-50/70 border border-sky-200 p-5 space-y-2">
                  <h2 className="text-sm font-bold text-[#0F2A4A]">סיכום מרכזי של הפרק</h2>
                  <p className="text-sm sm:text-base text-slate-900 leading-relaxed">
                    {lesson.short_summary}
                  </p>
                </section>

                <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                  <h2 className="text-sm font-bold text-sky-800">נקודות חובה לשינון לבגרות</h2>
                  <ul className="space-y-2.5 text-sm text-slate-800">
                    {lesson.memorization_points.map((point, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="font-mono-num text-xs font-bold text-[#0F2A4A] mt-0.5 shrink-0">
                          0{index + 1}.
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </>
            ) : (
              <section className="rounded-2xl bg-slate-100 border border-slate-200 p-5 space-y-2">
                <h2 className="text-sm font-bold text-slate-900">סיכום הפרק בהכנה</h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  לפרק זה עדיין לא נכתב סיכום השיעור המלא. ניתן להיעזר בינתיים בפירוט הסילבוס ובמושגים שבלשונית &quot;לימוד החומר&quot;.
                </p>
              </section>
            )}

            {selectedTopic.key_terms.length > 0 && (
              <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                <h2 className="text-sm font-bold text-slate-900">
                  מילון מושגי הפרק (הסבר פשוט + הגדרה מקצועית)
                </h2>
                <dl className="divide-y divide-slate-100">
                  {selectedTopic.key_terms.map((kt) => (
                    <div key={kt.term} className="py-3 first:pt-0 last:pb-0 space-y-1">
                      <dt className="text-sm font-bold text-[#0F2A4A]">{kt.term}</dt>
                      {kt.simple_explanation && (
                        <dd className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          <span className="font-semibold text-slate-800">בשפה פשוטה: </span>
                          {kt.simple_explanation}
                        </dd>
                      )}
                      <dd className="text-sm text-slate-800 leading-relaxed">
                        {kt.simple_explanation && (
                          <span className="font-semibold text-sky-900">הגדרה לבחינה: </span>
                        )}
                        {kt.definition}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>
        )}

        {/* TAB 3: תרגול (MCQs + Open Bagrut Questions) */}
        {chapterTab === 'practice' && (
          <div className="space-y-5">
            {/* MCQ Practice & Final Exam Card */}
            <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
              <div className="space-y-1">
                <h2 className="text-base font-bold text-[#0F2A4A]">
                  שאלות אמריקאיות (בדיקה מיידית והסבר)
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {topicQuestionsCount > 0
                    ? `בפרק זה זמינות ${topicQuestionsCount} שאלות אמריקאיות במגוון רמות קושי (קלה, בינונית, מתקדמת וברמת בגרות) עם ערבוב תשובות והסבר מפורט.`
                    : 'לפרק זה יתווספו שאלות תרגול בהמשך הבנייה המדורגת.'}
                </p>
              </div>

              {topicQuestionsCount > 0 && (
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => onPracticeTopic(selectedTopic.topic_id)}
                    className="min-h-[46px] flex-1 px-4 py-2.5 rounded-xl bg-[#0F2A4A] hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Target className="w-4 h-4" />
                    <span>תרגול כל השאלות ({topicQuestionsCount})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onStartChapterFinalExam(selectedTopic.topic_id)}
                    className="min-h-[46px] px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Award className="w-4 h-4" />
                    <span>מבחן מסכם לפרק (15 שאלות)</span>
                  </button>
                </div>
              )}
            </section>

            {/* Open Bagrut-Style Questions */}
            {topicOpenQuestions.length > 0 && (
              <section className="space-y-3">
                <div className="px-1 space-y-0.5">
                  <h2 className="text-base font-bold text-slate-900">
                    שאלות פתוחות בסגנון בחינת הבגרות ({topicOpenQuestions.length})
                  </h2>
                  <p className="text-xs text-slate-600">
                    כתוב תשובה לפי מבנה הבגרות (ציון ← הצגה ← הסבר/ביסוס), בדוק מול המחוון וסמן כמתורגל.
                  </p>
                </div>

                <div className="space-y-4">
                  {topicOpenQuestions.map((oq, idx) => {
                    const isReviewed = progress.reviewed_open_question_ids.includes(
                      oq.open_question_id
                    );
                    const hintOpen = Boolean(visibleHints[oq.open_question_id]);
                    const solutionOpen = Boolean(visibleSolutions[oq.open_question_id]);
                    const isFreeform = Boolean(freeformModeIds[oq.open_question_id]);
                    const structuredFields =
                      oq.question_type === 'שאלת ידע'
                        ? [
                            {
                              key: 'define',
                              label: '1. הצגת המושג / הכלל המרכזי',
                              placeholder: 'הגדר במדויק לפי הנדרש בבחינת הבגרות...',
                              rows: 2,
                            },
                            {
                              key: 'detail',
                              label: '2. הרחבה ופירוט מלא לפי סעיפי השאלה',
                              placeholder: 'פרט דוגמאות, תנאים או הבחנות כנדרש (2–3 משפטים)...',
                              rows: 3,
                            },
                          ]
                        : [
                            {
                              key: 'identify',
                              label: 'ציינו (שם המושג / הזכות / העיקרון)',
                              placeholder: 'ציינו במדויק את המושג...',
                              rows: 1,
                            },
                            {
                              key: 'present',
                              label: 'הציגו (הגדרה מקצועית מלאה)',
                              placeholder: 'הציגו את הגדרת המושג מתוכנית הלימודים...',
                              rows: 2,
                            },
                            {
                              key: 'quote',
                              label: 'צטטו / בססו מן הקטע (משפט מדויק בין מירכאות)',
                              placeholder: '"העתיקו משפט רלוונטי מן האירוע או מקטע המקור..."',
                              rows: 2,
                            },
                            {
                              key: 'explain',
                              label: 'הסבירו (קישור בין הציטוט/ביסוס לבין המושג)',
                              placeholder: 'הסבירו כיצד המושג בא לידי ביטוי בנתוני השאלה...',
                              rows: 2,
                            },
                          ];

                    const currentStructured = structuredDrafts[oq.open_question_id] ?? {};

                    const updateStructuredField = (fieldKey: string, val: string) => {
                      const nextFields = { ...currentStructured, [fieldKey]: val };
                      setStructuredDrafts((prev) => ({
                        ...prev,
                        [oq.open_question_id]: nextFields,
                      }));
                      const combined = structuredFields
                        .map((f) =>
                          nextFields[f.key]?.trim()
                            ? `${f.label}: ${nextFields[f.key].trim()}`
                            : ''
                        )
                        .filter(Boolean)
                        .join('\n');
                      setDraftAnswers((prev) => ({
                        ...prev,
                        [oq.open_question_id]: combined,
                      }));
                    };

                    return (
                      <article
                        key={oq.open_question_id}
                        className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs text-slate-500">
                            <span className="font-bold text-[#0F2A4A]">
                              שאלה פתוחה {idx + 1}
                            </span>
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            <span>{oq.question_type}</span>
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            <span className="font-mono-num">{oq.points} נקודות</span>
                          </span>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setFreeformModeIds((prev) => ({
                                  ...prev,
                                  [oq.open_question_id]: !prev[oq.open_question_id],
                                }))
                              }
                              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition-colors whitespace-nowrap"
                            >
                              {isFreeform ? 'עבור לתבנית בגרות מובנית' : 'עבור לכתיבה חופשית'}
                            </button>

                            {isReviewed && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                                <CheckCircle2 className="w-4 h-4" />
                                <span>תורגל</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed whitespace-pre-line">
                          {oq.question_text}
                        </p>

                        {!isFreeform ? (
                          <div className="space-y-2.5 pt-0.5">
                            {structuredFields.map((field) => (
                              <div key={field.key} className="space-y-1">
                                <label
                                  htmlFor={`${oq.open_question_id}-${field.key}`}
                                  className="block text-xs font-semibold text-slate-700"
                                >
                                  {field.label}
                                </label>
                                <textarea
                                  id={`${oq.open_question_id}-${field.key}`}
                                  rows={field.rows}
                                  value={currentStructured[field.key] ?? ''}
                                  onChange={(e) => updateStructuredField(field.key, e.target.value)}
                                  placeholder={field.placeholder}
                                  className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white"
                                />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <textarea
                            rows={4}
                            value={draftAnswers[oq.open_question_id] ?? ''}
                            onChange={(e) =>
                              setDraftAnswers((prev) => ({
                                ...prev,
                                [oq.open_question_id]: e.target.value,
                              }))
                            }
                            placeholder="כתוב כאן את התשובה שלך במבנה: ציון ← הצגה ← ציטוט/ביסוס ← הסבר..."
                            className="w-full rounded-xl bg-slate-50 border border-slate-200 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white"
                          />
                        )}

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleHint(oq.open_question_id)}
                            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                          >
                            <HelpCircle className="w-3.5 h-3.5" />
                            <span>{hintOpen ? 'הסתר הכוונה' : 'הכוונה למבנה התשובה'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleSolution(oq.open_question_id)}
                            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#0F2A4A] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>
                              {solutionOpen ? 'הסתר פתרון ומחוון' : 'הצג תשובה מלאה ומחוון'}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleOpenQuestionReviewed(oq.open_question_id)}
                            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                              isReviewed
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                                : 'bg-[#0F2A4A] text-white hover:bg-slate-800'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>{isReviewed ? 'סומן כמתורגל' : 'סמן כמתורגל'}</span>
                          </button>
                        </div>

                        {hintOpen && (
                          <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-950 leading-relaxed">
                            <span className="font-bold">הכוונה לבגרות: </span>
                            {oq.answer_structure_hint}
                          </div>
                        )}

                        {solutionOpen && (
                          <div className="rounded-xl bg-emerald-50/60 border border-emerald-200 p-4 space-y-3">
                            <div className="space-y-1">
                              <h3 className="text-xs font-bold text-emerald-950">
                                תשובה מלאה לדוגמה (במבנה ציון–הצגה–הסבר):
                              </h3>
                              <p className="text-xs sm:text-sm text-slate-900 leading-relaxed whitespace-pre-line">
                                {oq.model_answer}
                              </p>
                            </div>

                            <div className="border-t border-emerald-200/80 pt-2.5 space-y-1.5">
                              <h3 className="text-xs font-bold text-emerald-950">
                                מחוון לבדיקה עצמית (נקודות חובה בתשובה):
                              </h3>
                              <ul className="space-y-1 text-xs sm:text-sm text-slate-800">
                                {oq.rubric_points.map((rp, rpIdx) => (
                                  <li key={rpIdx} className="flex items-start gap-2">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-1" />
                                    <span className="leading-relaxed">{rp}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <p className="text-[11px] text-slate-500">{oq.source_reference}</p>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Bottom Completion Action */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onToggleComplete(selectedTopic.topic_id)}
            className={`min-h-[48px] flex-1 px-5 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
              isCompleted
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                : 'bg-[#0F2A4A] text-white hover:bg-slate-800'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>{isCompleted ? 'הושלם (לחץ לביטול סימון)' : 'הבנתי, סמן פרק כהושלם'}</span>
          </button>

          {topicQuestionsCount > 0 && (
            <button
              type="button"
              onClick={() => onPracticeTopic(selectedTopic.topic_id)}
              className="min-h-[48px] px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <Target className="w-4 h-4" />
              <span>תרגל פרק זה ({topicQuestionsCount} שאלות)</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // Syllabus List View
  return (
    <div className="space-y-5 pb-8">
      <header className="space-y-1">
        <p className="text-xs font-medium text-sky-700">סילבוס משרד החינוך · שאלון 34281</p>
        <h1 className="text-2xl font-bold text-slate-900">חומר לימוד לפי פרקים ונושאים</h1>
        <p className="text-sm text-slate-600">
          כל 32 הפרקים הרשמיים עם סימון מדויק של נושאים הכלולים בבחינה (√) ושל נושאים שהוסרו במיקוד (X).
        </p>
      </header>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="חיפוש פרק או מושג (למשל: הכרזת העצמאות, בג״ץ, שוויון)..."
            className="w-full min-h-[44px] pr-10 pl-4 py-2 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
          />
        </div>

        <div
          className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto"
          role="tablist"
          aria-label="סינון פרקי לימוד"
        >
          {(
            [
              { id: 'included', label: 'כלול לבגרות' },
              { id: 'with_lesson', label: 'שיעורים מלאים' },
              { id: 'completed', label: 'הושלמו' },
              { id: 'all', label: 'הכול' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-white text-[#0F2A4A] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Units & Chapters */}
      {filteredTopics.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-2">
          <BookOpen className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-800">לא נמצאו פרקים תואמים</p>
          <p className="text-xs text-slate-500">נסה לשנות את הסינון או לנקות את החיפוש.</p>
          <button
            type="button"
            onClick={() => {
              setFilter('included');
              setSearchQuery('');
            }}
            className="mt-2 min-h-[40px] px-4 py-2 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold hover:bg-slate-200"
          >
            הצג את כל הפרקים לבגרות
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {SYLLABUS_UNITS.map((unit) => {
            const unitTopics = filteredTopics.filter((t) => t.unit_id === unit.id);
            if (unitTopics.length === 0) return null;

            return (
              <section key={unit.id} className="space-y-2.5">
                <div className="px-1">
                  <h2 className="text-sm font-bold text-[#0F2A4A]">{unit.title}</h2>
                  <p className="text-xs text-slate-500">{unit.subtitle}</p>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200 divide-y divide-slate-100 overflow-hidden">
                  {unitTopics.map((topic) => {
                    const hasFullLesson = Boolean(VERIFIED_LESSONS[topic.topic_id]);
                    const isCompleted = progress.completed_topic_ids.includes(topic.topic_id);
                    const qCount = PRACTICE_QUESTIONS.filter(
                      (q) => q.topic_id === topic.topic_id
                    ).length;

                    return (
                      <button
                        key={topic.topic_id}
                        type="button"
                        onClick={() => onSelectTopic(topic.topic_id)}
                        className="w-full min-h-[64px] px-4 py-3.5 text-right hover:bg-slate-50/90 active:bg-slate-100 flex items-center justify-between gap-3 transition-colors"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono-num font-semibold text-[#0F2A4A]">
                              פרק {topic.chapter_number}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {topic.included_in_exam ? 'כלול בבחינה (√)' : 'מיקוד (X)'}
                            </span>
                            {hasFullLesson && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-sky-700 font-medium">שיעור מלא</span>
                              </>
                            )}
                            {qCount > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono-num">{qCount} שאלות</span>
                              </>
                            )}
                          </div>

                          <p className="text-sm sm:text-base font-semibold text-slate-900">
                            {topic.title}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {isCompleted && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                              <CheckCircle2 className="w-4 h-4" />
                              <span className="hidden sm:inline">הושלם</span>
                            </span>
                          )}
                          <ChevronLeft className="w-4 h-4 text-slate-400" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
