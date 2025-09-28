'use client';

import { Timeline, Milestone } from '@/types/timeline';
import {
  CalendarIcon,
  ChartBarIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

interface PreviewPanelProps {
  timeline: Timeline;
  selectedMilestone: Milestone | null;
  onSelectMilestone: (milestone: Milestone) => void;
}

const statusConfig = {
  'on-track': {
    label: 'On Track',
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-50 dark:bg-green-900/20',
  },
  'at-risk': {
    label: 'At Risk',
    color: 'text-yellow-600 dark:text-yellow-400',
    bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
  },
  complete: {
    label: 'Complete',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
  },
};

const priorityConfig = {
  high: {
    label: 'High',
    color: 'text-red-600 dark:text-red-400',
  },
  medium: {
    label: 'Medium',
    color: 'text-yellow-600 dark:text-yellow-400',
  },
  low: {
    label: 'Low',
    color: 'text-green-600 dark:text-green-400',
  },
};

export default function PreviewPanel({
  timeline,
  selectedMilestone,
  onSelectMilestone,
}: PreviewPanelProps) {
  const completedMilestones = timeline.milestones.filter(
    (m) => m.status === 'complete'
  ).length;
  const atRiskMilestones = timeline.milestones.filter(
    (m) => m.status === 'at-risk'
  ).length;
  const onTrackMilestones = timeline.milestones.filter(
    (m) => m.status === 'on-track'
  ).length;

  const totalMilestones = timeline.milestones.length;
  const completionRate =
    totalMilestones > 0 ? (completedMilestones / totalMilestones) * 100 : 0;

  const upcomingMilestones = timeline.milestones
    .filter((m) => m.status !== 'complete')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Timeline Overview */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Timeline Overview
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Total Milestones
            </span>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {totalMilestones}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Completion Rate
            </span>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {completionRate.toFixed(1)}%
            </span>
          </div>

          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>
      </div>

      {/* Status Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Status Breakdown
        </h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                On Track
              </span>
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {onTrackMilestones}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                At Risk
              </span>
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {atRiskMilestones}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Complete
              </span>
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {completedMilestones}
            </span>
          </div>
        </div>
      </div>

      {/* Upcoming Milestones */}
      {upcomingMilestones.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Upcoming Milestones
          </h3>

          <div className="space-y-3">
            {upcomingMilestones.map((milestone) => (
              <div
                key={milestone.id}
                onClick={() => onSelectMilestone(milestone)}
                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                  selectedMilestone?.id === milestone.id
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {milestone.title}
                    </h4>
                    <div className="flex items-center mt-1 text-xs text-gray-500 dark:text-gray-400">
                      <CalendarIcon className="h-3 w-3 mr-1" />
                      {new Date(milestone.date).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 ml-2">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusConfig[milestone.status].color} ${statusConfig[milestone.status].bgColor}`}
                    >
                      {statusConfig[milestone.status].label}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Selected Milestone Details */}
      {selectedMilestone && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Milestone Details
          </h3>

          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Title
              </h4>
              <p className="text-sm text-gray-900 dark:text-white">
                {selectedMilestone.title}
              </p>
            </div>

            {selectedMilestone.description && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description
                </h4>
                <p className="text-sm text-gray-900 dark:text-white">
                  {selectedMilestone.description}
                </p>
              </div>
            )}

            <div>
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Due Date
              </h4>
              <p className="text-sm text-gray-900 dark:text-white">
                {new Date(selectedMilestone.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Team Members
              </h4>
              {selectedMilestone.teamMembers.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {selectedMilestone.teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                    >
                      <div className="w-4 h-4 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-xs font-medium mr-1">
                        {member.initials}
                      </div>
                      {member.name}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  No team members assigned
                </p>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Status
                </h4>
                <span
                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusConfig[selectedMilestone.status].color} ${statusConfig[selectedMilestone.status].bgColor}`}
                >
                  {statusConfig[selectedMilestone.status].label}
                </span>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Priority
                </h4>
                <span
                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${priorityConfig[selectedMilestone.priority].color}`}
                >
                  {priorityConfig[selectedMilestone.priority].label}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Timeline Stats */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Timeline Stats
        </h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ClockIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Created
              </span>
            </div>
            <span className="text-sm text-gray-900 dark:text-white">
              {new Date(timeline.createdAt).toLocaleDateString()}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ChartBarIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Last Updated
              </span>
            </div>
            <span className="text-sm text-gray-900 dark:text-white">
              {new Date(timeline.updatedAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
