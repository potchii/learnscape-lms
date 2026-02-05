// src/app/teacher/dashboard/page.tsx
import { requireSession } from "@/lib/session";
import prisma from "@/lib/prisma";
import { TeacherDashboardContent } from "@/components/teacher/dashboard/TeacherDashboardContent";

export default async function TeacherDashboardPage() {
    const session = await requireSession(["TEACHER"]);

    // Lightweight query - only essential data for initial render
    const teacher = await prisma.teacher.findFirst({
        where: { userId: session.user.id },
        select: {
            id: true,
            user: {
                select: {
                    firstName: true,
                    lastName: true,
                },
            },
            classes: {
                select: {
                    id: true,
                    subjectName: true,
                    section: {
                        select: {
                            name: true,
                            gradeLevel: true,
                        },
                    },
                },
            },
        },
    });

    if (!teacher) {
        return (
            <div className="container mx-auto p-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-red-800">Teacher Record Not Found</h2>
                    <p className="text-red-600">We couldn't find your teacher information.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header - Server Rendered for SEO */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Teacher Dashboard</h1>
                <p className="text-gray-600 mt-2">
                    Welcome back, {teacher.user.firstName}! Overview of your teaching activities
                </p>
            </div>

            {/* Quick Stats - Server Rendered */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-xl">🏫</span>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-sm font-medium text-gray-900">My Classes</h3>
                            <div className="text-2xl font-bold text-gray-900">{teacher.classes.length}</div>
                            <p className="text-sm text-gray-500">Active subjects</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                            <span className="text-xl">👥</span>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-sm font-medium text-gray-900">Grade Levels</h3>
                            <div className="text-2xl font-bold text-gray-900">
                                {new Set(teacher.classes.map(c => c.section.gradeLevel)).size}
                            </div>
                            <p className="text-sm text-gray-500">Different grades</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-xl">📚</span>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-sm font-medium text-gray-900">Sections</h3>
                            <div className="text-2xl font-bold text-gray-900">
                                {new Set(teacher.classes.map(c => c.section.name)).size}
                            </div>
                            <p className="text-sm text-gray-500">Class sections</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Dynamic Content - Client Component */}
            <TeacherDashboardContent teacherId={teacher.id} classes={teacher.classes} />
        </div>
    );
}