import React, { useState, useMemo } from 'react';
import { ExternalLink, ThumbsUp, MessageCircle, Filter } from 'lucide-react';
import { format } from 'date-fns';
import { Card } from './Card';
import { Badge } from './Badge';
import type { Verbatim, SocialSource, SentimentType, ThemeCategory } from '../types';

interface VerbatimsProps {
  verbatims: Verbatim[];
  title?: string;
}

export const Verbatims: React.FC<VerbatimsProps> = ({ verbatims, title = 'User Feedback Verbatims' }) => {
  const [selectedSentiment, setSelectedSentiment] = useState<SentimentType | 'all'>('all');
  const [selectedSource, setSelectedSource] = useState<SocialSource | 'all'>('all');
  const [selectedTheme, setSelectedTheme] = useState<ThemeCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'upvotes'>('date');

  const filteredAndSorted = useMemo(() => {
    let filtered = verbatims.filter(v => {
      if (selectedSentiment !== 'all' && v.sentiment !== selectedSentiment) return false;
      if (selectedSource !== 'all' && v.source !== selectedSource) return false;
      if (selectedTheme !== 'all' && v.theme !== selectedTheme) return false;
      return true;
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'date') {
        return b.date.getTime() - a.date.getTime();
      }
      return (b.upvotes || 0) - (a.upvotes || 0);
    });
  }, [verbatims, selectedSentiment, selectedSource, selectedTheme, sortBy]);

  const getSentimentBadgeVariant = (sentiment: SentimentType) => {
    if (sentiment === 'positive') return 'success';
    if (sentiment === 'negative') return 'danger';
    return 'neutral';
  };

  const uniqueThemes = Array.from(new Set(verbatims.map(v => v.theme)));

  return (
    <Card title={title}>
      {/* Filters */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2 mb-3">
          <Filter size={16} className="text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Filters</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Sentiment</label>
            <select
              value={selectedSentiment}
              onChange={(e) => setSelectedSentiment(e.target.value as SentimentType | 'all')}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Sentiments</option>
              <option value="positive">Positive</option>
              <option value="neutral">Neutral</option>
              <option value="negative">Negative</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Source</label>
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value as SocialSource | 'all')}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Sources</option>
              <option value="Reddit">Reddit</option>
              <option value="X">X (Twitter)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Theme</label>
            <select
              value={selectedTheme}
              onChange={(e) => setSelectedTheme(e.target.value as ThemeCategory | 'all')}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Themes</option>
              {uniqueThemes.map(theme => (
                <option key={theme} value={theme}>{theme}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date' | 'upvotes')}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="date">Most Recent</option>
              <option value="upvotes">Most Upvoted</option>
            </select>
          </div>
        </div>

        <div className="mt-3 text-sm text-gray-600">
          Showing {filteredAndSorted.length} of {verbatims.length} verbatims
        </div>
      </div>

      {/* Verbatims List */}
      <div className="space-y-4 max-h-[600px] overflow-y-auto">
        {filteredAndSorted.map((verbatim) => (
          <div
            key={verbatim.id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant={getSentimentBadgeVariant(verbatim.sentiment)}>
                  {verbatim.sentiment}
                </Badge>
                <Badge variant="info">{verbatim.theme}</Badge>
                <Badge variant="neutral">{verbatim.source}</Badge>
              </div>
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <ThumbsUp size={14} />
                <span>{verbatim.upvotes || 0}</span>
              </div>
            </div>

            <p className="text-gray-800 leading-relaxed mb-3 italic">
              "{verbatim.text}"
            </p>

            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center gap-3">
                <span className="font-medium">{verbatim.author}</span>
                <span>•</span>
                <span>{format(verbatim.date, 'MMM dd, yyyy')}</span>
              </div>
              <a
                href={verbatim.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline"
              >
                View Source
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        ))}

        {filteredAndSorted.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <MessageCircle size={48} className="mx-auto mb-3 text-gray-400" />
            <p>No verbatims match the selected filters</p>
          </div>
        )}
      </div>
    </Card>
  );
};
