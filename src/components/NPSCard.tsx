import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card } from './Card';
import type { NPSData } from '../types';

interface NPSCardProps {
  data: NPSData;
}

export const NPSCard: React.FC<NPSCardProps> = ({ data }) => {
  const getScoreColor = (score: number) => {
    if (score >= 50) return 'text-green-600';
    if (score >= 0) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 50) return 'Excellent';
    if (score >= 30) return 'Great';
    if (score >= 0) return 'Good';
    if (score >= -20) return 'Needs Improvement';
    return 'Critical';
  };

  const TrendIcon = data.trend === 'up' ? TrendingUp : data.trend === 'down' ? TrendingDown : Minus;
  const trendColor = data.trend === 'up' ? 'text-green-600' : data.trend === 'down' ? 'text-red-600' : 'text-gray-600';

  const promoterPercentage = (data.promoters / data.totalResponses) * 100;
  const passivePercentage = (data.passives / data.totalResponses) * 100;
  const detractorPercentage = (data.detractors / data.totalResponses) * 100;

  return (
    <Card title="Net Promoter Score (NPS)">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className={`text-5xl font-bold ${getScoreColor(data.score)}`}>
            {data.score}
          </div>
          <div className="text-sm text-gray-500 mt-1">{getScoreLabel(data.score)}</div>
        </div>
        <div className={`flex items-center gap-1 ${trendColor}`}>
          <TrendIcon size={20} />
          <span className="text-sm font-medium">
            {data.previousScore !== undefined && (
              <>
                {Math.abs(data.score - data.previousScore)} pts
                <span className="text-xs text-gray-500 ml-1">vs last period</span>
              </>
            )}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Promoters (9-10)</span>
            <span className="font-medium text-green-700">{data.promoters} ({promoterPercentage.toFixed(1)}%)</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{ width: `${promoterPercentage}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Passives (7-8)</span>
            <span className="font-medium text-yellow-700">{data.passives} ({passivePercentage.toFixed(1)}%)</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-yellow-500 h-2 rounded-full"
              style={{ width: `${passivePercentage}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Detractors (0-6)</span>
            <span className="font-medium text-red-700">{data.detractors} ({detractorPercentage.toFixed(1)}%)</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-red-500 h-2 rounded-full"
              style={{ width: `${detractorPercentage}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="text-sm text-gray-500">
          Based on {data.totalResponses.toLocaleString()} responses
        </div>
      </div>
    </Card>
  );
};
