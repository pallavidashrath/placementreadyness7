import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { History, Trash2, ExternalLink, Building2, Briefcase, Calendar, Target } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { getHistory, deleteHistoryItem } from '../utils/storageService';
import type { HistoryEntry } from '../types/analysis';

export const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const data = getHistory();
    setHistory(data);
    setLoading(false);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this analysis?')) {
      deleteHistoryItem(id);
      loadHistory();
    }
  };

  const handleView = (id: string) => {
    navigate(`/results?id=${id}`);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-orange-600 bg-orange-50';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <History className="text-gray-400" size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No History Yet</h2>
        <p className="text-gray-600 mb-6">
          Your analyzed job descriptions will appear here. Start by analyzing your first JD.
        </p>
        <button
          onClick={() => navigate('/analyze')}
          className="bg-primary hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          Analyze Job Description
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Analysis History</h2>
        <p className="text-gray-600">
          View and manage your past job description analyses.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="text-primary" size={24} />
            Past Analyses ({history.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {history.map((entry) => (
              <div
                key={entry.id}
                onClick={() => handleView(entry.id)}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary-50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Building2 className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{entry.company}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Briefcase size={14} />
                        {entry.role}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${getScoreColor(entry.finalScore)}`}>
                    <Target size={16} />
                    <span className="font-semibold">{entry.finalScore}/100</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => handleDelete(entry.id, e)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                    <ExternalLink className="text-gray-400" size={18} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tips */}
      <div className="mt-6 bg-primary-50 p-4 rounded-lg">
        <h4 className="font-semibold text-primary mb-2">Tip</h4>
        <p className="text-sm text-gray-600">
          Click on any history entry to view the full analysis including skills, checklist, and preparation plan.
        </p>
      </div>
    </div>
  );
};
