import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Building2, Briefcase, Calendar, CheckCircle2, HelpCircle, Lightbulb, Target, Download, Copy, Check, ArrowRight, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { CircularProgress } from '../components/dashboard/CircularProgress';
import { SkillTag } from '../components/analysis/SkillTag';
import { CompanyIntelCard } from '../components/analysis/CompanyIntelCard';
import { RoundMappingTimeline } from '../components/analysis/RoundMappingTimeline';
import { getLatestAnalysis, getHistoryItem, updateFinalScore } from '../utils/storageService';
import type { HistoryEntry, ExtractedSkills, SkillConfidence, SkillConfidenceMap } from '../types/analysis';

const categoryLabels: Record<keyof ExtractedSkills, string> = {
  coreCS: 'Core CS',
  languages: 'Languages',
  web: 'Web Development',
  data: 'Databases',
  cloudDevOps: 'Cloud & DevOps',
  testing: 'Testing',
  other: 'General Skills',
};

const categoryColors: Record<keyof ExtractedSkills, string> = {
  coreCS: 'bg-blue-100 text-blue-800',
  languages: 'bg-green-100 text-green-800',
  web: 'bg-purple-100 text-purple-800',
  data: 'bg-orange-100 text-orange-800',
  cloudDevOps: 'bg-cyan-100 text-cyan-800',
  testing: 'bg-pink-100 text-pink-800',
  other: 'bg-gray-100 text-gray-800',
};

