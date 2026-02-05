"use client";

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Student Dashboard Hooks
export function useStudentDashboardStats(studentId: string) {
    return useQuery({
        queryKey: ['student-dashboard-stats', studentId],
        queryFn: async () => {
            const response = await fetch(`/api/student/dashboard/stats?studentId=${studentId}`);
            if (!response.ok) {
                throw new Error('Failed to fetch dashboard stats');
            }
            return response.json();
        },
        staleTime: 2 * 60 * 1000, // 2 minutes
        gcTime: 5 * 60 * 1000, // 5 minutes
        enabled: !!studentId,
    });
}

export function useStudentDashboardContent(studentId: string) {
    return useQuery({
        queryKey: ['student-dashboard-content', studentId],
        queryFn: async () => {
            const response = await fetch(`/api/student/dashboard/content?studentId=${studentId}`);
            if (!response.ok) {
                throw new Error('Failed to fetch dashboard content');
            }
            return response.json();
        },
        staleTime: 3 * 60 * 1000, // 3 minutes
        gcTime: 10 * 60 * 1000, // 10 minutes
        enabled: !!studentId,
    });
}

// Teacher Dashboard Hooks
export function useTeacherDashboardContent(teacherId: string) {
    return useQuery({
        queryKey: ['teacher-dashboard-content', teacherId],
        queryFn: async () => {
            const response = await fetch(`/api/teacher/dashboard/content?teacherId=${teacherId}`);
            if (!response.ok) {
                throw new Error('Failed to fetch teacher dashboard content');
            }
            return response.json();
        },
        staleTime: 2 * 60 * 1000, // 2 minutes
        gcTime: 5 * 60 * 1000, // 5 minutes
        enabled: !!teacherId,
    });
}

// Parent Dashboard Hooks
export function useParentDashboardContent(parentId: string) {
    return useQuery({
        queryKey: ['parent-dashboard-content', parentId],
        queryFn: async () => {
            const response = await fetch(`/api/parent/dashboard/content?parentId=${parentId}`);
            if (!response.ok) {
                throw new Error('Failed to fetch parent dashboard content');
            }
            return response.json();
        },
        staleTime: 3 * 60 * 1000, // 3 minutes
        gcTime: 10 * 60 * 1000, // 10 minutes
        enabled: !!parentId,
    });
}

// Alert Management Hook
export function useMarkAlertAsViewed() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ alertId, parentId }: { alertId: string; parentId: string }) => {
            const response = await fetch('/api/parent/alerts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    alertId,
                    action: 'mark-viewed',
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to mark alert as viewed');
            }

            return response.json();
        },
        onSuccess: (_data, { parentId }) => {
            // Invalidate parent dashboard content to refresh alerts
            queryClient.invalidateQueries({
                queryKey: ['parent-dashboard-content', parentId],
            });
        },
    });
}

// Assignment Submission Hook
export function useSubmitAssignment() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ assignmentId, studentId, formData }: {
            assignmentId: string;
            studentId: string;
            formData: FormData;
        }) => {
            const response = await fetch('/api/student/assignments/submit', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Failed to submit assignment');
            }

            return response.json();
        },
        onSuccess: (_data, { studentId }) => {
            // Invalidate student dashboard data to refresh stats and content
            queryClient.invalidateQueries({
                queryKey: ['student-dashboard-stats', studentId],
            });
            queryClient.invalidateQueries({
                queryKey: ['student-dashboard-content', studentId],
            });
        },
    });
}

// Grade Assignment Hook (for teachers)
export function useGradeAssignment() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ submissionId, grade, feedback }: {
            submissionId: string;
            grade: number;
            feedback?: string;
        }) => {
            const response = await fetch('/api/teacher/assignments/grade', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    submissionId,
                    grade,
                    feedback,
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to grade assignment');
            }

            return response.json();
        },
        onSuccess: () => {
            // Invalidate teacher dashboard to refresh pending submissions
            queryClient.invalidateQueries({
                queryKey: ['teacher-dashboard-content'],
            });

            // Invalidate student data
            queryClient.invalidateQueries({
                queryKey: ['student-dashboard-stats'],
            });
            queryClient.invalidateQueries({
                queryKey: ['student-dashboard-content'],
            });
        },
    });
}

// Prefetch Functions for Route Optimization
export function usePrefetchDashboardData() {
    const queryClient = useQueryClient();

    const prefetchStudentDashboard = (studentId: string) => {
        queryClient.prefetchQuery({
            queryKey: ['student-dashboard-stats', studentId],
            queryFn: async () => {
                const response = await fetch(`/api/student/dashboard/stats?studentId=${studentId}`);
                if (!response.ok) throw new Error('Failed to fetch stats');
                return response.json();
            },
            staleTime: 2 * 60 * 1000,
        });

        queryClient.prefetchQuery({
            queryKey: ['student-dashboard-content', studentId],
            queryFn: async () => {
                const response = await fetch(`/api/student/dashboard/content?studentId=${studentId}`);
                if (!response.ok) throw new Error('Failed to fetch content');
                return response.json();
            },
            staleTime: 3 * 60 * 1000,
        });
    };

    const prefetchTeacherDashboard = (teacherId: string) => {
        queryClient.prefetchQuery({
            queryKey: ['teacher-dashboard-content', teacherId],
            queryFn: async () => {
                const response = await fetch(`/api/teacher/dashboard/content?teacherId=${teacherId}`);
                if (!response.ok) throw new Error('Failed to fetch content');
                return response.json();
            },
            staleTime: 2 * 60 * 1000,
        });
    };

    const prefetchParentDashboard = (parentId: string) => {
        queryClient.prefetchQuery({
            queryKey: ['parent-dashboard-content', parentId],
            queryFn: async () => {
                const response = await fetch(`/api/parent/dashboard/content?parentId=${parentId}`);
                if (!response.ok) throw new Error('Failed to fetch content');
                return response.json();
            },
            staleTime: 3 * 60 * 1000,
        });
    };

    return {
        prefetchStudentDashboard,
        prefetchTeacherDashboard,
        prefetchParentDashboard,
    };
}