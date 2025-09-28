'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Project,
  PROJECT_STATUS_CONFIG,
  PROJECT_PRIORITY_CONFIG,
} from '@/types/project';
import {
  PencilIcon,
  TrashIcon,
  CalendarIcon,
  ChartBarIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

interface ProjectCardProps {
  project: Project;
  viewMode: 'grid' | 'list';
  onUpdate: (project: Project) => void;
  onDelete: (projectId: string) => void;
}

export default function ProjectCard({
  project,
  viewMode,
  onUpdate,
  onDelete,
}: ProjectCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: project.title,
    description: project.description,
    status: project.status,
    priority: project.priority,
    color: project.color,
    dueDate: project.dueDate || '',
  });

  const statusConfig = PROJECT_STATUS_CONFIG[project.status];
  const priorityConfig = PROJECT_PRIORITY_CONFIG[project.priority];

  const handleSave = () => {
    onUpdate({
      ...project,
      ...editData,
      updatedAt: new Date().toISOString(),
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      title: project.title,
      description: project.description,
      status: project.status,
      priority: project.priority,
      color: project.color,
      dueDate: project.dueDate || '',
    });
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getDaysUntilDue = () => {
    if (!project.dueDate) return null;
    const today = new Date();
    const dueDate = new Date(project.dueDate);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilDue = getDaysUntilDue();

  if (viewMode === 'list') {
    return (
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1 min-w-0">
            <div className={`w-4 h-4 rounded-full ${project.color}`} />
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white truncate">
                {project.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                {project.description}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.color}`}
            >
              <span className="mr-1">{statusConfig.icon}</span>
              {statusConfig.label}
            </span>
            <div className="flex items-center space-x-1">
              <div className={`w-2 h-2 rounded-full ${priorityConfig.dot}`} />
              <span className={`text-xs font-medium ${priorityConfig.color}`}>
                {priorityConfig.label}
              </span>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {project.milestones.length} milestones
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsEditing(true)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <PencilIcon className="h-4 w-4" />
              </button>
              <button
                onClick={() => onDelete(project.id)}
                className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
              <Link
                href={`/timeline?project=${project.id}`}
                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
              >
                View Timeline
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-4 h-4 rounded-full ${project.color}`} />
            <div className="flex-1 min-w-0">
              {isEditing ? (
                <input
                  type="text"
                  value={editData.title}
                  onChange={(e) =>
                    setEditData({ ...editData, title: e.target.value })
                  }
                  className="w-full text-lg font-medium text-gray-900 dark:text-white bg-transparent border-b border-gray-300 dark:border-gray-600 focus:outline-none focus:border-blue-500"
                  autoFocus
                />
              ) : (
                <h3 className="text-lg font-medium text-gray-900 dark:text-white truncate">
                  {project.title}
                </h3>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setIsEditing(true)}
              className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <PencilIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => onDelete(project.id)}
              className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {isEditing ? (
          <div className="mt-4 space-y-3">
            <textarea
              value={editData.description}
              onChange={(e) =>
                setEditData({ ...editData, description: e.target.value })
              }
              className="w-full text-sm text-gray-500 dark:text-gray-400 bg-transparent border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
              rows={2}
              placeholder="Project description"
            />
            <div className="flex space-x-2">
              <select
                value={editData.status}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    status: e.target.value as Project['status'],
                  })
                }
                className="text-xs px-2 py-1 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {Object.entries(PROJECT_STATUS_CONFIG).map(
                  ([value, config]) => (
                    <option key={value} value={value}>
                      {config.label}
                    </option>
                  )
                )}
              </select>
              <select
                value={editData.priority}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    priority: e.target.value as Project['priority'],
                  })
                }
                className="text-xs px-2 py-1 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {Object.entries(PROJECT_PRIORITY_CONFIG).map(
                  ([value, config]) => (
                    <option key={value} value={value}>
                      {config.label}
                    </option>
                  )
                )}
              </select>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handleSave}
                className="px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-600 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
              {project.description}
            </p>

            {/* Status and Priority */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.color}`}
                >
                  <span className="mr-1">{statusConfig.icon}</span>
                  {statusConfig.label}
                </span>
                <div className="flex items-center space-x-1">
                  <div
                    className={`w-2 h-2 rounded-full ${priorityConfig.dot}`}
                  />
                  <span
                    className={`text-xs font-medium ${priorityConfig.color}`}
                  >
                    {priorityConfig.label}
                  </span>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">
                  Progress
                </span>
                <span className="text-gray-900 dark:text-white font-medium">
                  {project.progress}%
                </span>
              </div>
              <div className="mt-1 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${project.color}`}
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="mt-4 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <ChartBarIcon className="h-4 w-4 mr-1" />
                  {project.milestones.length} milestones
                </div>
                {project.dueDate && (
                  <div className="flex items-center">
                    <CalendarIcon className="h-4 w-4 mr-1" />
                    {formatDate(project.dueDate)}
                  </div>
                )}
              </div>
              <div className="flex items-center">
                <ClockIcon className="h-4 w-4 mr-1" />
                {formatDate(project.updatedAt)}
              </div>
            </div>

            {/* Due Date Warning */}
            {daysUntilDue !== null && daysUntilDue < 7 && daysUntilDue >= 0 && (
              <div className="mt-3 p-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md">
                <p className="text-xs text-yellow-800 dark:text-yellow-200">
                  {daysUntilDue === 0
                    ? 'Due today!'
                    : `Due in ${daysUntilDue} day${daysUntilDue === 1 ? '' : 's'}`}
                </p>
              </div>
            )}

            {/* Action Button */}
            <div className="mt-4">
              <Link
                href={`/timeline?project=${project.id}`}
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <ChartBarIcon className="h-4 w-4 mr-2" />
                View Timeline
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
