"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useStudentDashboardContent } from "@/hooks/use-dashboard-data";
import { formatTimeAgo, formatDueDate } from "@/lib/date-utils";

interface Task {
    id: string;
    title: string;
    type: 'ASSIGNMENT' | 'QUIZ';
    dueDate: string | Date;
    subject: string;
    subjectColor: string;
    status: 'PENDING' | 'SUBMITTED' | 'OVERDUE';
    priority: 'HIGH' | 'MEDIUM' | 'LOW';
}

interface Activity {
    id: string;
    type: 'ANNOUNCEMENT' | 'MATERIAL' | 'GRADE';
    title: string;
    description: string;
    subject: string;
    timestamp: string | Date;
    link: string;
}

interface DashboardContentProps {
    studentId: string;
}

export function DashboardContent({ studentId }: DashboardContentProps) {
    const { data, isLoading, error, refetch } = useStudentDashboardContent(studentId);

    if (isLoading) {
        return <DashboardContentSkeleton />;
    }

    if (error) {
        return (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="col-span-2 bg-red-50 border border-red-200 rounded-lg p-6 text-center">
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
        return <DashboardContentSkeleton />;
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming Tasks */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <span>Upcoming Tasks</span>
                        <Badge variant="secondary">
                            {data.upcomingTasks.length} tasks
                        </Badge>
                    </CardTitle>
                    <CardDescription>
                        Assignments and quizzes due soon
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {data.upcomingTasks.length > 0 ? (
                        <div className="space-y-4">
                            {data.upcomingTasks.slice(0, 5).map((task: Task) => (
                                <TaskCard key={task.id} task={task} />
                            ))}
                            {data.upcomingTasks.length > 5 && (
                                <div className="text-center pt-4">
                                    <Link
                                        href="/student/dashboard/assignments"
                                        className="text-blue-600 hover:text-blue-800 font-medium"
                                    >
                                        View all {data.upcomingTasks.length} tasks →
                                    </Link>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-500">
                            <div className="text-4xl mb-2">🎉</div>
                            <p>No upcoming tasks!</p>
                            <p className="text-sm">You're all caught up</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>
                        Latest updates from your classes
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {data.recentActivity.length > 0 ? (
                        <div className="space-y-4">
                            {data.recentActivity.slice(0, 6).map((activity: Activity) => (
                                <ActivityCard key={activity.id} activity={activity} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-500">
                            <div className="text-4xl mb-2">📭</div>
                            <p>No recent activity</p>
                            <p className="text-sm">Check back later for updates</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

function TaskCard({ task }: { task: Task }) {
    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'HIGH': return 'bg-red-100 text-red-800';
            case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
            case 'LOW': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'OVERDUE': return 'bg-red-100 text-red-800';
            case 'SUBMITTED': return 'bg-green-100 text-green-800';
            case 'PENDING': return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="flex items-start justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-medium text-gray-900">{task.title}</h4>
                    <Badge variant="outline" className={getPriorityColor(task.priority)}>
                        {task.priority}
                    </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-2">{task.subject}</p>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <span>{formatDueDate(task.dueDate)}</span>
                    <Badge variant="outline" className={getStatusColor(task.status)}>
                        {task.status}
                    </Badge>
                </div>
            </div>
            <Link
                href={task.type === 'ASSIGNMENT'
                    ? `/student/dashboard/assignments/${task.id}`
                    : `/student/quizzes/${task.id}`
                }
                className="ml-4 text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
                View
            </Link>
        </div>
    );
}

function ActivityCard({ activity }: { activity: Activity }) {
    const getActivityIcon = (type: string) => {
        switch (type) {
            case 'ANNOUNCEMENT': return '📢';
            case 'MATERIAL': return '📚';
            case 'GRADE': return '📊';
            default: return '📝';
        }
    };

    return (
        <Link
            href={activity.link}
            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
        >
            <div className="text-xl">{getActivityIcon(activity.type)}</div>
            <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900 truncate">{activity.title}</h4>
                <p className="text-sm text-gray-600 truncate">{activity.description}</p>
                <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs text-gray-500">{activity.subject}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">{formatTimeAgo(activity.timestamp)}</span>
                </div>
            </div>
        </Link>
    );
}

function DashboardContentSkeleton() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming Tasks Skeleton */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="h-6 bg-gray-200 rounded animate-pulse w-32"></div>
                        <div className="h-5 bg-gray-200 rounded animate-pulse w-16"></div>
                    </div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-48 mt-2"></div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="p-4 border border-gray-200 rounded-lg">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="h-5 bg-gray-200 rounded animate-pulse w-3/4 mb-2"></div>
                                        <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2 mb-2"></div>
                                        <div className="h-3 bg-gray-200 rounded animate-pulse w-1/3"></div>
                                    </div>
                                    <div className="h-8 bg-gray-200 rounded animate-pulse w-12 ml-4"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Recent Activity Skeleton */}
            <Card>
                <CardHeader>
                    <div className="h-6 bg-gray-200 rounded animate-pulse w-32"></div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-48 mt-2"></div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="flex items-start space-x-3 p-3 rounded-lg">
                                <div className="h-6 w-6 bg-gray-200 rounded animate-pulse"></div>
                                <div className="flex-1">
                                    <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4 mb-2"></div>
                                    <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2 mb-1"></div>
                                    <div className="h-3 bg-gray-200 rounded animate-pulse w-1/3"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}