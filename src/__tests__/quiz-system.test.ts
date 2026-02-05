/**
 * Quiz System Tests
 * Tests for the LearnScape LMS Quiz functionality
 */

import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import { NextRequest, NextResponse } from 'next/server';
import { POST as createQuizAttempt } from '@/app/api/quizzes/[id]/attempt/route';
import { GET as getQuizAttempt } from '@/app/api/student/quizzes/[id]/attempt/[attemptId]/route';
import { POST as submitQuiz } from '@/app/api/student/quizzes/[id]/submit/route';

// Mock Prisma
const mockPrisma = {
    student: {
        findFirst: jest.fn(),
    },
    quiz: {
        findUnique: jest.fn(),
    },
    quizAttempt: {
        findMany: jest.fn(),
        findFirst: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
    },
    quizAnswer: {
        create: jest.fn(),
    },
};

// Mock session
const mockSession = {
    user: {
        id: 'user-123',
        role: 'STUDENT',
    },
};

jest.mock('@/lib/prisma', () => ({
    __esModule: true,
    default: mockPrisma,
}));

jest.mock('@/lib/session', () => ({
    requireSession: jest.fn(() => Promise.resolve(mockSession)),
}));

describe('Quiz System', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('Quiz Attempt Creation', () => {
        it('should create a new quiz attempt for valid student', async () => {
            // Arrange
            const mockStudent = {
                id: 'student-123',
                userId: 'user-123',
            };

            const mockQuiz = {
                id: 'quiz-123',
                title: 'Test Quiz',
                status: 'PUBLISHED',
                maxAttempts: 3,
                questions: [
                    {
                        id: 'q1',
                        order: 1,
                        questionText: 'What is 2+2?',
                        type: 'MULTIPLE_CHOICE',
                        points: 10,
                        options: [
                            { id: 'a', text: '3', isCorrect: false },
                            { id: 'b', text: '4', isCorrect: true },
                        ],
                    },
                ],
            };

            const mockAttempt = {
                id: 'attempt-123',
                quizId: 'quiz-123',
                studentId: 'student-123',
                startedAt: new Date(),
                quiz: mockQuiz,
            };

            mockPrisma.student.findFirst.mockResolvedValue(mockStudent);
            mockPrisma.quiz.findUnique.mockResolvedValue(mockQuiz);
            mockPrisma.quizAttempt.findMany.mockResolvedValue([]);
            mockPrisma.quizAttempt.create.mockResolvedValue(mockAttempt);

            const request = new NextRequest('http://localhost/api/quizzes/quiz-123/attempt', {
                method: 'POST',
            });

            // Act
            const response = await createQuizAttempt(request, { params: { id: 'quiz-123' } });
            const data = await response.json();

            // Assert
            expect(response.status).toBe(200);
            expect(data.id).toBe('attempt-123');
            expect(mockPrisma.student.findFirst).toHaveBeenCalledWith({
                where: { userId: 'user-123' },
            });
            expect(mockPrisma.quizAttempt.create).toHaveBeenCalledWith({
                data: {
                    quizId: 'quiz-123',
                    studentId: 'student-123',
                    startedAt: expect.any(Date),
                },
                include: expect.any(Object),
            });
        });

        it('should return error when student not found', async () => {
            // Arrange
            mockPrisma.student.findFirst.mockResolvedValue(null);

            const request = new NextRequest('http://localhost/api/quizzes/quiz-123/attempt', {
                method: 'POST',
            });

            // Act
            const response = await createQuizAttempt(request, { params: { id: 'quiz-123' } });
            const data = await response.json();

            // Assert
            expect(response.status).toBe(404);
            expect(data.error).toBe('Student record not found. Please contact administrator.');
        });

        it('should return error when max attempts reached', async () => {
            // Arrange
            const mockStudent = { id: 'student-123', userId: 'user-123' };
            const mockQuiz = { id: 'quiz-123', maxAttempts: 2, status: 'PUBLISHED' };
            const existingAttempts = [
                { id: 'attempt-1', submittedAt: new Date() },
                { id: 'attempt-2', submittedAt: new Date() },
            ];

            mockPrisma.student.findFirst.mockResolvedValue(mockStudent);
            mockPrisma.quiz.findUnique.mockResolvedValue(mockQuiz);
            mockPrisma.quizAttempt.findMany.mockResolvedValue(existingAttempts);

            const request = new NextRequest('http://localhost/api/quizzes/quiz-123/attempt', {
                method: 'POST',
            });

            // Act
            const response = await createQuizAttempt(request, { params: { id: 'quiz-123' } });
            const data = await response.json();

            // Assert
            expect(response.status).toBe(400);
            expect(data.error).toBe('Maximum attempts reached');
        });
    });

    describe('Quiz Attempt Retrieval', () => {
        it('should return quiz attempt with questions for valid student', async () => {
            // Arrange
            const mockStudent = { id: 'student-123', userId: 'user-123' };
            const mockAttempt = {
                id: 'attempt-123',
                quizId: 'quiz-123',
                studentId: 'student-123',
                submittedAt: null,
                quiz: {
                    id: 'quiz-123',
                    title: 'Test Quiz',
                    questions: [
                        {
                            id: 'q1',
                            order: 1,
                            questionText: 'What is 2+2?',
                            type: 'MULTIPLE_CHOICE',
                            points: 10,
                            options: [
                                { id: 'a', text: '3', isCorrect: false },
                                { id: 'b', text: '4', isCorrect: true },
                            ],
                        },
                    ],
                },
                answers: [],
            };

            mockPrisma.student.findFirst.mockResolvedValue(mockStudent);
            mockPrisma.quizAttempt.findFirst.mockResolvedValue(mockAttempt);

            const request = new NextRequest(
                'http://localhost/api/student/quizzes/quiz-123/attempt/attempt-123'
            );

            // Act
            const response = await getQuizAttempt(request, {
                params: { id: 'quiz-123', attemptId: 'attempt-123' },
            });
            const data = await response.json();

            // Assert
            expect(response.status).toBe(200);
            expect(data.id).toBe('attempt-123');
            expect(data.quiz.questions).toHaveLength(1);
            expect(mockPrisma.quizAttempt.findFirst).toHaveBeenCalledWith({
                where: {
                    id: 'attempt-123',
                    quizId: 'quiz-123',
                    studentId: 'student-123',
                },
                include: expect.any(Object),
            });
        });

        it('should return error for already submitted attempt', async () => {
            // Arrange
            const mockStudent = { id: 'student-123', userId: 'user-123' };
            const mockAttempt = {
                id: 'attempt-123',
                submittedAt: new Date(),
            };

            mockPrisma.student.findFirst.mockResolvedValue(mockStudent);
            mockPrisma.quizAttempt.findFirst.mockResolvedValue(mockAttempt);

            const request = new NextRequest(
                'http://localhost/api/student/quizzes/quiz-123/attempt/attempt-123'
            );

            // Act
            const response = await getQuizAttempt(request, {
                params: { id: 'quiz-123', attemptId: 'attempt-123' },
            });
            const data = await response.json();

            // Assert
            expect(response.status).toBe(400);
            expect(data.error).toBe('This quiz attempt has already been submitted');
        });
    });

    describe('Quiz Submission', () => {
        it('should submit quiz with correct score calculation', async () => {
            // Arrange
            const mockStudent = { id: 'student-123', userId: 'user-123' };
            const mockAttempt = {
                id: 'attempt-123',
                quizId: 'quiz-123',
                studentId: 'student-123',
                submittedAt: null,
                quiz: {
                    id: 'quiz-123',
                    maxScore: 20,
                    questions: [
                        {
                            id: 'q1',
                            type: 'MULTIPLE_CHOICE',
                            points: 10,
                            options: [
                                { id: 'a', text: '3', isCorrect: false },
                                { id: 'b', text: '4', isCorrect: true },
                            ],
                        },
                        {
                            id: 'q2',
                            type: 'TRUE_FALSE',
                            points: 10,
                            options: [
                                { id: 'true', text: 'True', isCorrect: true },
                                { id: 'false', text: 'False', isCorrect: false },
                            ],
                        },
                    ],
                },
            };

            const submissionData = {
                attemptId: 'attempt-123',
                answers: [
                    { questionId: 'q1', selectedOption: 'b' }, // Correct
                    { questionId: 'q2', selectedOption: 'true' }, // Correct
                ],
                timeSpent: 300,
            };

            const updatedAttempt = {
                ...mockAttempt,
                score: 20,
                submittedAt: new Date(),
                timeSpent: 300,
            };

            mockPrisma.student.findFirst.mockResolvedValue(mockStudent);
            mockPrisma.quizAttempt.findFirst.mockResolvedValue(mockAttempt);
            mockPrisma.quizAnswer.create.mockResolvedValue({});
            mockPrisma.quizAttempt.update.mockResolvedValue(updatedAttempt);

            const request = new NextRequest('http://localhost/api/student/quizzes/quiz-123/submit', {
                method: 'POST',
                body: JSON.stringify(submissionData),
                headers: { 'Content-Type': 'application/json' },
            });

            // Act
            const response = await submitQuiz(request, { params: { id: 'quiz-123' } });
            const data = await response.json();

            // Assert
            expect(response.status).toBe(200);
            expect(data.success).toBe(true);
            expect(data.score).toBe(20);
            expect(data.percentage).toBe(100);
            expect(mockPrisma.quizAnswer.create).toHaveBeenCalledTimes(2);
            expect(mockPrisma.quizAttempt.update).toHaveBeenCalledWith({
                where: { id: 'attempt-123' },
                data: {
                    score: 20,
                    submittedAt: expect.any(Date),
                    timeSpent: 300,
                },
                include: expect.any(Object),
            });
        });

        it('should handle partial correct answers', async () => {
            // Arrange
            const mockStudent = { id: 'student-123', userId: 'user-123' };
            const mockAttempt = {
                id: 'attempt-123',
                quiz: {
                    maxScore: 20,
                    questions: [
                        {
                            id: 'q1',
                            type: 'MULTIPLE_CHOICE',
                            points: 10,
                            options: [
                                { id: 'a', text: '3', isCorrect: false },
                                { id: 'b', text: '4', isCorrect: true },
                            ],
                        },
                        {
                            id: 'q2',
                            type: 'TRUE_FALSE',
                            points: 10,
                            options: [
                                { id: 'true', text: 'True', isCorrect: true },
                                { id: 'false', text: 'False', isCorrect: false },
                            ],
                        },
                    ],
                },
            };

            const submissionData = {
                attemptId: 'attempt-123',
                answers: [
                    { questionId: 'q1', selectedOption: 'a' }, // Incorrect
                    { questionId: 'q2', selectedOption: 'true' }, // Correct
                ],
            };

            mockPrisma.student.findFirst.mockResolvedValue(mockStudent);
            mockPrisma.quizAttempt.findFirst.mockResolvedValue(mockAttempt);
            mockPrisma.quizAnswer.create.mockResolvedValue({});
            mockPrisma.quizAttempt.update.mockResolvedValue({
                ...mockAttempt,
                score: 10,
            });

            const request = new NextRequest('http://localhost/api/student/quizzes/quiz-123/submit', {
                method: 'POST',
                body: JSON.stringify(submissionData),
                headers: { 'Content-Type': 'application/json' },
            });

            // Act
            const response = await submitQuiz(request, { params: { id: 'quiz-123' } });
            const data = await response.json();

            // Assert
            expect(response.status).toBe(200);
            expect(data.score).toBe(10);
            expect(data.percentage).toBe(50);
        });

        it('should return error for already submitted attempt', async () => {
            // Arrange
            const mockStudent = { id: 'student-123', userId: 'user-123' };
            mockPrisma.student.findFirst.mockResolvedValue(mockStudent);
            mockPrisma.quizAttempt.findFirst.mockResolvedValue(null); // No valid attempt found

            const submissionData = {
                attemptId: 'attempt-123',
                answers: [],
            };

            const request = new NextRequest('http://localhost/api/student/quizzes/quiz-123/submit', {
                method: 'POST',
                body: JSON.stringify(submissionData),
                headers: { 'Content-Type': 'application/json' },
            });

            // Act
            const response = await submitQuiz(request, { params: { id: 'quiz-123' } });
            const data = await response.json();

            // Assert
            expect(response.status).toBe(400);
            expect(data.error).toBe('Invalid quiz attempt or already submitted');
        });
    });

    describe('Database Relationship Handling', () => {
        it('should correctly use student.id instead of user.id', async () => {
            // Arrange
            const mockStudent = { id: 'student-123', userId: 'user-456' };
            const mockQuiz = { id: 'quiz-123', status: 'PUBLISHED', maxAttempts: 1 };

            mockPrisma.student.findFirst.mockResolvedValue(mockStudent);
            mockPrisma.quiz.findUnique.mockResolvedValue(mockQuiz);
            mockPrisma.quizAttempt.findMany.mockResolvedValue([]);
            mockPrisma.quizAttempt.create.mockResolvedValue({
                id: 'attempt-123',
                studentId: 'student-123',
            });

            const request = new NextRequest('http://localhost/api/quizzes/quiz-123/attempt', {
                method: 'POST',
            });

            // Act
            await createQuizAttempt(request, { params: { id: 'quiz-123' } });

            // Assert
            expect(mockPrisma.quizAttempt.create).toHaveBeenCalledWith({
                data: {
                    quizId: 'quiz-123',
                    studentId: 'student-123', // Should use student.id, not user.id
                    startedAt: expect.any(Date),
                },
                include: expect.any(Object),
            });
        });
    });

    describe('Error Handling', () => {
        it('should handle database errors gracefully', async () => {
            // Arrange
            mockPrisma.student.findFirst.mockRejectedValue(new Error('Database connection failed'));

            const request = new NextRequest('http://localhost/api/quizzes/quiz-123/attempt', {
                method: 'POST',
            });

            // Act
            const response = await createQuizAttempt(request, { params: { id: 'quiz-123' } });
            const data = await response.json();

            // Assert
            expect(response.status).toBe(500);
            expect(data.error).toBe('Internal server error');
        });

        it('should validate required fields in submission', async () => {
            // Arrange
            const request = new NextRequest('http://localhost/api/student/quizzes/quiz-123/submit', {
                method: 'POST',
                body: JSON.stringify({}), // Missing required fields
                headers: { 'Content-Type': 'application/json' },
            });

            // Act
            const response = await submitQuiz(request, { params: { id: 'quiz-123' } });

            // Assert
            expect(response.status).toBe(500); // Will fail due to missing fields
        });
    });
});