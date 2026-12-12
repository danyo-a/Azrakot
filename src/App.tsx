import { BarChart3, BookOpen, FileCheck2, Home, Target } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BagrutScreen } from './components/BagrutScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { PracticeScreen } from './components/PracticeScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { StudyScreen } from './components/StudyScreen';
import {
  BagrutExamProgress,
  PracticeMode,
  QuizSessionResult,
  ScreenId,
  UserProgressState,
} from './types/civics';
import {
  loadProgress,
  recordQuestionAttempt,
  resetProgress,
  saveProgress,
  saveQuizSession,
} from './utils/storage';

const NAV_ITEMS: { id: ScreenId; label: string; mobileLabel: string; icon: typeof Home }[] = [
  { id: 'home', label: 'בית', mobileLabel: 'בית', icon: Home },
  { id: 'study', label: 'חומר לימוד', mobileLabel: 'לימוד', icon: BookOpen },
  { id: 'practice', label: 'תרגול', mobileLabel: 'תרגול', icon: Target },
  { id: 'bagrut', label: 'בחינות בגרות', mobileLabel: 'בגרות', icon: FileCheck2 },
  { id: 'results', label: 'תוצאות', mobileLabel: 'תוצאות', icon: BarChart3 },
];

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [progress, setProgress] = useState<UserProgressState>(() => loadProgress());
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [practiceStartMode, setPracticeStartMode] = useState<PracticeMode | null>(null);
  const [practiceStartTopicId, setPracticeStartTopicId] = useState<string | null>(null);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const navigateToScreen = (target: ScreenId) => {
    setScreen(target);
    if (target !== 'study') {
      setSelectedTopicId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (topicId: string) => {
    setSelectedTopicId(topicId);
    setProgress((prev) => ({ ...prev, last_active_topic_id: topicId }));
    setScreen('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPractice = (mode: PracticeMode, topicId?: string) => {
    setPracticeStartMode(mode);
    setPracticeStartTopicId(topicId ?? null);
    setScreen('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTopicComplete = (topicId: string) => {
    setProgress((prev) => {
      const exists = prev.completed_topic_ids.includes(topicId);
      const updated = exists
        ? prev.completed_topic_ids.filter((id) => id !== topicId)
        : [...prev.completed_topic_ids, topicId];
      return {
        ...prev,
        completed_topic_ids: updated,
        last_active_topic_id: topicId,
      };
    });
  };

  const handleToggleOpenQuestionReviewed = (openQuestionId: string) => {
    setProgress((prev) => {
      const exists = prev.reviewed_open_question_ids.includes(openQuestionId);
      const updated = exists
        ? prev.reviewed_open_question_ids.filter((id) => id !== openQuestionId)
        : [...prev.reviewed_open_question_ids, openQuestionId];
      return {
        ...prev,
        reviewed_open_question_ids: updated,
      };
    });
  };

  const handleRecordAnswer = (questionId: string, isCorrect: boolean) => {
    setProgress((prev) => recordQuestionAttempt(prev, questionId, isCorrect));
  };

  const handleCompleteSession = (session: QuizSessionResult) => {
    setProgress((prev) => saveQuizSession(prev, session));
    setSelectedSessionId(session.session_id);
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    const fresh = resetProgress();
    setProgress(fresh);
    setSelectedTopicId(null);
    setSelectedSessionId(null);
  };

  const handleUpdateBagrutProgress = (examId: string, examProgress: BagrutExamProgress) => {
    setProgress((prev) => ({
      ...prev,
      bagrut_progress: {
        ...(prev.bagrut_progress ?? {}),
        [examId]: examProgress,
      },
    }));
  };

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 text-slate-900">
      {/* Top Navigation Bar (Desktop 3-Zone Contract + Compact iPhone Header) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 pt-safe">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Title */}
          <button
            type="button"
            onClick={() => navigateToScreen('home')}
            className="text-base sm:text-lg font-bold tracking-tight text-[#0F2A4A] whitespace-nowrap shrink-0"
          >
            CIVICS MASTER
          </button>

          {/* Zone 2: Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="ניווט ראשי">
            {NAV_ITEMS.map((item) => {
              const isActive = screen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToScreen(item.id)}
                  className={`min-h-[40px] px-1 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#0F2A4A] text-[#0F2A4A] font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleStartPractice('mixed')}
              className="min-h-[38px] px-4 py-2 rounded-lg bg-[#0F2A4A] hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              תרגול מהיר
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-10">
        {screen === 'home' && (
          <DashboardScreen
            progress={progress}
            onNavigate={navigateToScreen}
            onOpenLesson={handleOpenLesson}
            onStartPractice={handleStartPractice}
            onResetProgress={handleResetProgress}
          />
        )}

        {screen === 'study' && (
          <StudyScreen
            progress={progress}
            selectedTopicId={selectedTopicId}
            onSelectTopic={(id) => {
              setSelectedTopicId(id);
              if (id) {
                setProgress((prev) => ({ ...prev, last_active_topic_id: id }));
              }
            }}
            onToggleComplete={handleToggleTopicComplete}
            onToggleOpenQuestionReviewed={handleToggleOpenQuestionReviewed}
            onPracticeTopic={(topicId) => handleStartPractice('topic', topicId)}
            onStartChapterFinalExam={(topicId) => handleStartPractice('final_exam', topicId)}
          />
        )}

        {screen === 'practice' && (
          <PracticeScreen
            progress={progress}
            initialMode={practiceStartMode}
            initialTopicId={practiceStartTopicId}
            onClearInitialParams={() => {
              setPracticeStartMode(null);
              setPracticeStartTopicId(null);
            }}
            onRecordAnswer={handleRecordAnswer}
            onCompleteSession={handleCompleteSession}
            onOpenLesson={handleOpenLesson}
          />
        )}

        {screen === 'bagrut' && (
          <BagrutScreen
            progress={progress}
            onUpdateBagrutProgress={handleUpdateBagrutProgress}
            onOpenLesson={handleOpenLesson}
          />
        )}

        {screen === 'results' && (
          <ResultsScreen
            progress={progress}
            selectedSessionId={selectedSessionId}
            onSelectSessionId={setSelectedSessionId}
            onStartPractice={handleStartPractice}
            onOpenLesson={handleOpenLesson}
            onNavigate={navigateToScreen}
          />
        )}
      </main>

      {/* Mobile Fixed Bottom Tab Bar (iPhone Thumb Zone) */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
        aria-label="תפריט תחתון"
      >
        <div className="grid grid-cols-5 h-16">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateToScreen(item.id)}
                className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive ? 'text-[#0F2A4A]' : 'text-slate-500 hover:text-slate-800'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
                <span className={`text-[11px] leading-none ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
