export interface TeamMember {
  id: string;
  name: string;
  avatar?: string;
  initials: string;
}

export interface Comment {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  description: string;
  teamMembers: TeamMember[];
  status: 'on-track' | 'at-risk' | 'complete';
  priority: 'high' | 'medium' | 'low';
  order: number;
  comments: Comment[];
}

export interface Timeline {
  id: string;
  title: string;
  milestones: Milestone[];
  createdAt: string;
  updatedAt: string;
}

export type Status = Milestone['status'];
export type Priority = Milestone['priority'];
