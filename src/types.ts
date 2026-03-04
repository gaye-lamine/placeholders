export enum Urgency {
  CRITICAL = 'critical',
  INFO = 'info',
  SUCCESS = 'success',
}

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  urgency: Urgency;
}

export interface AIDetection {
  id: string;
  label: string;
  confidence: number;
  type: 'hazard' | 'person' | 'object';
  x: number;
  y: number;
  width: number;
  height: number;
}

export type AppScreen = 'onboarding' | 'home' | 'live' | 'summary' | 'settings' | 'audit' | 'failure';

export interface SystemStatus {
  camera: boolean;
  microphone: boolean;
  ai: boolean;
  location: string;
}