export const ResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [analysis, setAnalysis] = useState<HistoryEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [skillConfidence, setSkillConfidence] = useState<SkillConfidenceMap>({});
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  useEffect(() => {
    const id = searchParams.get('id');
    let result: HistoryEntry | null = null;

    if (id) {
      result = getHistoryItem(id);
    } else {
      result = getLatestAnalysis();
    }

    if (result) {
      // Initialize skill confidence from saved state or default to 'practice'
      const initialConfidence: SkillConfidenceMap = {};
      Object.values(result.extractedSkills).flat().forEach((skill) => {
        initialConfidence[skill] = result.skillConfidenceMap?.[skill] || 'practice';
      });
      setSkillConfidence(initialConfidence);
    }

    setAnalysis(result);
    setLoading(false);
  }, [searchParams]);

  // Calculate final score based on skill confidence (baseScore never changes)
  const finalScore = useMemo(() => {
    if (!analysis) return 0;
    
    // Use saved finalScore if no changes made, otherwise calculate from baseScore
    let score = analysis.baseScore;
    
    Object.values(skillConfidence).forEach((confidence) => {
      score += confidence === 'know' ? 2 : -2;
    });
    
    return Math.max(0, Math.min(100, score));
  }, [analysis, skillConfidence]);

  // Get weak skills (marked as 'practice')
  const weakSkills = useMemo(() => {
    return Object.entries(skillConfidence)
      .filter(([_, confidence]) => confidence === 'practice')
      .map(([skill]) => skill)
      .slice(0, 3);
  }, [skillConfidence]);

  const handleSkillToggle = useCallback((skill: string, confidence: SkillConfidence) => {
    setSkillConfidence((prev) => {
      const updated = { ...prev, [skill]: confidence };
      
      // Save to localStorage using updateFinalScore for score stability
      if (analysis) {
        updateFinalScore(analysis.id, updated, analysis.baseScore);
      }
      
      return updated;
    });
  }, [analysis]);

  const copyToClipboard = async (text: string, section: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSection(section);
      setTimeout(() => setCopiedSection(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const generatePlanText = () => {
    if (!analysis) return '';
    return analysis.plan7Days.map((day) => 
      `Day ${day.day}: ${day.focus}\n${day.tasks.map((t) => `  - ${t}`).join('\n')}`
    ).join('\n\n');
  };

  const generateChecklistText = () => {
    if (!analysis) return '';
    return analysis.checklist.map((round) => 
      `Round ${round.round}: ${round.roundTitle}\n${round.items.map((i) => `  - ${i}`).join('\n')}`
    ).join('\n\n');
  };

  const generateQuestionsText = () => {
    if (!analysis) return '';
    return analysis.questions.map((q, i) => `${i + 1}. ${q}`).join('\n');
  };

  const generateFullReport = () => {
    if (!analysis) return '';
    return `
PLACEMENT READINESS ANALYSIS
============================

Company: ${analysis.company}
Role: ${analysis.role}
Date: ${new Date(analysis.createdAt).toLocaleDateString()}

READINESS SCORE
===============
Base Score: ${analysis.baseScore}/100
Final Score: ${finalScore}/100

SKILLS ASSESSMENT
=================
${Object.entries(analysis.extractedSkills)
  .filter(([_, skills]) => skills.length > 0)
  .map(([category, skills]) => {
    const label = categoryLabels[category as keyof ExtractedSkills];
    const skillList = (skills as string[]).map((s: string) => {
      const confidence = skillConfidence[s] || 'practice';
      return `  - ${s} [${confidence === 'know' ? 'Known' : 'Needs Practice'}]`;
    }).join('\n');
    return `${label}:\n${skillList}`;
  }).join('\n\n')}

7-DAY PREPARATION PLAN
======================
${generatePlanText()}

ROUND-WISE CHECKLIST
====================
${generateChecklistText()}

INTERVIEW QUESTIONS
===================
${generateQuestionsText()}

WEAK AREAS TO FOCUS ON
======================
${weakSkills.length > 0 ? weakSkills.join(', ') : 'None identified'}

Generated by Placement Readiness Platform
`.trim();
  };

  const downloadReport = () => {
    const report = generateFullReport();
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `placement-readiness-${analysis?.company || 'analysis'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Target className="text-gray-400" size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No Analysis Found</h2>
        <p className="text-gray-600 mb-6">Analyze a job description to see your personalized preparation plan.</p>
        <button
          onClick={() => navigate('/analyze')}
          className="bg-primary hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          Start Analysis
        </button>
      </div>
    );
  }

  const hasSkills = Object.values(analysis.extractedSkills).some((arr) => arr.length > 0);
  const scoreChanged = finalScore !== analysis.baseScore;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/analyze')}
          className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Analyze
        </button>
        <div className="text-sm text-gray-500">
          Analyzed on {new Date(analysis.createdAt).toLocaleDateString()}
        </div>
      </div>

      {/* Job Info */}
      <Card>
        <CardContent className="py-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Building2 className="text-primary" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{analysis.company}</h2>
              <p className="flex items-center gap-2 text-gray-600 mt-1">
                <Briefcase size={16} />
                {analysis.role}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Company Intel Card */}
      {analysis.companyIntel && (
        <CompanyIntelCard intel={analysis.companyIntel} />
      )}

      {/* Round Mapping Timeline */}
      {analysis.roundMapping && analysis.roundMapping.length > 0 && (
        <RoundMappingTimeline rounds={analysis.roundMapping} />
      )}

      {/* Readiness Score & Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="text-primary" size={24} />
              Overall Readiness
              {scoreChanged && (
                <span className="text-sm font-normal text-gray-500 ml-2">
                  (Updated based on your assessment)
                </span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center py-8">
            <CircularProgress value={finalScore} max={100} />
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-500">
                Base Score: {analysis.baseScore}
                {scoreChanged && (
                  <span className={`ml-2 font-medium ${
                    finalScore > analysis.baseScore ? 'text-green-600' : 'text-orange-600'
                  }`}>
                    → {finalScore > analysis.baseScore ? '+' : ''}{finalScore - analysis.baseScore}
                  </span>
                )}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Click skills below to update your confidence level
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="text-primary" size={24} />
              Key Skills Extracted
            </CardTitle>
          </CardHeader>
          <CardContent>
            {hasSkills ? (
              <div className="space-y-4">
                {(Object.keys(analysis.extractedSkills) as (keyof ExtractedSkills)[]).map(
                  (category) => {
                    const skills = analysis.extractedSkills[category];
                    if (skills.length === 0) return null;
                    return (
                      <div key={category}>
                        <h4 className="text-sm font-medium text-gray-500 mb-2">
                          {categoryLabels[category]}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {skills.map((skill) => (
                            <SkillTag
                              key={skill}
                              skill={skill}
                              categoryColor={categoryColors[category]}
                              confidence={skillConfidence[skill] || 'practice'}
                              onToggle={handleSkillToggle}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">General fresher stack detected</p>
                <p className="text-sm text-gray-400 mt-2">
                  No specific skills found. Preparing for standard entry-level roles.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Round-wise Checklist */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="text-primary" size={24} />
            Round-wise Preparation Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {analysis.checklist.map((round) => (
              <div key={round.round} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {round.round}
                  </span>
                  <h4 className="font-semibold text-gray-900">{round.roundTitle}</h4>
                </div>
                <ul className="space-y-2">
                  {round.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-primary mt-0.5">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export Tools */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="text-primary" size={24} />
            Export Tools
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => copyToClipboard(generatePlanText(), 'plan')}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 hover:bg-primary-50 text-gray-700 hover:text-primary rounded-lg transition-colors"
            >
              {copiedSection === 'plan' ? <Check size={18} /> : <Copy size={18} />}
              <span className="text-sm font-medium">
                {copiedSection === 'plan' ? 'Copied!' : 'Copy 7-Day Plan'}
              </span>
            </button>
            <button
              onClick={() => copyToClipboard(generateChecklistText(), 'checklist')}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 hover:bg-primary-50 text-gray-700 hover:text-primary rounded-lg transition-colors"
            >
              {copiedSection === 'checklist' ? <Check size={18} /> : <Copy size={18} />}
              <span className="text-sm font-medium">
                {copiedSection === 'checklist' ? 'Copied!' : 'Copy Checklist'}
              </span>
            </button>
            <button
              onClick={() => copyToClipboard(generateQuestionsText(), 'questions')}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 hover:bg-primary-50 text-gray-700 hover:text-primary rounded-lg transition-colors"
            >
              {copiedSection === 'questions' ? <Check size={18} /> : <Copy size={18} />}
              <span className="text-sm font-medium">
                {copiedSection === 'questions' ? 'Copied!' : 'Copy Questions'}
              </span>
            </button>
            <button
              onClick={downloadReport}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-primary hover:bg-primary-600 text-white rounded-lg transition-colors"
            >
              <Download size={18} />
              <span className="text-sm font-medium">Download TXT</span>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* 7-Day Plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="text-primary" size={24} />
            7-Day Preparation Plan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {analysis.plan7Days.map((day) => (
              <div
                key={day.day}
                className="border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-7 h-7 bg-primary-100 text-primary rounded-full flex items-center justify-center text-sm font-bold">
                    {day.day}
                  </span>
                  <h4 className="font-medium text-gray-900 text-sm">{day.focus}</h4>
                </div>
                <ul className="space-y-1.5">
                  {day.tasks.map((task, idx) => (
                    <li key={idx} className="text-xs text-gray-600 flex items-start gap-1.5">
                      <span className="text-primary mt-0.5">◦</span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interview Questions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="text-primary" size={24} />
            Likely Interview Questions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {analysis.questions.map((question, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg"
              >
                <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                  {idx + 1}
                </span>
                <p className="text-gray-700">{question}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Next Box */}
      <Card className="bg-gradient-to-r from-primary-50 to-white border-primary-200">
        <CardContent className="py-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shrink-0">
              <AlertCircle className="text-white" size={24} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Action Next</h3>
              
              {weakSkills.length > 0 ? (
                <div className="mb-4">
                  <p className="text-gray-600 mb-2">Top skills to focus on:</p>
                  <div className="flex flex-wrap gap-2">
                    {weakSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-gray-600 mb-4">
                  Great job! You have marked all skills as known. Focus on revision and mock interviews.
                </p>
              )}
              
              <div className="flex items-center gap-4">
                <button
                  onClick={() => navigate('/dashboard/practice')}
                  className="flex items-center gap-2 bg-primary hover:bg-primary-600 text-white font-medium py-2.5 px-5 rounded-lg transition-colors"
                >
                  Start Day 1 Plan Now
                  <ArrowRight size={16} />
                </button>
                <span className="text-sm text-gray-500">
                  Begin with basics and core CS fundamentals
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
