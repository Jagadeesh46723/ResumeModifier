
export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    linkedin: string;
    website: string;
    location: string;
    title: string;
  };
  visibleSections: {
    summary: boolean;
    experience: boolean;
    education: boolean;
    skills: boolean;
    projects: boolean;
    certifications: boolean;
    awards: boolean;
  };
  summary: string;
  experience: Array<{
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string[]; // Bullet points
  }>;
  education: Array<{
    id: string;
    institution: string;
    degree: string;
    startDate: string;
    endDate: string;
    description?: string;
  }>;
  skills: string[];
  projects: Array<{
    id: string;
    name: string;
    description: string;
    technologies: string[];
    link?: string;
  }>;
  certifications: Array<{
    id: string;
    name: string;
    issuer: string;
    date: string;
  }>;
  awards: Array<{
    id: string;
    title: string;
    date: string;
    issuer: string;
    description: string;
  }>;
}

export type TemplateId = 'modern' | 'classic' | 'minimal' | 'bold' | 'elegant' | 'creative';
export type BoostLevel = 'mild' | 'moderate' | 'strong';

export interface OptimizationResult {
  score: number; // 0-100
  feedback: string[];
  missingKeywords: string[];
  optimizedResume: ResumeData;
}

export interface AppState {
  step: 'start' | 'input' | 'analyzing' | 'templates' | 'editor';
  editorMode: 'edit' | 'preview';
  flow: 'optimize' | 'create' | null; // Tracks which workflow the user is in
  originalResumeText: string;
  jobDescription: string;
  currentResume: ResumeData;
  optimizationResult: OptimizationResult | null;
  selectedTemplate: TemplateId;
}
