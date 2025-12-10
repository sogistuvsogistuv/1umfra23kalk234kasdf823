import { LucideIcon } from 'lucide-react';

export enum StepType {
  INTRO = 'INTRO',
  INFRA = 'INFRA',
  TOOLING_COMPARE = 'TOOLING_COMPARE',
  CONFIG = 'CONFIG',
  PROMPTS = 'PROMPTS',
  LIVE_CODING = 'LIVE_CODING',
  LIMITS = 'LIMITS',
  WRAPUP = 'WRAPUP',
}

export interface AgendaItem {
  id: string;
  title: string;
  durationMin: number;
  type: StepType;
  icon: LucideIcon;
}

export interface GoldenPrompt {
  id: string;
  title: string;
  description: string;
  prompt: string;
  tags: string[];
}