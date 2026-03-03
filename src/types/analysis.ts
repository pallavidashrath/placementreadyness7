export type SkillCategory = 
  | 'coreCS'
  | 'languages'
  | 'web'
  | 'data'
  | 'cloudDevOps'
  | 'testing'
  | 'other';

// Standardized ExtractedSkills with 'other' category for default skills
export interface ExtractedSkills {
  coreCS: string[];
  languages: string[];
  web: string[];
  data: string[];
  cloudDevOps: string[];
  testing: string[];
  other: string[];
}

// Standardized Checklist Item
export interface ChecklistItem {
  round: number;
  roundTitle: string;
  items: string[];
}

// Standardized 7-Day Plan Item
export interface PlanItem {
  day: number;
  focus: string;
  tasks: string[];
}

export type SkillConfidence = 'know' | 'practice';

export interface SkillConfidenceMap {
  [skill: string]: SkillConfidence;
}

export type CompanySize = 'startup' | 'mid' | 'enterprise';

export interface CompanyIntel {
  name: string;
  industry: string;
  size: CompanySize;
  sizeLabel: string;
  hiringFocus: string;
}

// Standardized Round Mapping
export interface RoundMapping {
  round: number;
  roundTitle: string;
  description: string;
  whyItMatters: string;
  focusAreas: string[];
}

// Standardized Analysis Result Schema
export interface AnalysisResult {
  // Required identifiers
  id: string;
  createdAt: string;
  updatedAt: string;
  
  // Input fields (company and role can be empty)
  company: string;
  role: string;
  jdText: string;
  
  // Skills extraction (always present, may be empty arrays)
  extractedSkills: ExtractedSkills;
  
  // Generated content (always present, may be empty arrays)
  roundMapping: RoundMapping[];
  checklist: ChecklistItem[];
  plan7Days: PlanItem[];
  questions: string[];
  
  // Scoring
  baseScore: number;
  skillConfidenceMap: SkillConfidenceMap;
  finalScore: number;
  
  // Optional company intel
  companyIntel?: CompanyIntel;
}

// HistoryEntry is identical to AnalysisResult
export interface HistoryEntry extends AnalysisResult {}

// Validation result type
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}
