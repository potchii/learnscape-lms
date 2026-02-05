import { NextRequest, NextResponse } from "next/server";
import { requireSession } from "@/lib/session";
import prisma from "@/lib/prisma";

/**
 * GET /api/student/quizzes/[id]/attempt/[attemptId]
 * Fetches a specific quiz attempt for a student
 */
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string; attemptId: string } }
) {
    try {
        const session = await requireSession(['STUDENT']);
        const { id: quizId, attemptId } = params;

        console.log("🔍 [STUDENT QUIZ API] Fetching attempt:", attemptId, "for quiz:", quizId);

        // Get the student record for this user
        const student = await prisma.student.findFirst({
            where: {
                userId: session.user.id
            }
        });

        if (!student) {
            console.log("❌ [STUDENT QUIZ API] Student record not found for user:", session.user.id);
            return NextResponse.json(
                { error: "Student record not found. Please contact administrator." },
                { status: 404 }
            );
        }

        console.log("🔍 [STUDENT QUIZ API] Student ID:", student.id);

        // Fetch the quiz attempt with all related data
        const attempt = await prisma.quizAttempt.findFirst({
            where: {
                id: attemptId,
                quizId,
                studentId: student.id // ✅ FIXED: Use student.id, not session.user.id
            },
            include: {
                quiz: {
                    include: {
                        questions: {
                            orderBy: { order: 'asc' },
                            select: {
                                id: true,
                                order: true,
                                questionText: true,
                                type: true,
                                points: true,
                                options: true
                            }
                        }
                    }
                },
                answers: {
                    include: {
                        question: true
                    }
                }
            }
        });

        if (!attempt) {
            console.log("❌ [STUDENT QUIZ API] Attempt not found:", attemptId);
            return NextResponse.json(
                { error: "Quiz attempt not found or access denied" },
                { status: 404 }
            );
        }

        // Check if attempt is already submitted
        if (attempt.submittedAt) {
            console.log("⚠️ [STUDENT QUIZ API] Attempt already submitted:", attemptId);
            return NextResponse.json(
                { error: "This quiz attempt has already been submitted" },
                { status: 400 }
            );
        }

        console.log("✅ [STUDENT QUIZ API] Found attempt:", attempt.id);
        console.log("✅ [STUDENT QUIZ API] Quiz questions:", attempt.quiz.questions.length);

        return NextResponse.json(attempt);

    } catch (error) {
        console.error("❌ [STUDENT QUIZ API] Error fetching quiz attempt:", error);

        if (error instanceof Error) {
            console.error("❌ [STUDENT QUIZ API] Error details:", error.message);
            console.error("❌ [STUDENT QUIZ API] Stack trace:", error.stack);
        }

        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}