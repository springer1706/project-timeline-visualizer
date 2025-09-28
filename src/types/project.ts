import { Milestone } from './timeline';

export interface Project {
  id: string;
  title: string;
  description: string;
  status: 'planning' | 'active' | 'on-hold' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  color: string;
  milestones: Milestone[];
  createdAt: string;
  updatedAt: string;
  dueDate?: string;
  progress: number; // 0-100
}

export type ProjectStatus = Project['status'];
export type ProjectPriority = Project['priority'];

export const PROJECT_COLORS = [
  'bg-blue-500',
  'bg-green-500',
  'bg-purple-500',
  'bg-pink-500',
  'bg-indigo-500',
  'bg-orange-500',
  'bg-teal-500',
  'bg-red-500',
] as const;

export const PROJECT_STATUS_CONFIG = {
  planning: {
    label: 'Planning',
    color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    icon: '📋',
  },
  active: {
    label: 'Active',
    color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    icon: '🚀',
  },
  'on-hold': {
    label: 'On Hold',
    color:
      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    icon: '⏸️',
  },
  completed: {
    label: 'Completed',
    color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    icon: '✅',
  },
  cancelled: {
    label: 'Cancelled',
    color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    icon: '❌',
  },
} as const;

export const PROJECT_PRIORITY_CONFIG = {
  low: {
    label: 'Low',
    color: 'text-gray-500 dark:text-gray-400',
    dot: 'bg-gray-400',
  },
  medium: {
    label: 'Medium',
    color: 'text-yellow-600 dark:text-yellow-400',
    dot: 'bg-yellow-400',
  },
  high: {
    label: 'High',
    color: 'text-orange-600 dark:text-orange-400',
    dot: 'bg-orange-400',
  },
  urgent: {
    label: 'Urgent',
    color: 'text-red-600 dark:text-red-400',
    dot: 'bg-red-400',
  },
} as const;
