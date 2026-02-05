"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTeacherDashboardContent } from "@/hooks/use-dashboard-data";

interface TeacherClass {
    id: string;
    subjectName: string;
    section: {
        name: string;
        gradeLevel: number;
    };
}

interface PendingSubmission {
    id: string;
    assignmentId: string;
    assignmentTitle: string;
    className: string;
    studentName: string;
    submittedAt: Date;
}

interface UpcomingDeadline {
    id: string;
    title: string;
    dueDate: Date;
    className: string;
    sectionName: string;
    submissionCount: number;
}

interface TeacherDashboardContentProps {
    teacherId: string;
    classes: TeacherClass[];
}

export function TeacherDashboardContent({ teacherId, classes }: TeacherDashboardContentProps) {
    const { data, isLoading, error, refetch } = useTeacherDashboardContent(teacherId);

    if (isLoading) {
        return <TeacherDashboardSkeleton />;
    }

    if (error) {
        return (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="col-span-3 bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                    <p className="text-red-600">Failed to load dashboard: {error.message}</p>
                    <Button
                        onClick={() => refetch()}
                        variant="outline"
                        className="mt-4"
                    >
                        Try again
                    </Button>
                </div>
            </div>
        );
    }

    if (!data) {
        return <TeacherDashboardSkeleton />;
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
                {/* Pending Submissions */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                            <span>Pending Submissions</span>
                            <Badge variant="destructive">
                                {data.pendingSubmissions.length} pending
                            </Badge>
                        </CardTitle>
                        <CardDescription>
                            Student work waiting for your review
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {data.pendingSubmissions.length > 0 ? (
                            <div className="space-y-4">
                                {data.pendingSubmissions.slice(0, 5).map((submission: PendingSubmission) => (
                                    <div key={submission.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                                        <div className="flex-1">
                                            <h3 className="font-medium text-gray-900">{submission.assignmentTitle}</h3>
                                            <p className="text-sm text-gray-600">
                                                {submission.studentName} • {submission.className}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                Submitted: {new Date(submission.submittedAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <Link
                                            href={`/teacher/assignments/${submission.assignmentId}/grading`}
                                            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
                                        >
                                            Grade
                                        </Link>
                                    </div>
                                ))}
                                {data.pendingSubmissions.length > 5 && (
                                    <div className="text-center pt-4">
                                        <Link
                                            href="/teacher/gradebook"
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                        >
                                            View all {data.pendingSubmissions.length} pending submissions →
                                        </Link>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500">
                                <div className="text-4xl mb-2">✅</div>
                                <p>No pending submissions</p>
                                <p className="text-sm">All caught up!</p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Upcoming Deadlines */}
                <Card>
                    <CardHeader>
                        <CardTitle>Upcoming Deadlines</CardTitle>
                        <CardDescription>
                            Assignment due dates in the next 7 days
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {data.upcomingDeadlines.length > 0 ? (
                            <div className="space-y-4">
                                {data.upcomingDeadlines.map((assignment: UpcomingDeadline) => (
                                    <div key={assignment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                                        <div className="flex-1">
                                            <h3 className="font-medium text-gray-900">{assignment.title}</h3>
                                            <p className="text-sm text-gray-600">
                                                {assignment.className} • {assignment.sectionName}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                Due: {new Date(assignment.dueDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-medium text-gray-900">
                                                {assignment.submissionCount} submissions
                                            </div>
                                            <Link
                                                href={`/teacher/assignments/${assignment.id}`}
                                                className="text-blue-600 hover:text-blue-800 text-sm"
                                            >
                                                View
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500">
                                <div className="text-4xl mb-2">📅</div>
                                <p>No upcoming deadlines</p>
                                <p className="text-sm">Next 7 days are clear</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
                {/* Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <Link
                                href="/teacher/dashboard/announcements/create"
                                className="flex items-center space-x-2 w-full p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <span className="text-xl">📢</span>
                                <span>Create Announcement</span>
                            </Link>
                            <Link
                                href="/teacher/dashboard/assignments/create"
                                className="flex items-center space-x-2 w-full p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <span className="text-xl">📝</span>
                                <span>Create Assignment</span>
                            </Link>
                            <Link
                                href="/teacher/gradebook"
                                className="flex items-center space-x-2 w-full p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <span className="text-xl">📊</span>
                                <span>View Gradebook</span>
                            </Link>
                            <Link
                                href="/teacher/attendance"
                                className="flex items-center space-x-2 w-full p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <span className="text-xl">✅</span>
                                <span>Take Attendance</span>
                            </Link>
                        </div>
                    </CardContent>
                </Card>

                {/* Class Summary */}
                <Card>
                    <CardHeader>
                        <CardTitle>My Classes</CardTitle>
                        <CardDescription>
                            Quick access to your subjects
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {classes.map((classItem) => (
                                <div key={classItem.id} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                                    <div>
                                        <p className="font-medium text-gray-900">{classItem.subjectName}</p>
                                        <p className="text-sm text-gray-600">
                                            Grade {classItem.section.gradeLevel} • {classItem.section.name}
                                        </p>
                                    </div>
                                    <Link
                                        href={`/teacher/classes/${classItem.id}`}
                                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                    >
                                        Manage
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function TeacherDashboardSkeleton() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Skeleton */}
            <div className="lg:col-span-2 space-y-8">
                {/* Pending Submissions Skeleton */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="h-6 bg-gray-200 rounded animate-pulse w-40"></div>
                            <div className="h-5 bg-gray-200 rounded animate-pulse w-20"></div>
                        </div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-60 mt-2"></div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                    <div className="flex-1">
                                        <div className="h-5 bg-gray-200 rounded animate-pulse w-3/4 mb-2"></div>
                                        <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2 mb-1"></div>
                                        <div className="h-3 bg-gray-200 rounded animate-pulse w-1/3"></div>
                                    </div>
                                    <div className="h-8 bg-gray-200 rounded animate-pulse w-16"></div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Upcoming Deadlines Skeleton */}
                <Card>
                    <CardHeader>
                        <div className="h-6 bg-gray-200 rounded animate-pulse w-40"></div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-60 mt-2"></div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[...Array(2)].map((_, i) => (
                                <div key={i} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                    <div className="flex-1">
                                        <div className="h-5 bg-gray-200 rounded animate-pulse w-3/4 mb-2"></div>
                                        <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2 mb-1"></div>
                                        <div className="h-3 bg-gray-200 rounded animate-pulse w-1/3"></div>
                                    </div>
                                    <div className="text-right">
                                        <div className="h-4 bg-gray-200 rounded animate-pulse w-20 mb-1"></div>
                                        <div className="h-3 bg-gray-200 rounded animate-pulse w-12"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Sidebar Skeleton */}
            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <div className="h-6 bg-gray-200 rounded animate-pulse w-32"></div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {[...Array(4)].map((_, i) => (
                                <div key={i} className="h-12 bg-gray-200 rounded animate-pulse"></div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="h-6 bg-gray-200 rounded animate-pulse w-24"></div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-40 mt-2"></div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                                    <div className="flex-1">
                                        <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4 mb-1"></div>
                                        <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2"></div>
                                    </div>
                                    <div className="h-6 bg-gray-200 rounded animate-pulse w-16"></div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}