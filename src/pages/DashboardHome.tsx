import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Clock, Calendar, Sparkles, History, Building2, Briefcase, Target, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CircularProgress } from '../components/dashboard/CircularProgress';
import { SkillRadarChart } from '../components/dashboard/SkillRadarChart';
import { DayActivityCircles } from '../components/dashboard/DayActivityCircles';
import { getHistory } from '../utils/storageService';
import type { HistoryEntry } from '../types/analysis';

const upcomingAssessments = [
  { name: 'DSA Mock Test', date: 'Tomorrow', time: '10:00 AM', icon: <Clock size={16} /> },
  { name: 'System Design Review', date: 'Wed', time: '2:00 PM', icon: <Calendar size={16} /> },
  { name: 'HR Interview Prep', date: 'Friday', time: '11:00 AM', icon: <Calendar size={16} /> },
];

export const DashboardHome: React.FC = () => {
  const navigate = useNavigate();
  const [recentAnalyses, setRecentAnalyses] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const history = getHistory();
    setRecentAnalyses(history.slice(0, 3));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <LayoutDashboard className="text-primary" size={28} />
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
      </div>

      {/* Start Analysis CTA */}
      <Card className="bg-gradient-to-r from-primary to-primary-600 text-white">
        <CardContent className="py-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">Ready to prepare for your dream job?</h3>
              <p className="text-primary-100">
                Analyze a job description to get personalized preparation recommendations.
              </p>
            </div>
            <button
              onClick={() => navigate('/dashboard/analyze')}
              className="bg-white text-primary hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
            >
              <Sparkles size={20} />
              Start Analysis
              <ArrowRight size={16} />
            </button>
          </div>
        </CardContent>
      </Card>

      {/* 2-column grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Readiness */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center py-8">
            <CircularProgress value={72} max={100} />
          </CardContent>
        </Card>

        {/* Skill Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <SkillRadarChart />
          </CardContent>
        </Card>

        {/* Continue Practice */}
        <Card>
          <CardHeader>
            <CardTitle>Continue Practice</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-1">Dynamic Programming</h4>
              <p className="text-sm text-gray-500 mb-4">Continue where you left off</p>
            </div>
            <ProgressBar current={3} total={10} label="Progress" />
            <button className="w-full mt-4 bg-primary hover:bg-primary-600 text-white font-medium py-2.5 px-4 rounded-lg transition-colors">
              Continue
            </button>
          </CardContent>
        </Card>

        {/* Weekly Goals */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Goals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ProgressBar
              current={12}
              total={20}
              label="Problems Solved this week"
            />
            <DayActivityCircles />
          </CardContent>
        </Card>

        {/* Upcoming Assessments */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Assessments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingAssessments.map((assessment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary">
                      {assessment.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{assessment.name}</h4>
                      <p className="text-sm text-gray-500">
                        {assessment.date} at {assessment.time}
                      </p>
                    </div>
                  </div>
                  <button className="px-4 py-2 text-sm font-medium text-primary hover:bg-primary-50 rounded-lg transition-colors">
                    View
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Analyses */}
        {recentAnalyses.length > 0 && (
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="text-primary" size={20} />
                Recent Analyses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recentAnalyses.map((analysis) => (
                  <div
                    key={analysis.id}
                    onClick={() => navigate(`/dashboard/results?id=${analysis.id}`)}
                    className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary-50 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 size={16} className="text-gray-400" />
                      <span className="font-medium text-gray-900 truncate">{analysis.company}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <Briefcase size={14} className="text-gray-400" />
                      <span className="text-sm text-gray-500 truncate">{analysis.role}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">
                        {new Date(analysis.createdAt).toLocaleDateString()}
                      </span>
                      <div className="flex items-center gap-1 px-2 py-1 bg-primary-100 rounded text-primary text-sm font-medium">
                        <Target size={14} />
                        {analysis.finalScore}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => navigate('/dashboard/history')}
                className="w-full mt-4 text-primary hover:bg-primary-50 font-medium py-2 rounded-lg transition-colors"
              >
                View All History
              </button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
