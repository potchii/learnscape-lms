import { requireSession } from "@/lib/session";
import prisma from "@/lib/prisma";
import { ParentDashboardContent } from "@/components/parent/dashboard/ParentDashboardContent";

export default async function ParentDashboardPage() {
    const session = await requireSession(['PARENT']);

    // Lightweight query - only essential data for initial render
    const parent = await prisma.parent.findUnique({
        where: { userId: session.user.id },
        select: {
            id: true,
            user: {
                select: {
                    firstName: true,
                    lastName: true,
                },
            },
            students: {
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
                            name: true,
                            gradeLevel: true,
                        },
                    },
                },
            },
            alerts: {
                where: {
                    viewed: false
                },
                select: {
                    id: true,
                    message: true,
                    viewed: true,
                    createdAt: true,
                },
                orderBy: { createdAt: 'desc' },
                take: 5,
            },
        },
    });

    if (!parent) {
        return (
            <div className="container mx-auto p-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-red-800">Parent Record Not Found</h2>
                    <p className="text-red-600">We couldn't find your parent information.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                {/* Header - Server Rendered for SEO */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Parent Dashboard
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Welcome back, {parent.user.firstName}! Monitor your children's academic progress
                    </p>
                </div>

                {/* Quick Stats - Server Rendered */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 h-12 w-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                                <span className="text-xl">👨‍👩‍👧‍👦</span>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-sm font-medium text-gray-900">My Children</h3>
                                <div className="text-2xl font-bold text-gray-900">{parent.students.length}</div>
                                <p className="text-sm text-gray-500">Students</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 h-12 w-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                                <span className="text-xl">🏫</span>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-sm font-medium text-gray-900">Grade Levels</h3>
                                <div className="text-2xl font-bold text-gray-900">
                                    {new Set(parent.students.map(s => s.section.gradeLevel)).size}
                                </div>
                                <p className="text-sm text-gray-500">Different grades</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 h-12 w-12 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center">
                                <span className="text-xl">🔔</span>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-sm font-medium text-gray-900">New Alerts</h3>
                                <div className="text-2xl font-bold text-gray-900">{parent.alerts.length}</div>
                                <p className="text-sm text-gray-500">Unread</p>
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
                                    {new Set(parent.students.map(s => s.section.name)).size}
                                </div>
                                <p className="text-sm text-gray-500">Class sections</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Dynamic Content - Client Component */}
                <ParentDashboardContent
                    parentId={parent.id}
                    students={parent.students}
                    initialAlerts={parent.alerts}
                />
            </div>
        </div>
    );
}
}