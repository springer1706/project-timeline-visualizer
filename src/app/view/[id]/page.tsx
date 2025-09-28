'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Timeline } from '@/types/timeline';
import { ShareIcon, EyeIcon } from '@heroicons/react/24/outline';

export default function PublicViewPage() {
  const params = useParams();
  const [timeline, setTimeline] = useState<Timeline | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timelineId = params.id as string;

    // Try to load from localStorage first
    const savedTimelines = localStorage.getItem('timeline-data');
    if (savedTimelines) {
      try {
        const parsedTimeline = JSON.parse(savedTimelines);
        if (parsedTimeline.id === timelineId) {
          setTimeline(parsedTimeline);
          setLoading(false);
          return;
        }
      } catch (error) {
        console.error('Error loading timeline:', error);
      }
    }

    // If not found in localStorage, show error
    setError('Timeline not found');
    setLoading(false);
  }, [params.id]);

  const copyShareLink = () => {
    const url = `${window.location.origin}/view/${timeline?.id}`;
    navigator.clipboard.writeText(url);
    // You could add a toast notification here
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Loading timeline...
          </p>
        </div>
      </div>
    );
  }

  if (error || !timeline) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <EyeIcon className="h-12 w-12" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
            Timeline not found
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            The timeline you&apos;re looking for doesn&apos;t exist or has been
            removed.
          </p>
        </div>
      </div>
    );
  }

  const statusConfig = {
    'on-track': {
      label: 'On Track',
      color:
        'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      icon: '✅',
    },
    'at-risk': {
      label: 'At Risk',
      color:
        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      icon: '⚠️',
    },
    complete: {
      label: 'Complete',
      color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      icon: '🎯',
    },
  };

  const priorityConfig = {
    high: {
      label: 'High',
      color: 'text-red-600 dark:text-red-400',
      dot: 'bg-red-400',
    },
    medium: {
      label: 'Medium',
      color: 'text-yellow-600 dark:text-yellow-400',
      dot: 'bg-yellow-400',
    },
    low: {
      label: 'Low',
      color: 'text-green-600 dark:text-green-400',
      dot: 'bg-green-400',
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {timeline.title}
              </h1>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Public Timeline View
              </p>
            </div>
            <button
              onClick={copyShareLink}
              className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <ShareIcon className="h-4 w-4 mr-2" />
              Copy Link
            </button>
          </div>
        </div>

        {/* Timeline Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {timeline.milestones.length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Total Milestones
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {
                timeline.milestones.filter((m) => m.status === 'complete')
                  .length
              }
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Completed
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {timeline.milestones.filter((m) => m.status === 'at-risk').length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              At Risk
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {
                timeline.milestones.filter((m) => m.status === 'on-track')
                  .length
              }
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              On Track
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div className="space-y-4">
          {timeline.milestones
            .sort((a, b) => a.order - b.order)
            .map((milestone) => {
              const statusInfo = statusConfig[milestone.status];
              const priorityInfo = priorityConfig[milestone.priority];

              return (
                <div
                  key={milestone.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                          {milestone.title}
                        </h3>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusInfo.color}`}
                        >
                          <span className="mr-1">{statusInfo.icon}</span>
                          {statusInfo.label}
                        </span>
                        <div className="flex items-center space-x-1">
                          <div
                            className={`w-2 h-2 rounded-full ${priorityInfo.dot}`}
                          />
                          <span
                            className={`text-xs font-medium ${priorityInfo.color}`}
                          >
                            {priorityInfo.label}
                          </span>
                        </div>
                      </div>

                      {milestone.description && (
                        <p className="text-gray-600 dark:text-gray-300 mb-3">
                          {milestone.description}
                        </p>
                      )}

                      <div className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                        Due: {new Date(milestone.date).toLocaleDateString()}
                      </div>

                      {/* Team Members */}
                      {milestone.teamMembers.length > 0 && (
                        <div className="mb-3">
                          <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Team Members:
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {milestone.teamMembers.map((member) => (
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
                        </div>
                      )}

                      {/* Comments */}
                      {milestone.comments && milestone.comments.length > 0 && (
                        <div className="mt-4">
                          <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Comments ({milestone.comments.length}):
                          </div>
                          <div className="space-y-2">
                            {milestone.comments.map((comment) => (
                              <div
                                key={comment.id}
                                className="bg-gray-50 dark:bg-gray-700 rounded-md p-3"
                              >
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                                    {comment.author}
                                  </span>
                                  <span className="text-xs text-gray-500 dark:text-gray-400">
                                    {new Date(
                                      comment.createdAt
                                    ).toLocaleDateString()}
                                  </span>
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-300">
                                  {comment.text}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>This is a read-only view of the timeline.</p>
        </div>
      </div>
    </div>
  );
}
