"use client";

import { useStudentDashboardStats } from "@/hooks/use-dashboard-data";

interface DashboardStatsProps {
    studentId: string;
}

export function DashboardStats({ studentId }: DashboardStatsProps) {
    const { data: stats, isLoading, error, refetch } = useStudentDashboardStats(studentId);

    if (isLoading) {
        return <StatsLoadingSkeleton />;
    }

    if (error) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="col-span-4 bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                    <p className="text-red-600">Failed to load stats: {error.message}</p>
                    <button
                        onClick={() => refetch()}
                        className="mt-2 text-red-700 hover:text-red-900 underline"
                    >
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    if (!stats) {
        return <StatsLoadingSkeleton />;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <StatCard
                title="Pending Tasks"
                value={stats.totalPending}
                subtitle="To be completed"
                color="red"
                icon="📝"
            />
            <StatCard
                title="Overdue"
                value={stats.overdueCount}
                subtitle="Past due date"
                color="orange"
                icon="⏰"
            />
            <StatCard
                title="Average Grade"
                value={`${stats.averageGrade}%`}
                subtitle="Current standing"
                color="blue"
                icon="📊"
            />
            <StatCard
                title="Completed"
                value={stats.completedThisWeek}
                subtitle="This week"
                color="green"
                icon="✅"
            />
        </div>
    );
}

interface StatCardProps {
    title: string;
    value: string | number;
    subtitle: string;
    color: 'red' | 'orange' | 'blue' | 'green';
    icon: string;
}

function StatCard({ title, value, subtitle, color, icon }: StatCardProps) {
    const colorClasses = {
        red: 'bg-red-100 text-red-600',
        orange: 'bg-orange-100 text-orange-600',
        blue: 'bg-blue-100 text-blue-600',
        green: 'bg-green-100 text-green-600',
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
                <div className={`flex-shrink-0 h-12 w-12 ${colorClasses[color]} rounded-lg flex items-center justify-center`}>
                    <span className="text-xl">{icon}</span>
                </div>
                <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">{title}</h3>
                    <div className="text-2xl font-bold text-gray-900">{value}</div>
                    <p className="text-sm text-gray-500">{subtitle}</p>
                </div>
            </div>
        </div>
    );
}

function StatsLoadingSkeleton() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="ml-4 flex-1">
                            <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                            <div className="h-6 bg-gray-200 rounded animate-pulse mb-1"></div>
                            <div className="h-3 bg-gray-200 rounded animate-pulse w-2/3"></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}