import { LucideIcon } from "lucide-react";

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  type: 'Capstone' | 'AI/ML' | 'Enterprise';
  featured: boolean;
  // Detailed Case Study Fields
  problemStatement?: string;
  solutionOverview?: string;
  architecture?: string[];
  challenges?: string[];
  outcome?: string;
  aiFeatures?: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
  type: 'work' | 'education';
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: LucideIcon;
}