import { NextRequest, NextResponse } from "next/server";
import { requireSession } from "@/lib/session";
import prisma from "@/lib/prisma";

/**
 * GET /api/teacher/dashboard/content
 * Fetches dashboard content for a teacher
 */
export async function GET(request: NextRequest) {
    try {
        const session = await requireSession(['TEACHER']);
        const { searchParams } = new URL(request.url);
        const teacherId = searchParams.get('teacherId');

        if (!teacherId) {
            return NextResponse.json(
                { error: 'Teacher ID is required' },
                { status: 400 }
            );
        }

        // Verify teacher belongs to current user
        const teacher = await prisma.teacher.findFirst({
            where: {
                id: teacherId,
                userId: session.user.id
            }
        });

        if (!teacher) {
            return NextResponse.json(
                { error: 'Teacher not found or access denied' },
                { status: 404 }
            );
        }

        // Get pending submissions
        const pendingSubmissions = await prisma.assignmentSubmission.findMany({
            where: {
                assignment: {
                    class: {
                        teacherId: teacherId
                    }
                },
                status: 'SUBMITTED'
            },
            include: {
                assignment: {
                    select: {
                        id: true,
                        title: true,
                        class: {
                            select: {
                                subjectName: true
                            }
                        }
                    }
                },
                student: {
                    include: {
                        user: {
                            select: {
                                firstName: true,
                                lastName: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                submittedAt: 'asc'
            },
            take: 20
        });

        // Get upcoming deadlines (next 7 days)
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);

        const upcomingDeadlines = await prisma.assignment.findMany({
            where: {
                class: {
                    teacherId: teacherId
                },
                status: 'PUBLISHED',
                dueDate: {
                    gte: new Date(),
                    lte: nextWeek
                }
            },
            include: {
                class: {
                    select: {
                        subjectName: true,
                        section: {
                            select: {
                                name: true
                            }
                        }
                    }
                },
                submissions: {
                    select: {
                        id: true
                    }
                }
            },
            orderBy: {
                dueDate: 'asc'
            },
            take: 10
        });

        // Get total assignments count
        const totalAssignments = await prisma.assignment.count({
            where: {
                class: {
                    teacherId: teacherId
                }
            }
        });

        // Format data
        const formattedPendingSubmissions = pendingSubmissions.map(submission => ({
            id: submission.id,
            assignmentId: submission.assignment.id,
            assignmentTitle: submission.assignment.title,
            className: submission.assignment.class.subjectName,
            studentName: `${submission.student.user.firstName} ${submission.student.user.lastName}`,
            submittedAt: submission.submittedAt || submission.createdAt
        }));

        const formattedUpcomingDeadlines = upcomingDeadlines.map(assignment => ({
            id: assignment.id,
            title: assignment.title,
            dueDate: assignment.dueDate,
            className: assignment.class.subjectName,
            sectionName: assignment.class.section.name,
            submissionCount: assignment.submissions.length
        }));

        const stats = {
            totalPendingSubmissions: pendingSubmissions.length,
            upcomingDeadlinesCount: upcomingDeadlines.length,
            totalAssignments
        };

        return NextResponse.json({
            pendingSubmissions: formattedPendingSubmissions,
            upcomingDeadlines: formattedUpcomingDeadlines,
            stats
        });

    } catch (error) {
        console.error('Error fetching teacher dashboard content:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}