import { NextRequest, NextResponse } from "next/server";
import { requireSession } from "@/lib/session";
import prisma from "@/lib/prisma";

/**
 * GET /api/parent/dashboard/content
 * Fetches dashboard content for a parent
 */
export async function GET(request: NextRequest) {
    try {
        const session = await requireSession(['PARENT']);
        const { searchParams } = new URL(request.url);
        const parentId = searchParams.get('parentId');

        if (!parentId) {
            return NextResponse.json(
                { error: 'Parent ID is required' },
                { status: 400 }
            );
        }

        // Verify parent belongs to current user
        const parent = await prisma.parent.findFirst({
            where: {
                id: parentId,
                userId: session.user.id
            },
            include: {
                students: {
                    select: {
                        id: true,
                        user: {
                            select: {
                                firstName: true,
                                lastName: true
                            }
                        }
                    }
                }
            }
        });

        if (!parent) {
            return NextResponse.json(
                { error: 'Parent not found or access denied' },
                { status: 404 }
            );
        }

        const studentIds = parent.students.map(student => student.id);

        // Get assignments for all students
        const assignments = await prisma.assignment.findMany({
            where: {
                class: {
                    section: {
                        students: {
                            some: {
                                id: { in: studentIds },
                            },
                        },
                    },
                },
                status: 'PUBLISHED',
                dueDate: {
                    gte: new Date()
                }
            },
            include: {
                class: {
                    include: {
                        teacher: {
                            include: {
                                user: {
                                    select: {
                                        firstName: true,
                                        lastName: true,
                                    },
                                },
                            },
                        },
                    },
                },
                submissions: {
                    where: {
                        studentId: { in: studentIds },
                    },
                    include: {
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
                    }
                },
            },
            orderBy: { dueDate: 'asc' },
            take: 10,
        });

        // Get recent announcements
        const announcements = await prisma.announcement.findMany({
            where: {
                OR: [
                    { class: null }, // School-wide announcements
                    {
                        class: {
                            section: {
                                students: {
                                    some: {
                                        id: { in: studentIds },
                                    },
                                },
                            },
                        },
                    },
                ],
            },
            include: {
                teacher: {
                    include: {
                        user: {
                            select: {
                                firstName: true,
                                lastName: true,
                            },
                        },
                    },
                },
                class: {
                    select: {
                        subjectName: true
                    }
                },
            },
            orderBy: { createdAt: 'desc' },
            take: 5,
        });

        // Get attendance summary for each student (last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const attendanceData = await Promise.all(
            parent.students.map(async (student) => {
                const attendance = await prisma.attendance.findMany({
                    where: {
                        studentId: student.id,
                        date: {
                            gte: thirtyDaysAgo
                        }
                    },
                    orderBy: {
                        date: 'desc'
                    }
                });

                const totalDays = attendance.length;
                const presentDays = attendance.filter(att => att.status === 'PRESENT').length;
                const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;
                const recentStatus = attendance[0]?.status || 'N/A';

                return {
                    studentId: student.id,
                    studentName: `${student.user.firstName} ${student.user.lastName}`,
                    presentDays,
                    totalDays,
                    attendanceRate,
                    recentStatus
                };
            })
        );

        // Get recent alerts
        const alerts = await prisma.parentAlert.findMany({
            where: {
                parentId: parentId
            },
            orderBy: { createdAt: 'desc' },
            take: 10,
        });

        // Format data
        const formattedAssignments = assignments.map(assignment => ({
            id: assignment.id,
            title: assignment.title,
            dueDate: assignment.dueDate,
            className: assignment.class.subjectName,
            teacherName: `${assignment.class.teacher.user.firstName} ${assignment.class.teacher.user.lastName}`,
            studentSubmissions: assignment.submissions.map(submission => ({
                studentId: submission.studentId,
                studentName: `${submission.student.user.firstName} ${submission.student.user.lastName}`,
                status: submission.status,
                submittedAt: submission.submittedAt
            }))
        }));

        const formattedAnnouncements = announcements.map(announcement => ({
            id: announcement.id,
            title: announcement.title,
            content: announcement.content,
            createdAt: announcement.createdAt,
            teacherName: `${announcement.teacher.user.firstName} ${announcement.teacher.user.lastName}`,
            className: announcement.class?.subjectName || null
        }));

        const formattedAlerts = alerts.map(alert => ({
            id: alert.id,
            message: alert.message,
            createdAt: alert.createdAt
        }));

        return NextResponse.json({
            assignments: formattedAssignments,
            announcements: formattedAnnouncements,
            attendanceSummary: attendanceData,
            alerts: formattedAlerts
        });

    } catch (error) {
        console.error('Error fetching parent dashboard content:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}