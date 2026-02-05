import { NextRequest, NextResponse } from "next/server";
import { requireSession } from "@/lib/session";
import prisma from "@/lib/prisma";

interface SubmissionAnswer {
    questionId: string;
    selectedOption?: string;
    answerText?: string;
}

interface SubmissionData {
    attemptId: string;
    answers: SubmissionAnswer[];
    timeSpent?: number;
}

/**
 * POST /api/student/quizzes/[id]/submit
 * Submits a quiz attempt with answers and calculates the score
 */
export async function POST(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const session = await requireSession(['STUDENT']);
        const quizId = params.id;
        const submissionData: SubmissionData = await request.json();
        const { attemptId, answers, timeSpent } = submissionData;

        console.log("🔍 [STUDENT SUBMIT API] Submitting quiz:", quizId, "attempt:", attemptId);

        // Get the student record for this user
        const student = await prisma.student.findFirst({
            where: {
                userId: session.user.id
            }
        });

        if (!student) {
            console.log("❌ [STUDENT SUBMIT API] Student record not found for user:", session.user.id);
            return NextResponse.json(
                { error: "Student record not found. Please contact administrator." },
                { status: 404 }
            );
        }

        // Verify attempt belongs to student and is not already submitted
        const attempt = await prisma.quizAttempt.findFirst({
            where: {
                id: attemptId,
                quizId,
                studentId: student.id, // ✅ FIXED: Use student.id, not session.user.id
                submittedAt: null // Only allow submission if not already submitted
            },
            include: {
                quiz: {
                    include: {
                        questions: true
                    }
                }
            }
        });

        if (!attempt) {
            console.log("❌ [STUDENT SUBMIT API] Invalid attempt or already submitted:", attemptId);
            return NextResponse.json(
                { error: "Invalid quiz attempt or already submitted" },
                { status: 400 }
            );
        }

        console.log("🔍 [STUDENT SUBMIT API] Processing", answers.length, "answers");

        // Calculate score and create answer records
        let totalScore = 0;
        const answerPromises = answers.map(async (answer: SubmissionAnswer) => {
            const question = attempt.quiz.questions.find(q => q.id === answer.questionId);
            if (!question) {
                console.warn("⚠️ [STUDENT SUBMIT API] Question not found:", answer.questionId);
                return null;
            }

            let isCorrect = false;
            let points = 0;

            // Calculate score based on question type
            if (question.type === 'MULTIPLE_CHOICE' || question.type === 'TRUE_FALSE') {
                const options = question.options as any[];
                const correctOption = options.find(opt => opt.isCorrect);

                if (question.type === 'TRUE_FALSE') {
                    // For true/false questions, check against string values
                    const correctAnswer = correctOption?.id === 'true' ? 'true' : 'false';
                    isCorrect = answer.selectedOption === correctAnswer;
                } else {
                    // For multiple choice, check option ID
                    isCorrect = correctOption && answer.selectedOption === correctOption.id;
                }

                points = isCorrect ? question.points : 0;
            } else if (question.type === 'SHORT_ANSWER') {
                // For short answer, manual grading is typically required
                // For now, we'll set points to 0 and mark for manual review
                points = 0;
                isCorrect = null; // Indicates manual grading needed
            }

            totalScore += points;

            console.log("🔍 [STUDENT SUBMIT API] Question", question.order, "- Correct:", isCorrect, "Points:", points);

            return prisma.quizAnswer.create({
                data: {
                    attemptId,
                    questionId: answer.questionId,
                    selectedOption: answer.selectedOption,
                    answerText: answer.answerText,
                    isCorrect,
                    points
                }
            });
        });

        // Execute all answer creations
        const answerResults = await Promise.all(answerPromises);
        const validAnswers = answerResults.filter(result => result !== null);

        console.log("✅ [STUDENT SUBMIT API] Created", validAnswers.length, "answer records");
        console.log("🎯 [STUDENT SUBMIT API] Total score:", totalScore, "/", attempt.quiz.maxScore);

        // Update attempt with score and submission time
        const updatedAttempt = await prisma.quizAttempt.update({
            where: { id: attemptId },
            data: {
                score: totalScore,
                submittedAt: new Date(),
                timeSpent: timeSpent || null
            },
            include: {
                quiz: {
                    select: {
                        id: true,
                        title: true,
                        maxScore: true
                    }
                },
                answers: {
                    include: {
                        question: {
                            select: {
                                id: true,
                                questionText: true,
                                type: true,
                                points: true
                            }
                        }
                    }
                }
            }
        });

        console.log("✅ [STUDENT SUBMIT API] Quiz submitted successfully");

        return NextResponse.json({
            success: true,
            attempt: updatedAttempt,
            score: totalScore,
            maxScore: attempt.quiz.maxScore,
            percentage: Math.round((totalScore / attempt.quiz.maxScore) * 100)
        });

    } catch (error) {
        console.error("❌ [STUDENT SUBMIT API] Error submitting quiz:", error);

        if (error instanceof Error) {
            console.error("❌ [STUDENT SUBMIT API] Error details:", error.message);
            console.error("❌ [STUDENT SUBMIT API] Stack trace:", error.stack);
        }

        return NextResponse.json(
            { error: "Failed to submit quiz. Please try again." },
            { status: 500 }
        );
    }
}