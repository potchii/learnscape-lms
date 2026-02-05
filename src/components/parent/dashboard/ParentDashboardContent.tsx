"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertSystem } from "./AlertSystem";
import { useParentDashboardContent } from "@/hooks/use-dashboard-data";

interface Student {
    id: string;
    studentNumber: string;
    user: {
        firstName: string;
        lastName: string;
    };
    section: {
        name: string;
        gradeLevel: number;
    };
}

interface Alert {
    id: string;
    message: string;
    viewed: boolean;
    createdAt: Date;
}

interface Assignment {
    id: string;
    title: string;
    dueDate: Date;
    className: string;
    teacherName: string;
    studentSubmissions: Array<{
        studentId: string;
        studentName: string;
        status: string;
        submittedAt: Date | null;
    }>;
}

interface Announcement {
    id: string;
    title: string;
    content: string;
    createdAt: Date;
    teacherName: string;
    className: string | null;
}

interface AttendanceSummary {
    studentId: string;
    studentName: string;
    presentDays: number;
    totalDays: number;
    attendanceRate: number;
    recentStatus: string;
}

interface ParentDashboardContentProps {
    parentId: string;
    students: Student[];
    initialAlerts: Alert[];
}

export function ParentDashboardContent({ parentId, students, initialAlerts }: ParentDashboardContentProps) {
    const { data, isLoading, error, refetch } = useParentDashboardContent(parentId);

    if (isLoading) {
        return <ParentDashboardSkeleton />;
    }

    if (error) {
        return (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
        return <ParentDashboardSkeleton />;
    }

    return (
        <>
            {/* Alert System */}
            <div className="mb-8">
                <AlertSystem
                    parentId={parentId}
                    initialAlerts={initialAlerts}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Student Overview */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Student Overview</CardTitle>
                            <CardDescription>
                                Academic progress for your children
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                {students.map((student) => {
                                    const studentAssignments = data.assignments.filter((assignment: Assignment) =>
                                        assignment.studentSubmissions.some((sub: any) => sub.studentId === student.id)
                                    );
                                    const completedAssignments = studentAssignments.filter((assignment: Assignment) =>
                                        assignment.studentSubmissions.some((sub: any) =>
                                            sub.studentId === student.id && sub.status === 'SUBMITTED'
                                        )
                                    );
                                    const attendanceData = data.attendanceSummary.find((att: AttendanceSummary) => att.studentId === student.id);

                                    return (
                                        <div key={student.id} className="border border-gray-200 rounded-lg p-4">
                                            <div className="flex items-center justify-between mb-4">
                                                <div>
                                                    <h3 className="font-semibold text-lg text-gray-900">
                                                        {student.user.firstName} {student.user.lastName}
                                                    </h3>
                                                    <p className="text-sm text-gray-600">
                                                        Grade {student.section.gradeLevel} • {student.section.name}
                                                    </p>
                                                </div>
                                                <Link
                                                    href={`/parent/students/${student.id}`}
                                                    className="text-blue-600 hover:text-blue-800 font-medium"
                                                >
                                                    View Details
                                                </Link>
                                            </div>

                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                <div className="text-center">
                                                    <div className="text-2xl font-bold text-blue-600">
                                                        {completedAssignments.length}/{studentAssignments.length}
                                                    </div>
                                                    <div className="text-xs text-gray-500">Assignments</div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-2xl font-bold text-green-600">
                                                        {attendanceData?.attendanceRate || 0}%
                                                    </div>
                                                    <div className="text-xs text-gray-500">Attendance</div>
                                                </div>
                                                <div className="text-center">
                                                    <Badge variant={attendanceData?.recentStatus === 'PRESENT' ? 'default' : 'destructive'}>
                                                        {attendanceData?.recentStatus || 'N/A'}
                                                    </Badge>
                                                    <div className="text-xs text-gray-500 mt-1">Recent Status</div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Upcoming Deadlines */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Upcoming Deadlines</CardTitle>
                            <CardDescription>
                                Assignments due soon for your children
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {data.assignments.length > 0 ? (
                                <div className="space-y-4">
                                    {data.assignments.slice(0, 5).map((assignment: Assignment) => (
                                        <div key={assignment.id} className="flex items-start justify-between p-4 border border-gray-200 rounded-lg">
                                            <div className="flex-1">
                                                <h4 className="font-medium text-gray-900">{assignment.title}</h4>
                                                <p className="text-sm text-gray-600">
                                                    {assignment.className} • {assignment.teacherName}
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    Due: {new Date(assignment.dueDate).toLocaleDateString()}
                                                </p>
                                                <div className="flex flex-wrap gap-2 mt-2">
                                                    {assignment.studentSubmissions.map((submission: any) => (
                                                        <Badge
                                                            key={submission.studentId}
                                                            variant={submission.status === 'SUBMITTED' ? 'default' : 'destructive'}
                                                        >
                                                            {submission.studentName}: {submission.status}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    {data.assignments.length > 5 && (
                                        <div className="text-center pt-4">
                                            <Link
                                                href="/parent/assignments"
                                                className="text-blue-600 hover:text-blue-800 font-medium"
                                            >
                                                View all {data.assignments.length} assignments →
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center py-8 text-gray-500">
                                    <div className="text-4xl mb-2">📅</div>
                                    <p>No upcoming assignments</p>
                                    <p className="text-sm">All caught up!</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    {/* Attendance Summary */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Attendance Summary</CardTitle>
                            <CardDescription>
                                Recent attendance for your children
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {data.attendanceSummary.map((attendance: AttendanceSummary) => (
                                    <div key={attendance.studentId} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                                        <div>
                                            <p className="font-medium text-gray-900">{attendance.studentName}</p>
                                            <p className="text-sm text-gray-600">
                                                {attendance.presentDays}/{attendance.totalDays} days
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-lg font-bold text-gray-900">
                                                {attendance.attendanceRate}%
                                            </div>
                                            <Badge variant={attendance.attendanceRate >= 90 ? 'default' : 'destructive'}>
                                                {attendance.recentStatus}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Announcements */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Announcements</CardTitle>
                            <CardDescription>
                                Latest updates from teachers
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {data.announcements.length > 0 ? (
                                <div className="space-y-4">
                                    {data.announcements.slice(0, 4).map((announcement: Announcement) => (
                                        <div key={announcement.id} className="p-3 border border-gray-200 rounded-lg">
                                            <h4 className="font-medium text-gray-900 mb-1">{announcement.title}</h4>
                                            <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                                                {announcement.content}
                                            </p>
                                            <div className="flex items-center justify-between text-xs text-gray-500">
                                                <span>{announcement.teacherName}</span>
                                                <span>{new Date(announcement.createdAt).toLocaleDateString()}</span>
                                            </div>
                                            {announcement.className && (
                                                <Badge variant="outline" className="mt-2">
                                                    {announcement.className}
                                                </Badge>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8 text-gray-500">
                                    <div className="text-4xl mb-2">📢</div>
                                    <p>No recent announcements</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

function ParentDashboardSkeleton() {
    return (
        <>
            {/* Alert System Skeleton */}
            <div className="mb-8">
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="h-6 bg-gray-200 rounded animate-pulse w-48"></div>
                            <div className="h-8 bg-gray-200 rounded animate-pulse w-32"></div>
                        </div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-64 mt-2"></div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {[...Array(2)].map((_, i) => (
                                <div key={i} className="h-16 bg-gray-200 rounded animate-pulse"></div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column Skeleton */}
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="h-6 bg-gray-200 rounded animate-pulse w-32"></div>
                            <div className="h-4 bg-gray-200 rounded animate-pulse w-48 mt-2"></div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                {[...Array(2)].map((_, i) => (
                                    <div key={i} className="border border-gray-200 rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-4">
                                            <div>
                                                <div className="h-5 bg-gray-200 rounded animate-pulse w-32 mb-2"></div>
                                                <div className="h-4 bg-gray-200 rounded animate-pulse w-24"></div>
                                            </div>
                                            <div className="h-6 bg-gray-200 rounded animate-pulse w-20"></div>
                                        </div>
                                        <div className="grid grid-cols-3 gap-4">
                                            {[...Array(3)].map((_, j) => (
                                                <div key={j} className="text-center">
                                                    <div className="h-8 bg-gray-200 rounded animate-pulse mb-1"></div>
                                                    <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div className="h-6 bg-gray-200 rounded animate-pulse w-40"></div>
                            <div className="h-4 bg-gray-200 rounded animate-pulse w-56 mt-2"></div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {[...Array(3)].map((_, i) => (
                                    <div key={i} className="h-20 bg-gray-200 rounded animate-pulse"></div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column Skeleton */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="h-6 bg-gray-200 rounded animate-pulse w-36"></div>
                            <div className="h-4 bg-gray-200 rounded animate-pulse w-48 mt-2"></div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {[...Array(2)].map((_, i) => (
                                    <div key={i} className="h-16 bg-gray-200 rounded animate-pulse"></div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div className="h-6 bg-gray-200 rounded animate-pulse w-40"></div>
                            <div className="h-4 bg-gray-200 rounded animate-pulse w-44 mt-2"></div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {[...Array(3)].map((_, i) => (
                                    <div key={i} className="h-20 bg-gray-200 rounded animate-pulse"></div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}