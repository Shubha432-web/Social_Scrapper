import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Minus, ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from './Card';
import type { ThemeCluster } from '../types';

interface ThemeClustersProps {
  clusters: ThemeCluster[];
  onThemeClick?: (theme: string) => void;
}

export const ThemeClusters: React.FC<ThemeClustersProps> = ({ clusters, onThemeClick }) => {
  const [sortBy, setSortBy] = useState<'volume' | 'sentiment'>('volume');
  const [expandedTheme, setExpandedTheme] = useState<string | null>(null);

  const sortedClusters = [...clusters].sort((a, b) => {
    if (sortBy === 'volume') {
      return b.totalCount - a.totalCount;
    }
    return a.sentimentScore - b.sentimentScore; // Most negative first
  });

  const chartData = sortedClusters.map(cluster => ({
    name: cluster.theme,
    Positive: cluster.positiveCount,
    Negative: -cluster.negativeCount, // Negative for visual effect
    Neutral: cluster.neutralCount,
    sentiment: cluster.sentimentScore
  }));

  const getSentimentColor = (score: number) => {
    if (score >= 30) return 'text-green-600';
    if (score >= 0) return 'text-yellow-600';
    if (score >= -30) return 'text-orange-600';
    return 'text-red-600';
  };

  const getSentimentBgColor = (score: number) => {
    if (score >= 30) return 'bg-green-50';
    if (score >= 0) return 'bg-yellow-50';
    if (score >= -30) return 'bg-orange-50';
    return 'bg-red-50';
  };

  const TrendIcon = (trend: 'up' | 'down' | 'stable') => {
    if (trend === 'up') return <TrendingUp size={16} className="text-green-600" />;
    if (trend === 'down') return <TrendingDown size={16} className="text-red-600" />;
    return <Minus size={16} className="text-gray-600" />;
  };

  return (
    <Card title="Feedback Themes">
      <div className="mb-4 flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Click on a theme to view detailed verbatims
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setSortBy('volume')}
            className={`px-3 py-1.5 text-sm rounded-md ${
              sortBy === 'volume'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Sort by Volume
          </button>
          <button
            onClick={() => setSortBy('sentiment')}
            className={`px-3 py-1.5 text-sm rounded-md ${
              sortBy === 'sentiment'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Sort by Sentiment
          </button>
        </div>
      </div>

      <div className="mb-6">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} stackOffset="sign">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} fontSize={12} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Positive" fill="#10b981" stackId="stack" />
            <Bar dataKey="Neutral" fill="#6b7280" stackId="stack" />
            <Bar dataKey="Negative" fill="#ef4444" stackId="stack" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3">
        {sortedClusters.map((cluster) => (
          <div
            key={cluster.theme}
            className={`border rounded-lg p-4 transition-all ${getSentimentBgColor(cluster.sentimentScore)} border-gray-200 hover:shadow-md cursor-pointer`}
            onClick={() => {
              setExpandedTheme(expandedTheme === cluster.theme ? null : cluster.theme);
              if (onThemeClick) onThemeClick(cluster.theme);
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-gray-800">{cluster.theme}</h4>
                  {TrendIcon(cluster.trend)}
                  <span className={`text-xs ${cluster.trend === 'up' ? 'text-green-600' : cluster.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                    {cluster.trend === 'up' ? '+' : ''}{cluster.trendPercentage}%
                  </span>
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {cluster.totalCount} mentions
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className={`text-2xl font-bold ${getSentimentColor(cluster.sentimentScore)}`}>
                  {cluster.sentimentScore > 0 ? '+' : ''}{cluster.sentimentScore}
                </div>
                {expandedTheme === cluster.theme ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </div>

            {expandedTheme === cluster.theme && (
              <div className="mt-4 pt-4 border-t border-gray-300">
                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div className="text-center">
                    <div className="text-xs text-gray-600 mb-1">Positive</div>
                    <div className="text-lg font-semibold text-green-600">
                      {cluster.positiveCount}
                    </div>
                    <div className="text-xs text-gray-500">
                      {((cluster.positiveCount / cluster.totalCount) * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-gray-600 mb-1">Neutral</div>
                    <div className="text-lg font-semibold text-gray-600">
                      {cluster.neutralCount}
                    </div>
                    <div className="text-xs text-gray-500">
                      {((cluster.neutralCount / cluster.totalCount) * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-gray-600 mb-1">Negative</div>
                    <div className="text-lg font-semibold text-red-600">
                      {cluster.negativeCount}
                    </div>
                    <div className="text-xs text-gray-500">
                      {((cluster.negativeCount / cluster.totalCount) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3 flex overflow-hidden">
                  <div
                    className="bg-green-500"
                    style={{ width: `${(cluster.positiveCount / cluster.totalCount) * 100}%` }}
                  />
                  <div
                    className="bg-gray-400"
                    style={{ width: `${(cluster.neutralCount / cluster.totalCount) * 100}%` }}
                  />
                  <div
                    className="bg-red-500"
                    style={{ width: `${(cluster.negativeCount / cluster.totalCount) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};
