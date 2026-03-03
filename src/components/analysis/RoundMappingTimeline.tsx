import React from 'react';
import { CheckCircle2, Circle, ChevronRight, Lightbulb } from 'lucide-react';
import type { RoundMapping } from '../../types/analysis';

interface RoundMappingTimelineProps {
  rounds: RoundMapping[];
}

export const RoundMappingTimeline: React.FC<RoundMappingTimelineProps> = ({ rounds }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/5 to-primary/10 px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <CheckCircle2 className="text-primary" size={20} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Interview Round Mapping</h3>
            <p className="text-sm text-gray-500">Expected interview structure based on company profile</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="p-6">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/30 via-primary/20 to-primary/5" />

          {/* Rounds */}
          <div className="space-y-6">
            {rounds.map((round, index) => (
              <div key={round.round} className="relative pl-14">
                {/* Timeline dot */}
                <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-white border-2 border-primary/20 flex items-center justify-center shadow-sm">
                  <span className="text-sm font-bold text-primary">{round.round}</span>
                </div>

                {/* Card */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100 hover:border-primary/20 transition-colors">
                  {/* Title Row */}
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">{round.roundTitle}</h4>
                      <p className="text-sm text-gray-500">{round.description}</p>
                    </div>
                    {index < rounds.length - 1 && (
                      <ChevronRight className="text-gray-300" size={20} />
                    )}
                  </div>

                  {/* Why it matters */}
                  <div className="mt-3 bg-white rounded-lg p-3 border border-gray-100">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="text-amber-500 flex-shrink-0 mt-0.5" size={14} />
                      <div>
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                          Why this round matters
                        </p>
                        <p className="text-sm text-gray-700 leading-relaxed">{round.whyItMatters}</p>
                      </div>
                    </div>
                  </div>

                  {/* Focus Areas */}
                  <div className="mt-3">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Focus Areas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {round.focusAreas.map((area, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center px-2.5 py-1 rounded-md bg-primary/5 text-primary text-xs font-medium"
                        >
                          <Circle className="mr-1.5" size={6} fill="currentColor" />
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
