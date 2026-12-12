import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck2,
  FileText,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BAGRUT_EXAMS_34281 } from '../data/bagrutExams34281';
import { OFFICIAL_SYLLABUS_34281 } from '../data/syllabus34281';
import {
  BagrutExam,
  BagrutExamProgress,
  BagrutPart,
  BagrutQuestion,
  BagrutQuestionAttempt,
  BagrutQuestionFormat,
  UserProgressState,
} from '../types/civics';

interface BagrutScreenProps {
  progress: UserProgressState;
  onUpdateBagrutProgress: (examId: string, examProgress: BagrutExamProgress) => void;
  onOpenLesson: (topicId: string) => void;
}

const FORMAT_LABELS: Record<BagrutQuestionFormat, string> = {
  event_citation: 'שאלת אירוע ומושג',
  knowledge: 'שאלת ידע',
  cluster: 'שאלת אשכול בחירה',
  source_text: 'שאלת קטע מקור',
  position_essay: 'שאלת עמדה מנומקת',
};

const EMPTY_EXAM_PROGRESS: BagrutExamProgress = {
  selected_question_ids: [],
  attempts: {},
  elapsed_seconds: 0,
};

function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function hasAttemptContent(attempt?: BagrutQuestionAttempt): boolean {
  if (!attempt) return false;
  return Object.values(attempt.fields).some((val) => val.trim().length > 0);
}

function computeQuestionSelfScore(
  question: BagrutQuestion,
  attempt?: BagrutQuestionAttempt
): number {
  if (!attempt || !Array.isArray(attempt.checked_rubric_indices)) return 0;
  const sum = attempt.checked_rubric_indices.reduce((acc, idx) => {
    const item = question.rubric[idx];
    return acc + (item ? item.points : 0);
  }, 0);
  return Math.min(question.points, sum);
}

function computeExamScores(exam: BagrutExam, examProg: BagrutExamProgress) {
  const selectedSet = new Set(examProg.selected_question_ids);
  let selectedPoints = 0;
  let selectedSelfScore = 0;
  let allQuestionsSelfScore = 0;
  let answeredCount = 0;

  for (const q of exam.questions) {
    const attempt = examProg.attempts[q.id];
    if (hasAttemptContent(attempt)) {
      answeredCount += 1;
    }
    const qScore = computeQuestionSelfScore(q, attempt);
    allQuestionsSelfScore += qScore;
    if (selectedSet.has(q.id)) {
      selectedPoints += q.points;
      selectedSelfScore += qScore;
    }
  }

  return {
    selectedPoints,
    selectedSelfScore,
    allQuestionsSelfScore,
    answeredCount,
  };
}

