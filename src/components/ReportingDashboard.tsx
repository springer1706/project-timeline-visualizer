'use client';

import { useState, useEffect } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Project } from '@/types/project';
import { Milestone } from '@/types/timeline';
import {
  ChartBarIcon,
  CalendarIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';

interface ReportingDashboardProps {
  projects: Project[];
}

export default function ReportingDashboard({
  projects,
}: ReportingDashboardProps) {
  const [reportData, setReportData] = useState<{
    statusBreakdown: { name: string; value: number; color: string }[];
    milestonesPerMonth: { month: string; milestones: number }[];
    keyStats: {
      totalProjects: number;
      totalMilestones: number;
      completedMilestones: number;
      atRiskMilestones: number;
      averageProjectDuration: number;
    };
  }>({
    statusBreakdown: [],
    milestonesPerMonth: [],
    keyStats: {
      totalProjects: 0,
      totalMilestones: 0,
      completedMilestones: 0,
      atRiskMilestones: 0,
      averageProjectDuration: 0,
    },
  });

  useEffect(() => {
    // Calculate reporting data from projects
    const allMilestones: Milestone[] = projects.flatMap(
      (project) => project.milestones || []
    );

    // Status breakdown
    const statusCounts = allMilestones.reduce(
      (acc, milestone) => {
        acc[milestone.status] = (acc[milestone.status] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    const statusBreakdown = [
      {
        name: 'On Track',
        value: statusCounts['on-track'] || 0,
        color: '#10B981',
      },
      {
        name: 'At Risk',
        value: statusCounts['at-risk'] || 0,
        color: '#F59E0B',
      },
      {
        name: 'Complete',
        value: statusCounts['complete'] || 0,
        color: '#3B82F6',
      },
    ];

    // Milestones per month (last 6 months)
    const now = new Date();
    const months: { month: string; milestones: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        milestones: 0,
      });
    }

    // Count milestones by month
    allMilestones.forEach((milestone) => {
      const milestoneDate = new Date(milestone.date);
      const monthIndex = months.findIndex(
        (m) =>
          new Date(m.month + ' 1, ' + now.getFullYear()).getMonth() ===
          milestoneDate.getMonth()
      );
      if (monthIndex !== -1) {
        months[monthIndex].milestones += 1;
      }
    });

    // Key stats
    const totalProjects = projects.length;
    const totalMilestones = allMilestones.length;
    const completedMilestones = allMilestones.filter(
      (m) => m.status === 'complete'
    ).length;
    const atRiskMilestones = allMilestones.filter(
      (m) => m.status === 'at-risk'
    ).length;

    // Calculate average project duration
    const projectDurations = projects
      .filter((p) => p.createdAt && p.updatedAt)
      .map((p) => {
        const created = new Date(p.createdAt);
        const updated = new Date(p.updatedAt);
        return Math.ceil(
          (updated.getTime() - created.getTime()) / (1000 * 60 * 60 * 24)
        );
      });

    const averageProjectDuration =
      projectDurations.length > 0
        ? Math.round(
            projectDurations.reduce((a, b) => a + b, 0) /
              projectDurations.length
          )
        : 0;

    setReportData({
      statusBreakdown,
      milestonesPerMonth: months,
      keyStats: {
        totalProjects,
        totalMilestones,
        completedMilestones,
        atRiskMilestones,
        averageProjectDuration,
      },
    });
  }, [projects]);

  return (
    <div className="space-y-8">
      {/* Key Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ChartBarIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Total Projects
              </p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {reportData.keyStats.totalProjects}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CalendarIcon className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Total Milestones
              </p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {reportData.keyStats.totalMilestones}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircleIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Completed
              </p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {reportData.keyStats.completedMilestones}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                At Risk
              </p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {reportData.keyStats.atRiskMilestones}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ClockIcon className="h-8 w-8 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Avg Duration
              </p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {reportData.keyStats.averageProjectDuration}d
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Status Breakdown Pie Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Milestone Status Breakdown
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={reportData.statusBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {reportData.statusBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Milestones Per Month Bar Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Milestones Per Month
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportData.milestonesPerMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="milestones" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Additional Insights */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Project Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {reportData.keyStats.totalMilestones > 0
                ? Math.round(
                    (reportData.keyStats.completedMilestones /
                      reportData.keyStats.totalMilestones) *
                      100
                  )
                : 0}
              %
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Completion Rate
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
              {reportData.keyStats.totalMilestones > 0
                ? Math.round(
                    (reportData.keyStats.atRiskMilestones /
                      reportData.keyStats.totalMilestones) *
                      100
                  )
                : 0}
              %
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              At Risk Rate
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">
              {reportData.keyStats.totalProjects > 0
                ? Math.round(
                    reportData.keyStats.totalMilestones /
                      reportData.keyStats.totalProjects
                  )
                : 0}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Avg Milestones per Project
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
