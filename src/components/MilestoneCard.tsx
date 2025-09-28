'use client';

import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Milestone,
  TeamMember,
  Status,
  Priority,
  Comment,
} from '@/types/timeline';
import {
  Bars3Icon,
  CalendarIcon,
  UserGroupIcon,
  TrashIcon,
  PencilIcon,
  CheckIcon,
  XMarkIcon,
  ChatBubbleLeftIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';

interface MilestoneCardProps {
  milestone: Milestone;
  teamMembers: TeamMember[];
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (milestone: Milestone) => void;
  onDelete: (milestoneId: string) => void;
}

const statusConfig = {
  'on-track': {
    label: 'On Track',
    color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    icon: CheckIcon,
  },
  'at-risk': {
    label: 'At Risk',
    color:
      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    icon: XMarkIcon,
  },
  complete: {
    label: 'Complete',
    color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    icon: CheckIcon,
  },
};

const priorityConfig = {
  high: {
    label: 'High',
    color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  },
  medium: {
    label: 'Medium',
    color:
      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
  },
  low: {
    label: 'Low',
    color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  },
};

export default function MilestoneCard({
  milestone,
  teamMembers,
  isSelected,
  onSelect,
  onUpdate,
  onDelete,
}: MilestoneCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: milestone.title,
    description: milestone.description,
    date: milestone.date,
  });
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');

  const { setNodeRef, transform, transition, isDragging } = useSortable({
    id: milestone.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleSave = () => {
    onUpdate({
      ...milestone,
      ...editData,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      title: milestone.title,
      description: milestone.description,
      date: milestone.date,
    });
    setIsEditing(false);
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        text: newComment.trim(),
        author: 'Current User', // In a real app, this would come from auth context
        createdAt: new Date().toISOString(),
      };

      onUpdate({
        ...milestone,
        comments: [...(milestone.comments || []), comment],
      });

      setNewComment('');
    }
  };

  const handleDeleteComment = (commentId: string) => {
    onUpdate({
      ...milestone,
      comments: milestone.comments?.filter((c) => c.id !== commentId) || [],
    });
  };

  const handleStatusChange = (status: Status) => {
    onUpdate({ ...milestone, status });
  };

  const handlePriorityChange = (priority: Priority) => {
    onUpdate({ ...milestone, priority });
  };

  const handleTeamMemberToggle = (member: TeamMember) => {
    const isAssigned = milestone.teamMembers.some((m) => m.id === member.id);
    const newTeamMembers = isAssigned
      ? milestone.teamMembers.filter((m) => m.id !== member.id)
      : [...milestone.teamMembers, member];

    onUpdate({ ...milestone, teamMembers: newTeamMembers });
  };

  const StatusIcon = statusConfig[milestone.status].icon;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white dark:bg-gray-800 rounded-lg border-2 transition-all duration-200 ${
        isSelected
          ? 'border-blue-500 shadow-lg'
          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
      } ${isDragging ? 'opacity-50' : ''}`}
    >
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editData.title}
                  onChange={(e) =>
                    setEditData({ ...editData, title: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Milestone title"
                  autoFocus
                />
                <textarea
                  value={editData.description}
                  onChange={(e) =>
                    setEditData({ ...editData, description: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Description"
                  rows={2}
                />
                <input
                  type="date"
                  value={editData.date}
                  onChange={(e) =>
                    setEditData({ ...editData, date: e.target.value })
                  }
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                />
                <div className="flex space-x-2">
                  <button
                    onClick={handleSave}
                    className="px-3 py-1 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="px-3 py-1 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-600 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white truncate">
                    {milestone.title}
                  </h3>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <PencilIcon className="h-4 w-4" />
                  </button>
                </div>
                {milestone.description && (
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                    {milestone.description}
                  </p>
                )}
                <div className="mt-2 flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <CalendarIcon className="h-4 w-4 mr-1" />
                  {new Date(milestone.date).toLocaleDateString()}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2 ml-4">
            <button
              onClick={onSelect}
              className={`p-2 rounded-md transition-colors ${
                isSelected
                  ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300'
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
            >
              <Bars3Icon className="h-5 w-5" />
            </button>
            <button
              onClick={() => onDelete(milestone.id)}
              className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {!isEditing && (
          <div className="mt-4 space-y-3">
            {/* Status and Priority */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Status:
                </span>
                <select
                  value={milestone.status}
                  onChange={(e) => handleStatusChange(e.target.value as Status)}
                  className="text-xs px-2 py-1 rounded-full border-0 focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                >
                  {Object.entries(statusConfig).map(([value, config]) => (
                    <option key={value} value={value}>
                      {config.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Priority:
                </span>
                <select
                  value={milestone.priority}
                  onChange={(e) =>
                    handlePriorityChange(e.target.value as Priority)
                  }
                  className="text-xs px-2 py-1 rounded-full border-0 focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                >
                  {Object.entries(priorityConfig).map(([value, config]) => (
                    <option key={value} value={value}>
                      {config.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Team Members */}
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <UserGroupIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Team Members:
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {teamMembers.map((member) => {
                  const isAssigned = milestone.teamMembers.some(
                    (m) => m.id === member.id
                  );
                  return (
                    <button
                      key={member.id}
                      onClick={() => handleTeamMemberToggle(member)}
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium transition-colors ${
                        isAssigned
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      <div className="w-5 h-5 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-xs font-medium mr-1">
                        {member.initials}
                      </div>
                      {member.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Status and Priority Badges */}
            <div className="flex items-center space-x-2">
              <span
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusConfig[milestone.status].color}`}
              >
                <StatusIcon className="h-3 w-3 mr-1" />
                {statusConfig[milestone.status].label}
              </span>
              <span
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${priorityConfig[milestone.priority].color}`}
              >
                {priorityConfig[milestone.priority].label}
              </span>
            </div>

            {/* Comments Section */}
            <div className="mt-4">
              <button
                onClick={() => setShowComments(!showComments)}
                className="flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              >
                <ChatBubbleLeftIcon className="h-4 w-4 mr-1" />
                Comments ({milestone.comments?.length || 0})
              </button>

              {showComments && (
                <div className="mt-3 space-y-3">
                  {/* Add Comment */}
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment..."
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                      onKeyPress={(e) =>
                        e.key === 'Enter' && handleAddComment()
                      }
                    />
                    <button
                      onClick={handleAddComment}
                      className="px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <PlusIcon className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Comments List */}
                  {milestone.comments && milestone.comments.length > 0 && (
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
                            <div className="flex items-center space-x-2">
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {new Date(
                                  comment.createdAt
                                ).toLocaleDateString()}
                              </span>
                              <button
                                onClick={() => handleDeleteComment(comment.id)}
                                className="text-xs text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {comment.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