export function BagrutScreen({
  progress,
  onUpdateBagrutProgress,
  onOpenLesson,
}: BagrutScreenProps) {
  const [activeExamId, setActiveExamId] = useState<string | null>(null);
  const [activePartId, setActivePartId] = useState<BagrutPart['part_id']>('part1');
  const [practiceAllMode, setPracticeAllMode] = useState(false);
  const [expandedSolutions, setExpandedSolutions] = useState<Record<string, boolean>>({});
  const [quotaNotice, setQuotaNotice] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [localElapsed, setLocalElapsed] = useState(0);

  const activeExam: BagrutExam | undefined = useMemo(
    () => BAGRUT_EXAMS_34281.find((e) => e.exam_id === activeExamId),
    [activeExamId]
  );

  const activeExamProgress: BagrutExamProgress = useMemo(() => {
    if (!activeExamId) return EMPTY_EXAM_PROGRESS;
    return progress.bagrut_progress?.[activeExamId] ?? EMPTY_EXAM_PROGRESS;
  }, [activeExamId, progress.bagrut_progress]);

  // Keep a ref to latest activeExamProgress so timer sync does not overwrite fields
  const latestProgressRef = useRef(activeExamProgress);
  latestProgressRef.current = activeExamProgress;

  useEffect(() => {
    setActivePartId('part1');
    setQuotaNotice(null);
    setShowResetConfirm(false);
    setTimerRunning(false);
    setLocalElapsed(activeExamProgress.elapsed_seconds ?? 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeExamId]);

  useEffect(() => {
    if (!timerRunning || !activeExamId) return;
    const interval = window.setInterval(() => {
      setLocalElapsed((prev) => {
        const next = prev + 1;
        if (next % 5 === 0) {
          onUpdateBagrutProgress(activeExamId, {
            ...latestProgressRef.current,
            elapsed_seconds: next,
          });
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning, activeExamId, onUpdateBagrutProgress]);

  const pauseAndSaveTimer = () => {
    setTimerRunning(false);
    if (activeExamId) {
      onUpdateBagrutProgress(activeExamId, {
        ...latestProgressRef.current,
        elapsed_seconds: localElapsed,
      });
    }
  };

  const handleBackToLobby = () => {
    if (activeExamId && timerRunning) {
      onUpdateBagrutProgress(activeExamId, {
        ...latestProgressRef.current,
        elapsed_seconds: localElapsed,
      });
    }
    setTimerRunning(false);
    setActiveExamId(null);
  };

  const topicLookup = useMemo(() => {
    const map = new Map<string, { chapter_number: number; title: string }>();
    for (const topic of OFFICIAL_SYLLABUS_34281) {
      map.set(topic.topic_id, {
        chapter_number: topic.chapter_number,
        title: topic.title,
      });
    }
    return map;
  }, []);

  if (!activeExam) {
    return (
      <div className="space-y-6 pb-8">
        <header className="space-y-1.5">
          <p className="text-xs font-medium text-sky-700">
            שאלונים רשמיים של משרד החינוך · שאלון 34281 (2 יח״ל)
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
            בחינות בגרות 34281 (2025–2026)
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            כאן ניתן לפתור במלואן את 4 בחינות הבגרות האחרונות במבנה הרשמי (4 פרקים, 100 נקודות, 150 דקות), לכתוב תשובות בתבנית המובנית (ציין ← הצג ← ציטוט ← הסבר), לבדוק מול מחוון הניקוד ולהשוות לפתרונות המוצעים.
          </p>
        </header>

        {/* Official Exam Format Strip */}
        <section
          aria-label="מבנה השאלון הרשמי"
          className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5"
        >
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <h2 className="text-sm font-bold text-[#0F2A4A]">מבנה בחינת הבגרות באזרחות (34281)</h2>
            <span className="text-xs text-slate-500 font-mono-num">
              סה״כ 9 שאלות לבחירה · 100 נק׳ · 150 דק׳
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 space-y-1">
              <p className="font-bold text-slate-900">פרק ראשון · 14 נק׳</p>
              <p className="text-slate-600">2 מתוך 4 שאלות אירוע קצר (7 נק׳ כל אחת)</p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 space-y-1">
              <p className="font-bold text-slate-900">פרק שני · 34 נק׳</p>
              <p className="text-slate-600">2 מתוך 5 ידע (10 נק׳) + 1 מתוך 5 אשכול (14 נק׳)</p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 space-y-1">
              <p className="font-bold text-slate-900">פרק שלישי · 26 נק׳</p>
              <p className="text-slate-600">2 מתוך 3 שאלות על קטע מקור (13 נק׳ כל אחת)</p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 space-y-1">
              <p className="font-bold text-slate-900">פרק רביעי · 26 נק׳</p>
              <p className="text-slate-600">1 מתוך 3 אירוע (10 נק׳) + 1 מתוך 2 עמדה (16 נק׳)</p>
            </div>
          </div>
        </section>

        {/* 4 Official Exams Grid */}
        <section aria-label="רשימת שאלוני בגרות" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BAGRUT_EXAMS_34281.map((exam) => {
            const examProg = progress.bagrut_progress?.[exam.exam_id] ?? EMPTY_EXAM_PROGRESS;
            const scores = computeExamScores(exam, examProg);
            const hasStarted =
              scores.answeredCount > 0 ||
              examProg.selected_question_ids.length > 0 ||
              examProg.submitted_score !== undefined;

            return (
              <article
                key={exam.exam_id}
                className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-sky-700">
                        שאלון {exam.exam_code} · מועד {exam.date_label}
                      </p>
                      <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                        {exam.season_label}
                      </h2>
                    </div>

                    <span className="font-mono-num text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg shrink-0">
                      {exam.total_points} נק׳
                    </span>
                  </div>

                  <p className="text-xs text-slate-500">
                    שאלות 1–20 ({exam.questions.length} סעיפים ב־4 פרקים) · פתרונות מאת {exam.solution_authors}
                  </p>

                  {hasStarted ? (
                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 grid grid-cols-3 gap-2 text-center">
                      <div>
                        <p className="text-[11px] text-slate-500">נענו</p>
                        <p className="text-sm font-bold text-slate-900 font-mono-num">
                          {scores.answeredCount}/{exam.questions.length}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-500">נבחרו לבגרות</p>
                        <p className="text-sm font-bold text-slate-900 font-mono-num">
                          {scores.selectedPoints}/100
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-500">ניקוד עצמי</p>
                        <p className="text-sm font-bold text-[#0F2A4A] font-mono-num">
                          {examProg.submitted_score ?? scores.selectedSelfScore}/100
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2.5 text-xs text-slate-600">
                      {exam.exam_id.includes('2026')
                        ? 'כולל דרישת ציטוט מפורשת בקטעי האירוע ובשאלות קטע המקור (מתכונת 2026).'
                        : 'מתכונת 2025 מלאה הכוללת את כל 4 הפרקים ו־5 האשכולות.'}
                    </div>
                  )}
                </div>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveExamId(exam.exam_id)}
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0F2A4A] hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <FileCheck2 className="w-4 h-4" />
                    <span>{hasStarted ? 'המשך פתרון השאלון' : 'התחל סימולציית בגרות'}</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={exam.exam_pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>שאלון מקורי PDF</span>
                      <ExternalLink className="w-3 h-3 text-slate-500" />
                    </a>

                    <a
                      href={exam.solution_pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#0F2A4A] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>פתרון קידום PDF</span>
                      <ExternalLink className="w-3 h-3 text-sky-700" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    );
  }

  const activePart =
    activeExam.parts.find((p) => p.part_id === activePartId) ?? activeExam.parts[0];
  const remainingSeconds = Math.max(0, activeExam.duration_minutes * 60 - localElapsed);
  const scores = computeExamScores(activeExam, activeExamProgress);

  const toggleQuestionSelected = (question: BagrutQuestion) => {
    setQuotaNotice(null);
    const currentSelected = activeExamProgress.selected_question_ids;
    const isAlreadySelected = currentSelected.includes(question.id);

    if (isAlreadySelected) {
      onUpdateBagrutProgress(activeExam.exam_id, {
        ...activeExamProgress,
        selected_question_ids: currentSelected.filter((id) => id !== question.id),
      });
      return;
    }

    const partRule = activeExam.parts
      .flatMap((p) => p.sections)
      .find((s) => s.section_group === question.section_group);
    const requiredCount = partRule?.required_count ?? 1;

    const sectionQuestionIds = activeExam.questions
      .filter((q) => q.section_group === question.section_group)
      .map((q) => q.id);
    const selectedInSection = currentSelected.filter((id) =>
      sectionQuestionIds.includes(id)
    );

    if (selectedInSection.length >= requiredCount) {
      if (requiredCount === 1) {
        // Ergonomically replace the single choice in pick-1 sections (e.g. Cluster / Position Essay)
        const updated = [
          ...currentSelected.filter((id) => !sectionQuestionIds.includes(id)),
          question.id,
        ];
        onUpdateBagrutProgress(activeExam.exam_id, {
          ...activeExamProgress,
          selected_question_ids: updated,
        });
        return;
      }

      setQuotaNotice(
        `בסעיף "${partRule?.title ?? ''}" ניתן לבחור עד ${requiredCount} שאלות בלבד לבחינה. בטל בחירה של שאלה אחת כדי להחליף.`
      );
      return;
    }

    onUpdateBagrutProgress(activeExam.exam_id, {
      ...activeExamProgress,
      selected_question_ids: [...currentSelected, question.id],
    });
  };

  const updateQuestionField = (question: BagrutQuestion, fieldKey: string, value: string) => {
    const prevAttempt: BagrutQuestionAttempt = activeExamProgress.attempts[question.id] ?? {
      fields: {},
      checked_rubric_indices: [],
      updated_at: new Date().toISOString(),
    };

    const nextAttempt: BagrutQuestionAttempt = {
      ...prevAttempt,
      fields: {
        ...prevAttempt.fields,
        [fieldKey]: value,
      },
      updated_at: new Date().toISOString(),
    };

    // Auto-select question if user starts typing and quota has room
    let nextSelected = activeExamProgress.selected_question_ids;
    if (value.trim().length > 0 && !nextSelected.includes(question.id)) {
      const partRule = activeExam.parts
        .flatMap((p) => p.sections)
        .find((s) => s.section_group === question.section_group);
      const requiredCount = partRule?.required_count ?? 1;
      const sectionIds = activeExam.questions
        .filter((q) => q.section_group === question.section_group)
        .map((q) => q.id);
      const selectedInSection = nextSelected.filter((id) => sectionIds.includes(id));
      if (selectedInSection.length < requiredCount) {
        nextSelected = [...nextSelected, question.id];
      }
    }

    onUpdateBagrutProgress(activeExam.exam_id, {
      ...activeExamProgress,
      selected_question_ids: nextSelected,
      attempts: {
        ...activeExamProgress.attempts,
        [question.id]: nextAttempt,
      },
    });
  };

  const toggleRubricCriterion = (question: BagrutQuestion, rubricIdx: number) => {
    const prevAttempt: BagrutQuestionAttempt = activeExamProgress.attempts[question.id] ?? {
      fields: {},
      checked_rubric_indices: [],
      updated_at: new Date().toISOString(),
    };

    const exists = prevAttempt.checked_rubric_indices.includes(rubricIdx);
    const nextIndices = exists
      ? prevAttempt.checked_rubric_indices.filter((i) => i !== rubricIdx)
      : [...prevAttempt.checked_rubric_indices, rubricIdx];

    const tempAttempt: BagrutQuestionAttempt = {
      ...prevAttempt,
      checked_rubric_indices: nextIndices,
      updated_at: new Date().toISOString(),
    };
    tempAttempt.self_score = computeQuestionSelfScore(question, tempAttempt);

    onUpdateBagrutProgress(activeExam.exam_id, {
      ...activeExamProgress,
      attempts: {
        ...activeExamProgress.attempts,
        [question.id]: tempAttempt,
      },
    });
  };

  const handleSaveSimulationSummary = () => {
    setTimerRunning(false);
    onUpdateBagrutProgress(activeExam.exam_id, {
      ...activeExamProgress,
      elapsed_seconds: localElapsed,
      submitted_at: new Date().toISOString(),
      submitted_score: scores.selectedSelfScore,
    });
  };

  const handleResetExam = () => {
    setTimerRunning(false);
    setLocalElapsed(0);
    setShowResetConfirm(false);
    setQuotaNotice(null);
    onUpdateBagrutProgress(activeExam.exam_id, {
      selected_question_ids: [],
      attempts: {},
      elapsed_seconds: 0,
    });
  };

  const renderQuestionCard = (question: BagrutQuestion) => {
    const isSelected = activeExamProgress.selected_question_ids.includes(question.id);
    const attempt = activeExamProgress.attempts[question.id];
    const isSolutionOpen = Boolean(expandedSolutions[question.id]);
    const selfScore = computeQuestionSelfScore(question, attempt);
    const hasAnswered = hasAttemptContent(attempt);

    return (
      <article
        key={question.id}
        className={`rounded-2xl bg-white border p-5 space-y-4 transition-colors ${
          isSelected
            ? 'border-[#0F2A4A] ring-1 ring-[#0F2A4A]/15'
            : 'border-slate-200'
        }`}
      >
        {/* Question Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="font-bold text-sm text-[#0F2A4A]">
              שאלה {question.number_label}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num font-semibold text-slate-800">
              {question.points} נקודות
            </span>
            <span aria-hidden="true">·</span>
            <span>{FORMAT_LABELS[question.format]}</span>
            {question.cluster_name && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-sky-800">{question.cluster_name}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleQuestionSelected(question)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              isSelected
                ? 'bg-[#0F2A4A] text-white hover:bg-slate-800'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {isSelected && <Check className="w-3.5 h-3.5" />}
            <span>{isSelected ? 'נבחרה לבגרות' : 'בחר שאלה לבגרות'}</span>
          </button>
        </div>

        {/* Stimulus Passage (for Event / Cluster / Position questions) */}
        {question.stimulus_text && (
          <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-4 space-y-1.5">
            {question.stimulus_title && (
              <p className="text-xs font-bold text-[#0F2A4A]">{question.stimulus_title}</p>
            )}
            <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
              {question.stimulus_text}
            </p>
          </div>
        )}

        {/* Official Question Prompt */}
        <div className="space-y-1.5">
          {question.prompt_lines.map((line, idx) => (
            <p
              key={idx}
              className="text-sm sm:text-[15px] font-medium text-slate-900 leading-relaxed"
            >
              {line}
            </p>
          ))}
        </div>

        {/* Related Syllabus Chapter Links */}
        {question.related_topic_ids.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500">חזרה לחומר הלימוד:</span>
            {question.related_topic_ids.map((topicId) => {
              const info = topicLookup.get(topicId);
              if (!info) return null;
              return (
                <button
                  key={topicId}
                  type="button"
                  onClick={() => onOpenLesson(topicId)}
                  className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-900 font-medium transition-colors"
                >
                  פרק {info.chapter_number}. {info.title}
                </button>
              );
            })}
          </div>
        )}

        {/* Structured Bagrut Answer Inputs */}
        <div className="space-y-3 pt-1">
          {question.answer_fields.map((field) => (
            <div key={field.key} className="space-y-1">
              <label
                htmlFor={`${question.id}-${field.key}`}
                className="block text-xs font-semibold text-slate-700"
              >
                {field.label}
              </label>
              <textarea
                id={`${question.id}-${field.key}`}
                rows={field.rows ?? 3}
                value={attempt?.fields[field.key] ?? ''}
                onChange={(e) => updateQuestionField(question, field.key, e.target.value)}
                placeholder={field.placeholder}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
              />
            </div>
          ))}
        </div>

        {/* Bottom Question Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() =>
              setExpandedSolutions((prev) => ({
                ...prev,
                [question.id]: !prev[question.id],
              }))
            }
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#0F2A4A] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>
              {isSolutionOpen ? 'הסתר פתרון ומחוון ניקוד' : 'הצג פתרון מוצע ומחוון ניקוד'}
            </span>
          </button>

          <div className="flex items-center gap-3 text-xs">
            {hasAnswered && (
              <span className="text-emerald-700 font-medium">טיוטה נשמרה</span>
            )}
            <span className="font-mono-num font-semibold text-slate-700">
              בדיקה עצמית: {selfScore} / {question.points} נק׳
            </span>
          </div>
        </div>

        {/* Expandable Model Answer & Self-Grading Rubric */}
        {isSolutionOpen && (
          <div className="rounded-xl bg-emerald-50/60 border border-emerald-200 p-4 space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h3 className="text-xs font-bold text-emerald-950">
                  הצעה לפתרון (לפי מבנה הבגרות הרשמי)
                </h3>
                {question.solution_note && (
                  <span className="text-[11px] text-emerald-900/80">
                    {question.solution_note}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                {question.model_answer.map((sec, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg bg-white/80 border border-emerald-200/70 p-3 text-xs sm:text-sm text-slate-900 leading-relaxed"
                  >
                    <span className="font-bold text-[#0F2A4A]">{sec.label}: </span>
                    <span className="whitespace-pre-line">{sec.content}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Self-Grading Rubric Checklist */}
            <div className="border-t border-emerald-200 pt-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-emerald-950">
                  מחוון לבדיקה עצמית — סמן את המרכיבים שכללת בתשובה:
                </h4>
                <span className="text-xs font-bold font-mono-num text-emerald-900">
                  {selfScore} / {question.points} נק׳
                </span>
              </div>

              <div className="space-y-1.5">
                {question.rubric.map((item, idx) => {
                  const checked = attempt?.checked_rubric_indices.includes(idx) ?? false;
                  return (
                    <label
                      key={idx}
                      className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-emerald-100/60 cursor-pointer text-xs sm:text-sm text-slate-800"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleRubricCriterion(question, idx)}
                        className="mt-0.5 h-4 w-4 rounded border-emerald-400 text-[#0F2A4A] focus:ring-sky-500 shrink-0"
                      />
                      <span className="flex-1 leading-relaxed">{item.label}</span>
                      <span className="font-mono-num text-xs font-semibold text-emerald-800 shrink-0">
                        +{item.points} נק׳
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="space-y-5 pb-12">
      {/* Top Exam Control Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBackToLobby}
          className="min-h-[42px] inline-flex items-center gap-2 text-sm font-semibold text-[#0F2A4A] hover:text-sky-700 transition-colors whitespace-nowrap"
        >
          <ArrowRight className="w-4 h-4" />
          <span>חזרה לשאלוני הבגרות</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={activeExam.exam_pdf_url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>שאלון PDF</span>
          </a>
          <a
            href={activeExam.solution_pdf_url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-[#0F2A4A] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>פתרון קידום PDF</span>
          </a>
        </div>
      </div>

      {/* Exam Banner + Timer + Selection Status */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-xs font-medium text-sky-700">
              שאלון {activeExam.exam_code} · מועד {activeExam.date_label}
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {activeExam.season_label}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Timer Widget */}
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 px-3 py-1.5">
              <Clock className="w-4 h-4 text-slate-500" />
              <span
                className={`font-mono-num text-sm font-bold ${
                  remainingSeconds === 0 ? 'text-rose-700' : 'text-slate-900'
                }`}
              >
                {formatTimer(remainingSeconds)}
              </span>
              <button
                type="button"
                onClick={() => (timerRunning ? pauseAndSaveTimer() : setTimerRunning(true))}
                className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[#0F2A4A] hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap"
              >
                {timerRunning ? (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>עצור</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" />
                    <span>טיימר 150 דק׳</span>
                  </>
                )}
              </button>
            </div>

            {/* Practice Mode Filter Toggle */}
            <button
              type="button"
              onClick={() => setPracticeAllMode((prev) => !prev)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                practiceAllMode
                  ? 'bg-sky-50 border-sky-300 text-[#0F2A4A]'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {practiceAllMode ? 'מציג: רק שאלות שנבחרו' : 'מציג: כל השאלות בשאלון'}
            </button>
          </div>
        </div>

        {/* Section Quotas & Live Score Bar */}
        <div className="border-t border-slate-100 pt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {activeExam.parts.flatMap((part) =>
              part.sections.map((rule) => {
                const sectionIds = activeExam.questions
                  .filter((q) => q.section_group === rule.section_group)
                  .map((q) => q.id);
                const chosen = activeExamProgress.selected_question_ids.filter((id) =>
                  sectionIds.includes(id)
                ).length;
                const isMet = chosen === rule.required_count;
                return (
                  <button
                    key={rule.section_group}
                    type="button"
                    onClick={() => setActivePartId(part.part_id)}
                    className={`px-2.5 py-1 rounded-lg font-mono-num transition-colors whitespace-nowrap ${
                      isMet
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {rule.title}: {chosen}/{rule.required_count}
                  </button>
                );
              })
            )}
          </div>

          <div className="flex items-center gap-4 text-xs font-mono-num">
            <span className="text-slate-600">
              ניקוד נבחר: <strong className="text-slate-900">{scores.selectedPoints}</strong>/100
            </span>
            <span className="text-[#0F2A4A] font-bold">
              ציון עצמי: {scores.selectedSelfScore}/100
            </span>
          </div>
        </div>

        {quotaNotice && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs text-amber-950 font-medium">
            {quotaNotice}
          </div>
        )}
      </section>

      {/* Part Switcher Tabs */}
      <nav
        aria-label="פרקי הבחינה"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {activeExam.parts.map((part) => {
          const isActive = part.part_id === activePart.part_id;
          return (
            <button
              key={part.part_id}
              type="button"
              onClick={() => {
                setActivePartId(part.part_id);
                setQuotaNotice(null);
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[#0F2A4A] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {part.title} · <span className="font-mono-num">{part.total_points} נק׳</span>
            </button>
          );
        })}
      </nav>

      {/* Active Part Instruction */}
      <div className="rounded-2xl bg-sky-50/70 border border-sky-200/80 px-4 py-3 text-xs sm:text-sm text-slate-800 leading-relaxed">
        <span className="font-bold text-[#0F2A4A]">הנחיות {activePart.title}: </span>
        {activePart.instruction}
      </div>

      {/* Part Body (Dual Pane for Part 3 Source Passage on Desktop, Standard Stack for Parts 1, 2, 4) */}
      {activePart.source_passage ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Sticky Source Passage */}
          <aside className="lg:col-span-5 lg:sticky lg:top-20 rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
            <div className="border-b border-slate-100 pb-2.5 space-y-0.5">
              <p className="text-xs font-semibold text-sky-700">קטע מקור — פרק שלישי</p>
              {activePart.source_passage.title && (
                <h2 className="text-base font-bold text-slate-900">
                  {activePart.source_passage.title}
                </h2>
              )}
            </div>

            <div className="space-y-3 text-sm text-slate-800 leading-relaxed max-h-[65vh] overflow-y-auto pl-1">
              {activePart.source_passage.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {activePart.source_passage.citation && (
              <p className="text-xs text-slate-500 border-t border-slate-100 pt-2">
                {activePart.source_passage.citation}
              </p>
            )}
            {activePart.source_passage.extra_note && (
              <p className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5">
                {activePart.source_passage.extra_note}
              </p>
            )}
          </aside>

          {/* Part 3 Questions */}
          <div className="lg:col-span-7 space-y-5">
            {activePart.sections.map((rule) => {
              const sectionQuestions = activeExam.questions.filter((q) => {
                if (q.section_group !== rule.section_group) return false;
                if (practiceAllMode) {
                  return activeExamProgress.selected_question_ids.includes(q.id);
                }
                return true;
              });

              return (
                <section key={rule.section_group} className="space-y-3">
                  <div className="px-1">
                    <h3 className="text-sm font-bold text-slate-900">{rule.title}</h3>
                    <p className="text-xs text-slate-600">{rule.instruction}</p>
                  </div>
                  {sectionQuestions.length === 0 ? (
                    <div className="rounded-2xl bg-white border border-slate-200 p-5 text-sm text-slate-600">
                      לא נבחרו שאלות בפרק זה עדיין. עבור למצב "כל השאלות בשאלון" כדי לבחור שאלות.
                    </div>
                  ) : (
                    sectionQuestions.map(renderQuestionCard)
                  )}
                </section>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {activePart.sections.map((rule) => {
            const sectionQuestions = activeExam.questions.filter((q) => {
              if (q.section_group !== rule.section_group) return false;
              if (practiceAllMode) {
                return activeExamProgress.selected_question_ids.includes(q.id);
              }
              return true;
            });

            return (
              <section key={rule.section_group} className="space-y-3.5">
                <div className="px-1 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">{rule.title}</h2>
                    <p className="text-xs text-slate-600">{rule.instruction}</p>
                  </div>
                  <span className="text-xs font-mono-num text-slate-500">
                    סה״כ {rule.total_points} נק׳
                  </span>
                </div>

                {sectionQuestions.length === 0 ? (
                  <div className="rounded-2xl bg-white border border-slate-200 p-5 text-sm text-slate-600">
                    לא נבחרו שאלות בסעיף זה עדיין. לחץ על "מציג: רק שאלות שנבחרו" כדי להציג את כל השאלות.
                  </div>
                ) : (
                  <div className="space-y-4">{sectionQuestions.map(renderQuestionCard)}</div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* Bottom Simulation Summary & Actions */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-slate-900">סיכום סימולציית בגרות</h2>
            <p className="text-xs sm:text-sm text-slate-600">
              ניקוד עצמי נוכחי לפי השאלות שנבחרו: <strong className="font-mono-num text-[#0F2A4A]">{scores.selectedSelfScore} מתוך 100 נק׳</strong>
              {scores.allQuestionsSelfScore > scores.selectedSelfScore && (
                <span>
                  {' '}
                  (סה״כ כולל שאלות נוספות שתורגלו: <span className="font-mono-num">{scores.allQuestionsSelfScore}</span> נק׳)
                </span>
              )}
            </p>
            {activeExamProgress.submitted_at && (
              <p className="text-xs text-emerald-700 font-medium inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  נשמר ציון סימולציה אחרון: <span className="font-mono-num">{activeExamProgress.submitted_score ?? scores.selectedSelfScore}/100</span>
                </span>
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSaveSimulationSummary}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F2A4A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>שמור ציון סימולציה</span>
            </button>

            {!showResetConfirm ? (
              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>אפס שאלון</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetExam}
                  className="min-h-[40px] px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
                >
                  אשר איפוס
                </button>
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                  className="min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-medium"
                >
                  ביטול
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
