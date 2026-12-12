export type ScreenId = 'home' | 'study' | 'practice' | 'bagrut' | 'results';

export type DifficultyLevel = 'easy' | 'medium' | 'hard' | 'bagrut';

export type QuestionSourceType = 'original_practice' | 'official_bagrut';

export type SyllabusUnitId =
  | 'foundations'
  | 'jewish_state'
  | 'democracy_rights'
  | 'regime_institutions'
  | 'elective_clusters';

export interface SubtopicItem {
  title: string;
  included: boolean; // √ = true, X = false according to 34281
}

export interface KeyTerm {
  term: string;
  definition: string;
  simple_explanation?: string;
}

export interface SubtopicConcept {
  term: string;
  simple_explanation: string;
  official_definition: string;
}

export interface SubtopicModule {
  subtopic_id: string;
  title: string;
  simple_explanation: string;
  official_definition: string;
  concepts: SubtopicConcept[];
  practical_examples: string[];
  focused_summary: string;
}

export interface OpenQuestion {
  open_question_id: string;
  topic_id: string;
  question_type: 'שאלת ידע' | 'שאלת אירוע' | 'שאלת קטע מקור';
  points: number;
  question_text: string;
  answer_structure_hint: string;
  model_answer: string;
  rubric_points: string[];
  source_reference: string;
}

export interface LessonContent {
  simple_explanation: string;
  official_definition: string;
  israeli_example: string;
  deep_explanation: string;
  memorization_points: string[];
  short_summary: string;
  source_title: string;
  source_url: string;
  content_status: 'verified_curriculum';
  subtopic_modules?: SubtopicModule[];
}

export interface Topic {
  topic_id: string;
  chapter_number: number;
  unit_id: SyllabusUnitId;
  unit_title: string;
  title: string;
  description: string;
  included_in_exam: boolean;
  is_elective_cluster?: boolean;
  subtopics: SubtopicItem[];
  key_terms: KeyTerm[];
  lesson_content?: LessonContent;
}

export interface AnswerOption {
  id: string;
  text: string;
  explanation: string;
}

export interface Question {
  question_id: string;
  topic_id: string;
  related_term: string;
  question_text: string;
  options: [AnswerOption, AnswerOption, AnswerOption, AnswerOption];
  correct_option_id: string;
  explanation: string;
  difficulty: DifficultyLevel;
  source_type: QuestionSourceType;
  source_reference: string;
}

export interface QuizAnswerRecord {
  question_id: string;
  topic_id: string;
  selected_option_id: string;
  correct_option_id: string;
  selected_position?: number;
  correct_position?: number;
  is_correct: boolean;
  answered_at: string;
}

export type PracticeMode = 'mixed' | 'topic' | 'mistakes' | 'final_exam';

export interface QuizSessionResult {
  session_id: string;
  mode: PracticeMode;
  topic_id?: string;
  topic_title: string;
  completed_at: string;
  duration_seconds: number;
  score: number; // 0 - 100
  correct_count: number;
  total_count: number;
  records: QuizAnswerRecord[];
}

export interface QuestionAttemptStats {
  attempts: number;
  correct: number;
  wrong: number;
  last_wrong: boolean;
  last_attempted_at: string;
}

export type BagrutQuestionFormat =
  | 'event_citation'
  | 'knowledge'
  | 'cluster'
  | 'source_text'
  | 'position_essay';

export interface BagrutAnswerField {
  key: string;
  label: string;
  placeholder: string;
  rows?: number;
}

export interface BagrutModelSection {
  label: string;
  content: string;
}

export interface BagrutRubricItem {
  label: string;
  points: number;
}

export interface BagrutQuestion {
  id: string;
  number_label: string;
  part_id: 'part1' | 'part2' | 'part3' | 'part4';
  section_group: 'p1' | 'p2_core' | 'p2_cluster' | 'p3' | 'p4_event' | 'p4_position';
  points: number;
  format: BagrutQuestionFormat;
  cluster_name?: string;
  related_topic_ids: string[];
  stimulus_title?: string;
  stimulus_text?: string;
  prompt_lines: string[];
  requires_quote?: boolean;
  answer_fields: BagrutAnswerField[];
  model_answer: BagrutModelSection[];
  rubric: BagrutRubricItem[];
  solution_note?: string;
}

export interface BagrutSectionRule {
  section_group: 'p1' | 'p2_core' | 'p2_cluster' | 'p3' | 'p4_event' | 'p4_position';
  title: string;
  instruction: string;
  required_count: number;
  points_per_question: number;
  total_points: number;
}

export interface BagrutPart {
  part_id: 'part1' | 'part2' | 'part3' | 'part4';
  title: string;
  total_points: number;
  instruction: string;
  source_passage?: {
    title?: string;
    paragraphs: string[];
    citation?: string;
    extra_note?: string;
  };
  sections: BagrutSectionRule[];
}

export interface BagrutExam {
  exam_id: string;
  exam_code: string;
  season_label: string;
  date_label: string;
  duration_minutes: number;
  total_points: number;
  exam_pdf_url: string;
  solution_pdf_url: string;
  solution_authors: string;
  parts: BagrutPart[];
  questions: BagrutQuestion[];
}

export interface BagrutQuestionAttempt {
  fields: Record<string, string>;
  checked_rubric_indices: number[];
  self_score?: number;
  updated_at: string;
}

export interface BagrutExamProgress {
  selected_question_ids: string[];
  attempts: Record<string, BagrutQuestionAttempt>;
  elapsed_seconds: number;
  submitted_at?: string;
  submitted_score?: number;
}

export interface UserProgressState {
  completed_topic_ids: string[];
  reviewed_open_question_ids: string[];
  question_stats: Record<string, QuestionAttemptStats>;
  sessions: QuizSessionResult[];
  last_active_topic_id: string | null;
  bagrut_progress?: Record<string, BagrutExamProgress>;
}
