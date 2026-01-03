import React, { useState } from 'react';
import { AlertTriangle, TrendingUp, Users, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import { Card } from './Card';
import { Badge } from './Badge';
import type { FeatureRecommendation } from '../types';

interface FeatureRecommendationsProps {
  recommendations: FeatureRecommendation[];
  onRecommendationClick?: (id: string) => void;
}

export const FeatureRecommendations: React.FC<FeatureRecommendationsProps> = ({
  recommendations,
  onRecommendationClick
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <Badge variant="danger">Critical</Badge>;
      case 'high':
        return <Badge variant="warning">High</Badge>;
      case 'medium':
        return <Badge variant="info">Medium</Badge>;
      default:
        return <Badge variant="neutral">Low</Badge>;
    }
  };

  const getEffortBadge = (effort: string) => {
    switch (effort) {
      case 'large':
        return <Badge variant="danger">Large</Badge>;
      case 'medium':
        return <Badge variant="warning">Medium</Badge>;
      default:
        return <Badge variant="success">Small</Badge>;
    }
  };

  const getImpactColor = (score: number) => {
    if (score >= 80) return 'bg-red-500';
    if (score >= 60) return 'bg-orange-500';
    if (score >= 40) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getPriorityColor = (priority: number) => {
    if (priority === 1) return 'bg-red-600 text-white';
    if (priority === 2) return 'bg-orange-600 text-white';
    if (priority === 3) return 'bg-yellow-600 text-white';
    return 'bg-blue-600 text-white';
  };

  return (
    <Card title="Product Feature Backlog Recommendations">
      <div className="mb-4 text-sm text-gray-600">
        Stack-ranked by feedback density and severity. Click to view supporting verbatims.
      </div>

      <div className="space-y-4">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className={`border-2 rounded-lg p-4 transition-all cursor-pointer ${
              expandedId === rec.id ? 'border-blue-500 shadow-lg' : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => {
              setExpandedId(expandedId === rec.id ? null : rec.id);
              if (onRecommendationClick) onRecommendationClick(rec.id);
            }}
          >
            {/* Header */}
            <div className="flex items-start gap-4">
              {/* Priority Badge */}
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold ${getPriorityColor(rec.priority)}`}>
                {rec.priority}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-lg font-semibold text-gray-900">{rec.title}</h4>
                  {expandedId === rec.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>

                <p className="text-gray-700 mb-3">{rec.description}</p>

                {/* Metrics Row */}
                <div className="flex items-center gap-6 mb-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Zap size={16} className="text-orange-500" />
                    <span className="text-sm text-gray-600">Impact:</span>
                    <div className="flex items-center gap-1">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${getImpactColor(rec.impactScore)}`}
                          style={{ width: `${rec.impactScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold">{rec.impactScore}/100</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-blue-500" />
                    <span className="text-sm text-gray-600">Feedback:</span>
                    <span className="text-sm font-semibold">{rec.feedbackCount}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <AlertTriangle size={16} className="text-red-500" />
                    <span className="text-sm text-gray-600">Severity:</span>
                    {getSeverityBadge(rec.severity)}
                  </div>

                  <div className="flex items-center gap-2">
                    <TrendingUp size={16} className="text-green-500" />
                    <span className="text-sm text-gray-600">Effort:</span>
                    {getEffortBadge(rec.estimatedEffort)}
                  </div>
                </div>

                {/* Related Themes */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm text-gray-600">Related Themes:</span>
                  {rec.relatedThemes.map(theme => (
                    <Badge key={theme} variant="info">{theme}</Badge>
                  ))}
                </div>

                {/* Expanded Content */}
                {expandedId === rec.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h5 className="font-semibold text-gray-800 mb-3">
                      Supporting Verbatims ({rec.supportingVerbatims.length})
                    </h5>
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {rec.supportingVerbatims.slice(0, 5).map((verbatim) => (
                        <div
                          key={verbatim.id}
                          className="bg-gray-50 p-3 rounded-md text-sm"
                        >
                          <p className="text-gray-700 italic mb-2">"{verbatim.text}"</p>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Badge variant={verbatim.sentiment === 'positive' ? 'success' : 'danger'}>
                              {verbatim.sentiment}
                            </Badge>
                            <span>•</span>
                            <span>{verbatim.source}</span>
                            <span>•</span>
                            <span>{verbatim.author}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h5 className="font-semibold text-blue-900 mb-2">Prioritization Criteria</h5>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• <strong>Impact Score</strong>: Calculated from feedback volume, severity, and user pain intensity</li>
          <li>• <strong>Priority Ranking</strong>: Higher priority = more critical user pain points</li>
          <li>• <strong>Severity</strong>: Based on feature functionality impact and user workflow disruption</li>
          <li>• <strong>Effort</strong>: Estimated development effort (Small: 1-2 weeks, Medium: 2-4 weeks, Large: 1-2 months)</li>
        </ul>
      </div>
    </Card>
  );
};
