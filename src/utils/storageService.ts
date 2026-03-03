import type { AnalysisResult, HistoryEntry, ValidationResult, ExtractedSkills, SkillConfidenceMap } from '../types/analysis';

const STORAGE_KEY = 'placement_readiness_history';

// Default empty skills structure
const defaultSkills: ExtractedSkills = {
  coreCS: [],
  languages: [],
  web: [],
  data: [],
  cloudDevOps: [],
  testing: [],
  other: [],
};

// Validate history entry structure
export function validateHistoryEntry(entry: unknown): ValidationResult {
  const errors: string[] = [];
  
  if (!entry || typeof entry !== 'object') {
    return { isValid: false, errors: ['Entry is not an object'] };
  }
  
  const e = entry as Record<string, unknown>;
  
  // Required fields
  const requiredFields = ['id', 'createdAt', 'updatedAt', 'jdText', 'extractedSkills', 'baseScore'];
  for (const field of requiredFields) {
    if (!(field in e)) {
      errors.push(`Missing required field: ${field}`);
    }
  }
  
  // Validate extractedSkills structure
  if (e.extractedSkills && typeof e.extractedSkills === 'object') {
    const skills = e.extractedSkills as Record<string, unknown>;
    const requiredCategories = ['coreCS', 'languages', 'web', 'data', 'cloudDevOps', 'testing', 'other'];
    for (const cat of requiredCategories) {
      if (!(cat in skills) || !Array.isArray(skills[cat])) {
        errors.push(`Invalid or missing skills category: ${cat}`);
      }
    }
  }
  
  return { isValid: errors.length === 0, errors };
}

// Normalize entry to ensure all fields exist
export function normalizeHistoryEntry(entry: Partial<HistoryEntry>): HistoryEntry {
  const now = new Date().toISOString();
  
  return {
    id: entry.id || generateId(),
    createdAt: entry.createdAt || now,
    updatedAt: entry.updatedAt || now,
    company: entry.company || '',
    role: entry.role || '',
    jdText: entry.jdText || '',
    extractedSkills: {
      ...defaultSkills,
      ...(entry.extractedSkills || {}),
    },
    roundMapping: entry.roundMapping || [],
    checklist: entry.checklist || [],
    plan7Days: entry.plan7Days || [],
    questions: entry.questions || [],
    baseScore: entry.baseScore ?? 0,
    skillConfidenceMap: entry.skillConfidenceMap || {},
    finalScore: entry.finalScore ?? entry.baseScore ?? 0,
    companyIntel: entry.companyIntel,
  };
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function saveAnalysis(result: AnalysisResult): void {
  try {
    const history = getHistory();
    history.unshift(result); // Add to beginning
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Failed to save analysis:', error);
  }
}

export function getHistory(): HistoryEntry[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const parsed = JSON.parse(stored) as unknown[];
    const validEntries: HistoryEntry[] = [];
    const corruptedIndices: number[] = [];
    
    parsed.forEach((entry, index) => {
      const validation = validateHistoryEntry(entry);
      if (validation.isValid) {
        validEntries.push(normalizeHistoryEntry(entry as Partial<HistoryEntry>));
      } else {
        console.warn(`Corrupted history entry at index ${index}:`, validation.errors);
        corruptedIndices.push(index);
      }
    });
    
    // If there were corrupted entries, clean them up
    if (corruptedIndices.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(validEntries));
    }
    
    return validEntries;
  } catch (error) {
    console.error('Failed to get history:', error);
    return [];
  }
}

// Check if there were any corrupted entries (for UI notification)
export function hasCorruptedEntries(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return false;
    
    const parsed = JSON.parse(stored) as unknown[];
    return parsed.some((entry) => !validateHistoryEntry(entry).isValid);
  } catch {
    return false;
  }
}

export function getHistoryItem(id: string): HistoryEntry | null {
  try {
    const history = getHistory();
    return history.find((item) => item.id === id) || null;
  } catch (error) {
    console.error('Failed to get history item:', error);
    return null;
  }
}

export function deleteHistoryItem(id: string): void {
  try {
    const history = getHistory();
    const filtered = history.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete history item:', error);
  }
}

export function getLatestAnalysis(): HistoryEntry | null {
  try {
    const history = getHistory();
    return history.length > 0 ? history[0] : null;
  } catch (error) {
    console.error('Failed to get latest analysis:', error);
    return null;
  }
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear history:', error);
  }
}

export function updateHistoryItem(id: string, updates: Partial<HistoryEntry>): void {
  try {
    const history = getHistory();
    const index = history.findIndex((item) => item.id === id);
    if (index !== -1) {
      // Always update the updatedAt timestamp
      history[index] = { 
        ...history[index], 
        ...updates, 
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    }
  } catch (error) {
    console.error('Failed to update history item:', error);
  }
}

// Update final score based on skill confidence changes
export function updateFinalScore(
  id: string, 
  skillConfidenceMap: SkillConfidenceMap, 
  baseScore: number
): void {
  let finalScore = baseScore;
  
  Object.values(skillConfidenceMap).forEach((confidence) => {
    finalScore += confidence === 'know' ? 2 : -2;
  });
  
  finalScore = Math.max(0, Math.min(100, finalScore));
  
  updateHistoryItem(id, { 
    skillConfidenceMap, 
    finalScore,
  });
}
