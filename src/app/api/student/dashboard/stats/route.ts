import { NextRequest, NextResponse } from "next/server";
import { requireSession } from "@/lib/session";
import prisma from "@/lib/prisma";

/**
 * GET /api/student/dashboard/stats
 * Fetches dashboard statistics for a student
 */
export async function GET(request: NextRequest) {
    try {
        const session = await requireSession(['STUDENT']);
        const { searchParams } = new URL(request.url);
        const studentId = searchParams.get('studentId');

        if (!studentId) {
            return NextResponse.json(
                { error: 'Student ID is required' },
                { status: 400 }
            );
        }

        // Verify student belongs to current user
        const student = await prisma.student.findFirst({
            where: {
                id: studentId,
                userId: session.user.id
            }
        });

        if (!student) {
            return NextResponse.json(
                { error: 'Student not found or access denied' },
                { status: 404 }
            );
        }

        // Get upcoming assignments
        const assignments = await prisma.assignment.findMany({
            where: {
                class: {
                    section: {
                        students: {
                            some: { id: studentId }
                        }
                    }
                },
                status: "PUBLISHED",
                dueDate: {
                    gte: new Date(),
                },
            },
            include: {
                submissions: {
                    where: {
                        studentId: studentId,
                    },
                },
            },
            orderBy: {
                dueDate: 'asc',
            },
            take: 50, // Limit for performance
        });

        // Calculate stats
        const now = new Date();
        let totalPending = 0;
        let overdueCount = 0;

        assignments.forEach(assignment => {
            const submission = assignment.submissions[0];
            const dueDate = new Date(assignment.dueDate);

            if (!submission || submission.status === 'NOT_SUBMITTED') {
                if (dueDate < now) {
                    overdueCount++;
                } else {
                    totalPending++;
                }
            }
        });

        // Get recent grades for average calculation
        const recentGrades = await prisma.grade.findMany({
            where: {
                studentId: studentId,
                gradedAt: {
                    gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
                }
            },
            select: {
                score: true
            }
        });

        const averageGrade = recentGrades.length > 0
            ? Math.round(recentGrades.reduce((sum, grade) => sum + grade.score, 0) / recentGrades.length)
            : 0;

        // Get completed assignments this week
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        weekStart.setHours(0, 0, 0, 0);

        const completedThisWeek = await prisma.assignmentSubmission.count({
            where: {
                studentId: studentId,
                status: {
                    in: ['SUBMITTED', 'GRADED']
                },
                submittedAt: {
                    gte: weekStart
                }
            }
        });

        const stats = {
            totalPending,
            overdueCount,
            averageGrade,
            completedThisWeek,
        };

        return NextResponse.json(stats);

    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}