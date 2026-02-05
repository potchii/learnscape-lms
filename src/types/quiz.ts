/**
 * TypeScript interfaces for the Quiz System
 * LearnScape LMS - Quiz Types
 */

export type QuizType = 'MULTIPLE_CHOICE' | 'TRUE_FALSE' | 'SHORT_ANSWER';
export type QuizStatus = 'DRAFT' | 'PUBLISHED' | 'CLOSED';

export interface QuizOption {
    id: string;
    text: string;
    isCorrect: boolean;
}

export interface QuizQuestion {
    id: string;
    order: number;
    questionText: string;
    type: QuizType;
    points: number;
    options: QuizOption[];
}

export interface Quiz {
    id: string;
    title: string;
    description?: string;
    type: QuizType;
    status: QuizStatus;
    timeLimit?: number; // in minutes
    maxAttempts: number;
    dueDate: string; // ISO date string
    maxScore: number;
    classId: string;
    teacherId: string;
    createdAt: string;
    updatedAt: string;
    questions?: QuizQuestion[];
    attempts?: QuizAttempt[];
    _count?: {
        questions: number;
        attempts: number;
    };
}

export interface QuizAttempt {
    id: string;
    quizId: string;
    studentId: string;
    score?: number;
    startedAt: string; // ISO date string
    submittedAt?: string; // ISO date string
    timeSpent?: number; // in seconds
    quiz?: Quiz;
    answers?: QuizAnswer[];
}

export interface QuizAnswer {
    id: string;
    attemptId: string;
    questionId: string;
    selectedOption?: string;
    answerText?: string;
    isCorrect?: boolean;
    points?: number;
    question?: QuizQuestion;
}

// Frontend-specific interfaces
export interface QuizStartFormProps {
    quiz: Quiz;
    studentId: string;
}

export interface QuizAttemptPageData {
    id: string;
    title: string;
    timeLimit?: number;
    maxScore: number;
    questions: QuizQuestion[];
    attempt: {
        id: string;
        startedAt: string;
        submittedAt?: string;
    };
}

export interface QuizSubmissionData {
    attemptId: string;
    answers: Array<{
        questionId: string;
        selectedOption?: string;
        answerText?: string;
    }>;
    timeSpent?: number;
}

export interface QuizSubmissionResponse {
    success: boolean;
    attempt: QuizAttempt;
    score: number;
    maxScore: number;
    percentage: number;
}

// API Response types
export interface QuizAttemptResponse {
    id: string;
    quizId: string;
    studentId: string;
    score?: number;
    startedAt: string;
    submittedAt?: string;
    timeSpent?: number;
    quiz: {
        id: string;
        title: string;
        description?: string;
        timeLimit?: number;
        maxScore: number;
        questions: QuizQuestion[];
    };
    answers?: QuizAnswer[];
}

// Error types
export interface QuizError {
    error: string;
    code?: string;
    details?: any;
}

// Quiz creation/editing types (for teachers)
export interface CreateQuizData {
    title: string;
    description?: string;
    dueDate: string;
    timeLimit?: number;
    maxAttempts: number;
    maxScore: number;
    questions: Array<{
        order: number;
        questionText: string;
        type: QuizType;
        points: number;
        options: QuizOption[];
    }>;
    classId: string;
}

export interface UpdateQuizData extends Partial<CreateQuizData> {
    id: string;
    status?: QuizStatus;
}

// Quiz statistics (for teachers)
export interface QuizStatistics {
    quizId: string;
    totalAttempts: number;
    completedAttempts: number;
    averageScore: number;
    highestScore: number;
    lowestScore: number;
    averageTimeSpent: number;
    questionStatistics: Array<{
        questionId: string;
        questionText: string;
        correctAnswers: number;
        totalAnswers: number;
        accuracyRate: number;
    }>;
}

// Student quiz dashboard types
export interface StudentQuizSummary {
    id: string;
    title: string;
    dueDate: string;
    maxScore: number;
    timeLimit?: number;
    maxAttempts: number;
    status: QuizStatus;
    attempts: Array<{
        id: string;
        score?: number;
        submittedAt?: string;
        timeSpent?: number;
    }>;
    canAttempt: boolean;
    isOverdue: boolean;
}

// Quiz results types
export interface QuizResult {
    attempt: QuizAttempt;
    quiz: Quiz;
    answers: Array<{
        question: QuizQuestion;
        answer: QuizAnswer;
        isCorrect?: boolean;
        correctAnswer?: string;
    }>;
    score: number;
    maxScore: number;
    percentage: number;
    timeSpent?: number;
    submittedAt: string;
}