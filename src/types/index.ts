export type Role =
  | 'educator'
  | 'coach'
  | 'school_admin'
  | 'district_admin'
  | 'super_admin';

export interface Evidence {
  time: string;
  text: string;
}

export interface SessionScores {
  clarity: number;
  engagement: number;
  structure: number;
}

export interface Session {
  id: string;
  title: string;
  teacher: string;
  school: string;
  subject: string;
  grade: string;
  date: string;
  duration: string;
  scores: SessionScores;
  confidence: 'High' | 'Medium' | 'Low';
  evidence: Evidence[];
  flagged?: boolean;
}

export interface Teacher {
  id: string;
  name: string;
  school: string;
  subject: string;
  sessionCount: number;
  avgClarity: number;
  avgEngagement: number;
  avgStructure: number;
}

export interface School {
  id: string;
  name: string;
  district: string;
  participationRate: number;
  sessionsCompleted: number;
  avgScore: number;
}

export interface Page {
  key: string;
  label: string;
  icon: string;
  allowedRoles: Role[];
}
