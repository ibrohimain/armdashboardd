import { LucideIcon } from 'lucide-react';

export interface Project {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  url: string;
  status: 'active' | 'maintenance' | 'offline';
  stats: {
    label: string;
    value: string | number; // Changed to allow numbers for animation
    key: string; // Added key for updating specific stats
  }[];
  color: string;
}

export interface Activity {
  id: number;
  message: string;
  project: string;
  time: string;
  type: 'success' | 'warning' | 'info';
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  ANALYTICS = 'ANALYTICS',
  SETTINGS = 'SETTINGS',
}