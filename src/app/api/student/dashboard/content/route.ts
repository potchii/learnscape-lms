import { NextRequest, NextResponse } from "next/server";
import { requireSession } from "@/lib/session";
import prisma from "@/lib/prisma";

/**
 * GET /api/student/dashboard/content
 * Fetches dashboard content (tasks and activity) for a student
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

        // Get upcoming assignments and quizzes
        const [assignments, quizzes] = await Promise.all([
            // Assignments
            prisma.assignment.findMany({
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
                    class: {
                        select: {
                            subjectName: true,
                        },
                    },
                    submissions: {
                        where: {
                            studentId: studentId,
                        },
                        select: {
                            status: true,
                        }
                    },
                },
                orderBy: {
                    dueDate: 'asc',
                },
                take: 10,
            }),
            // Quizzes
            prisma.quiz.findMany({
                where: {
                    class: {
                        section: {
                            students: {
                                some: { id: studentId }
                            }
                        }
                    },
                    status: "PUBLISHED", // Use status instead of isActive
                    dueDate: {
                        gte: new Date(),
                    },
                },
                include: {
                    class: {
                        select: {
                            subjectName: true,
                        },
                    },
                    attempts: {
                        where: {
                            studentId: studentId,
                        },
                        select: {
                            submittedAt: true,
                        }
                    },
                },
                orderBy: {
                    dueDate: 'asc',
                },
                take: 10,
            })
        ]);

        // Format upcoming tasks
        const now = new Date();
        const upcomingTasks = [
            ...assignments.map(assignment => {
                const submission = assignment.submissions[0];
                const dueDate = new Date(assignment.dueDate);
                const daysUntilDue = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

                let status: 'PENDING' | 'SUBMITTED' | 'OVERDUE' = 'PENDING';
                if (submission && submission.status !== 'NOT_SUBMITTED') {
                    status = 'SUBMITTED';
                } else if (dueDate < now) {
                    status = 'OVERDUE';
                }

                let priority: 'HIGH' | 'MEDIUM' | 'LOW' = 'LOW';
                if (daysUntilDue <= 1) priority = 'HIGH';
                else if (daysUntilDue <= 3) priority = 'MEDIUM';

                return {
                    id: assignment.id,
                    title: assignment.title,
                    type: 'ASSIGNMENT' as const,
                    dueDate: assignment.dueDate,
                    subject: assignment.class.subjectName,
                    subjectColor: getClassColor(assignment.class.subjectName),
                    status,
                    priority,
                };
            }),
            ...quizzes.map(quiz => {
                const attempt = quiz.attempts[0];
                const dueDate = new Date(quiz.dueDate);
                const daysUntilDue = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

                let status: 'PENDING' | 'SUBMITTED' | 'OVERDUE' = 'PENDING';
                if (attempt && attempt.submittedAt) {
                    status = 'SUBMITTED';
                } else if (dueDate < now) {
                    status = 'OVERDUE';
                }

                let priority: 'HIGH' | 'MEDIUM' | 'LOW' = 'LOW';
                if (daysUntilDue <= 1) priority = 'HIGH';
                else if (daysUntilDue <= 3) priority = 'MEDIUM';

                return {
                    id: quiz.id,
                    title: quiz.title,
                    type: 'QUIZ' as const,
                    dueDate: quiz.dueDate,
                    subject: quiz.class.subjectName,
                    subjectColor: getClassColor(quiz.class.subjectName),
                    status,
                    priority,
                };
            })
        ].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

        // Get recent activity (announcements, materials, grades)
        const [recentAnnouncements, recentMaterials, recentGrades] = await Promise.all([
            // Announcements
            prisma.announcement.findMany({
                where: {
                    OR: [
                        { classId: null },
                        {
                            class: {
                                section: {
                                    students: {
                                        some: { id: studentId }
                                    }
                                }
                            }
                        }
                    ]
                },
                include: {
                    class: {
                        select: {
                            id: true,
                            subjectName: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: 'desc',
                },
                take: 5,
            }),
            // Materials
            prisma.learningMaterial.findMany({
                where: {
                    class: {
                        section: {
                            students: {
                                some: { id: studentId }
                            }
                        }
                    }
                },
                include: {
                    class: {
                        select: {
                            id: true,
                            subjectName: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: 'desc',
                },
                take: 5,
            }),
            // Recent grades
            prisma.grade.findMany({
                where: {
                    studentId: studentId,
                    gradedAt: {
                        gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
                    }
                },
                include: {
                    class: {
                        select: {
                            id: true,
                            subjectName: true,
                        },
                    },
                    assignment: {
                        select: {
                            title: true,
                        }
                    }
                },
                orderBy: {
                    gradedAt: 'desc',
                },
                take: 3,
            })
        ]);

        // Format recent activity
        const recentActivity = [
            ...recentAnnouncements.map(announcement => ({
                id: announcement.id,
                type: 'ANNOUNCEMENT' as const,
                title: announcement.title,
                description: `New announcement in ${announcement.class?.subjectName || 'General'}`,
                subject: announcement.class?.subjectName || 'General',
                timestamp: announcement.createdAt,
                link: `/student/subjects/${announcement.class?.id || 'general'}`,
            })),
            ...recentMaterials.map(material => ({
                id: material.id,
                type: 'MATERIAL' as const,
                title: material.title,
                description: `New material uploaded in ${material.class?.subjectName || 'Unknown Subject'}`,
                subject: material.class?.subjectName || 'Unknown Subject',
                timestamp: material.createdAt,
                link: `/student/subjects/${material.class?.id || 'unknown'}`,
            })),
            ...recentGrades.map(grade => ({
                id: grade.id,
                type: 'GRADE' as const,
                title: grade.assignment?.title || 'Grade Updated',
                description: `Received ${grade.score}% in ${grade.class.subjectName}`,
                subject: grade.class.subjectName,
                timestamp: grade.gradedAt,
                link: `/student/subjects/${grade.class.id}/grades`,
            })),
        ].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).slice(0, 8);

        return NextResponse.json({
            upcomingTasks,
            recentActivity,
        });

    } catch (error) {
        console.error('Error fetching dashboard content:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

// Helper function to get class color
function getClassColor(subjectName: string): string {
    const colorMap: { [key: string]: string } = {
        mathematics: 'blue',
        math: 'blue',
        science: 'green',
        english: 'purple',
        reading: 'purple',
        writing: 'purple',
        history: 'orange',
        social: 'orange',
        geography: 'red',
        art: 'pink',
        music: 'indigo',
        'physical education': 'teal',
        pe: 'teal',
        sports: 'teal',
    };
    const normalizedName = subjectName.toLowerCase();
    return colorMap[normalizedName] || 'gray';
}