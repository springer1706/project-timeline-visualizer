'use client';

import { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Milestone, Timeline, TeamMember } from '@/types/timeline';
import MilestoneCard from '@/components/MilestoneCard';
import PreviewPanel from '@/components/PreviewPanel';
import { PlusIcon, ShareIcon } from '@heroicons/react/24/outline';

const STORAGE_KEY = 'timeline-data';

const defaultTeamMembers: TeamMember[] = [
  { id: '1', name: 'John Doe', initials: 'JD' },
  { id: '2', name: 'Jane Smith', initials: 'JS' },
  { id: '3', name: 'Mike Johnson', initials: 'MJ' },
  { id: '4', name: 'Sarah Wilson', initials: 'SW' },
  { id: '5', name: 'Alex Brown', initials: 'AB' },
];

export default function TimelinePage() {
  const [timeline, setTimeline] = useState<Timeline>({
    id: '1',
    title: 'Project Timeline',
    milestones: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  const [selectedMilestone, setSelectedMilestone] = useState<Milestone | null>(
    null
  );

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setTimeline(parsedData);
      } catch (error) {
        console.error('Error loading timeline data:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever timeline changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(timeline));
  }, [timeline]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setTimeline((prevTimeline) => {
        const oldIndex = prevTimeline.milestones.findIndex(
          (milestone) => milestone.id === active.id
        );
        const newIndex = prevTimeline.milestones.findIndex(
          (milestone) => milestone.id === over?.id
        );

        const newMilestones = arrayMove(
          prevTimeline.milestones,
          oldIndex,
          newIndex
        );

        // Update order property
        const updatedMilestones = newMilestones.map((milestone, index) => ({
          ...milestone,
          order: index,
        }));

        return {
          ...prevTimeline,
          milestones: updatedMilestones,
          updatedAt: new Date().toISOString(),
        };
      });
    }
  };

  const addMilestone = () => {
    const newMilestone: Milestone = {
      id: Date.now().toString(),
      title: 'New Milestone',
      date: new Date().toISOString().split('T')[0],
      description: '',
      teamMembers: [],
      status: 'on-track',
      priority: 'medium',
      order: timeline.milestones.length,
      comments: [],
    };

    setTimeline((prevTimeline) => ({
      ...prevTimeline,
      milestones: [...prevTimeline.milestones, newMilestone],
      updatedAt: new Date().toISOString(),
    }));
  };

  const updateMilestone = (updatedMilestone: Milestone) => {
    setTimeline((prevTimeline) => ({
      ...prevTimeline,
      milestones: prevTimeline.milestones.map((milestone) =>
        milestone.id === updatedMilestone.id ? updatedMilestone : milestone
      ),
      updatedAt: new Date().toISOString(),
    }));
  };

  const deleteMilestone = (milestoneId: string) => {
    setTimeline((prevTimeline) => ({
      ...prevTimeline,
      milestones: prevTimeline.milestones.filter(
        (milestone) => milestone.id !== milestoneId
      ),
      updatedAt: new Date().toISOString(),
    }));

    if (selectedMilestone?.id === milestoneId) {
      setSelectedMilestone(null);
    }
  };

  const clearTimeline = () => {
    setTimeline((prevTimeline) => ({
      ...prevTimeline,
      milestones: [],
      updatedAt: new Date().toISOString(),
    }));
    setSelectedMilestone(null);
  };

  const shareTimeline = () => {
    const url = `${window.location.origin}/view/${timeline.id}`;
    navigator.clipboard.writeText(url);
    // You could add a toast notification here
    alert('Share link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Timeline Builder
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Drag and drop milestones to reorder your project timeline
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timeline Builder */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Project Milestones
                  </h2>
                  <div className="flex space-x-2">
                    <button
                      onClick={addMilestone}
                      className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                      <PlusIcon className="h-4 w-4 mr-2" />
                      Add Milestone
                    </button>
                    <button
                      onClick={shareTimeline}
                      className="inline-flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                      <ShareIcon className="h-4 w-4 mr-2" />
                      Share
                    </button>
                    {timeline.milestones.length > 0 && (
                      <button
                        onClick={clearTimeline}
                        className="inline-flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6">
                {timeline.milestones.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="mx-auto h-12 w-12 text-gray-400">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        className="h-12 w-12"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                        />
                      </svg>
                    </div>
                    <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
                      No milestones yet
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      Get started by creating your first milestone.
                    </p>
                    <div className="mt-6">
                      <button
                        onClick={addMilestone}
                        className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        <PlusIcon className="h-4 w-4 mr-2" />
                        Add your first milestone
                      </button>
                    </div>
                  </div>
                ) : (
                  <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                  >
                    <SortableContext
                      items={timeline.milestones.map((m) => m.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      <div className="space-y-4">
                        {timeline.milestones
                          .sort((a, b) => a.order - b.order)
                          .map((milestone) => (
                            <MilestoneCard
                              key={milestone.id}
                              milestone={milestone}
                              teamMembers={defaultTeamMembers}
                              isSelected={
                                selectedMilestone?.id === milestone.id
                              }
                              onSelect={() => setSelectedMilestone(milestone)}
                              onUpdate={updateMilestone}
                              onDelete={deleteMilestone}
                            />
                          ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                )}
              </div>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-1">
            <PreviewPanel
              timeline={timeline}
              selectedMilestone={selectedMilestone}
              onSelectMilestone={setSelectedMilestone}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
