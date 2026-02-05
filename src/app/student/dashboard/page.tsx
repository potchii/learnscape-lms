// src/app/student/dashboard/page.tsx
import { requireSession } from "@/lib/session";
import prisma from "@/lib/prisma";
import { DashboardStats } from "@/components/student/dashboard/DashboardStats";
import { DashboardContent } from "@/components/student/dashboard/DashboardContent";

interface StudentDashboardData {
    student: {
        id: string;
        studentNumber: string;
        user: {
            firstName: string;
            lastName: string;
        };
        section: {
            gradeLevel: number;
            name: string;
        };
    };
    initialStats?: {
        totalPending: number;
        overdueCount: number;
        averageGrade: number;
        completedThisWeek: number;
    };
}

export default async function StudentDashboardPage() {
    const session = await requireSession(["STUDENT", "ADMIN"]);

    // Lightweight query - only essential data for initial render
    const student = await prisma.student.findFirst({
        where: { userId: session.user.id },
        select: {
            id: true,
            studentNumber: true,
            user: {
                select: {
                    firstName: true,
                    lastName: true,
                },
            },
            section: {
                select: {
                    gradeLevel: true,
                    name: true,
                },
            },
        },
    });

    if (!student) {
        return (
            <div className="container mx-auto p-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-red-800">Student Record Not Found</h2>
                    <p className="text-red-600">We couldn't find your student information.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-6 max-w-7xl">
            {/* Header - Server Rendered for SEO */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-2">
                    Welcome back, {student.user.firstName}! • Grade {student.section.gradeLevel} • {student.section.name}
                </p>
            </div>

            {/* Stats - Client Component for real-time updates */}
            <DashboardStats studentId={student.id} />

            {/* Main Content - Client Component for interactivity */}
            <DashboardContent studentId={student.id} />
        </div>
    );
}

async function getDashboardData(studentId: string): Promise<DashboardData> {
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
            class: {
                select: {
                    subjectName: true,
                },
            },
            submissions: {
                where: {
                    studentId: studentId,
                },
            },
        },
        orderBy: {
            dueDate: 'asc',
        },
        take: 10,
    });

    // Format upcoming tasks
    const upcomingTasks = assignments.map(assignment => {
        const submission = assignment.submissions[0];
        const now = new Date();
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
    });

    // Get recent activity (announcements, materials, grades)
    const recentAnnouncements = await prisma.announcement.findMany({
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
                    subjectName: true,
                },
            },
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
        orderBy: {
            createdAt: 'desc',
        },
        take: 5,
    });

    const recentMaterials = await prisma.learningMaterial.findMany({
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
                    subjectName: true,
                },
            },
        },
        orderBy: {
            createdAt: 'desc',
        },
        take: 5,
    });

    // Format recent activity
    const recentActivity = [
        ...recentAnnouncements.map(announcement => ({
            id: announcement.id,
            type: 'ANNOUNCEMENT' as const,
            title: announcement.title,
            description: `New announcement in ${announcement.class?.subjectName || 'General'}`,
            subject: announcement.class?.subjectName || 'General',
            timestamp: announcement.createdAt,
            link: `/student/subjects/${announcement.classId || 'general'}`,
        })),
        ...recentMaterials.map(material => ({
            id: material.id,
            type: 'MATERIAL' as const,
            title: material.title,
            description: `New material uploaded in ${material.class?.subjectName}`,
            subject: material.class?.subjectName || 'Unknown',
            timestamp: material.createdAt,
            link: `/student/subjects/${material.classId}`,
        })),
    ].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).slice(0, 8);

    // Calculate stats
    const totalPending = upcomingTasks.filter(task => task.status === 'PENDING').length;
    const overdueCount = upcomingTasks.filter(task => task.status === 'OVERDUE').length;

    // Mock data for demo - in real app, calculate from actual grades
    const averageGrade = 85;
    const completedThisWeek = 3;

    return {
        upcomingTasks,
        recentActivity,
        stats: {
            totalPending,
            overdueCount,
            averageGrade,
            completedThisWeek,
        },
    };
}

// Reuse helper functions from home page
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