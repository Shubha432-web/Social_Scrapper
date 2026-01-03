import React, { useState, useMemo } from 'react';
import { Calendar } from 'lucide-react';
import { format, subDays } from 'date-fns';
import { NPSCard } from './NPSCard';
import { ThemeClusters } from './ThemeClusters';
import { Verbatims } from './Verbatims';
import { FeatureRecommendations } from './FeatureRecommendations';
import type { Product, SocialSource, ThemeCategory, ProductDashboardData } from '../types';

interface DashboardProps {
  data: ProductDashboardData;
  allData?: ProductDashboardData[];
}

export const Dashboard: React.FC<DashboardProps> = ({ data, allData = [] }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product>(data.product);
  const [selectedSource, setSelectedSource] = useState<SocialSource | 'all'>('all');
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('7d');
  const [selectedTheme, setSelectedTheme] = useState<ThemeCategory | 'all'>('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'verbatims' | 'recommendations'>('overview');

  // Get current product data
  const currentData = useMemo(() => {
    return allData.find(d => d.product === selectedProduct) || data;
  }, [selectedProduct, allData, data]);

  // Filter verbatims based on selections
  const filteredVerbatims = useMemo(() => {
    let verbatims = currentData.themeClusters.flatMap(cluster => cluster.verbatims);

    if (selectedSource !== 'all') {
      verbatims = verbatims.filter(v => v.source === selectedSource);
    }

    if (selectedTheme !== 'all') {
      verbatims = verbatims.filter(v => v.theme === selectedTheme);
    }

    return verbatims;
  }, [currentData, selectedSource, selectedTheme]);

  const getDateRangeText = () => {
    const now = new Date();
    const start = dateRange === '7d' ? subDays(now, 7) : dateRange === '30d' ? subDays(now, 30) : subDays(now, 90);
    return `${format(start, 'MMM dd, yyyy')} - ${format(now, 'MMM dd, yyyy')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Social Sentiment Dashboard</h1>
              <p className="text-sm text-gray-600 mt-1">Monitor user feedback for Microsoft Search products</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar size={16} />
              <span>{getDateRangeText()}</span>
            </div>
          </div>

          {/* Global Filters */}
          <div className="flex items-center gap-4 flex-wrap">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Product</label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value as Product)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="Teams Search">Teams Search</option>
                <option value="Outlook Search">Outlook Search</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value as '7d' | '30d' | '90d')}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Source</label>
              <select
                value={selectedSource}
                onChange={(e) => setSelectedSource(e.target.value as SocialSource | 'all')}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="all">All Sources</option>
                <option value="Reddit">Reddit</option>
                <option value="X">X (Twitter)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Theme Filter</label>
              <select
                value={selectedTheme}
                onChange={(e) => setSelectedTheme(e.target.value as ThemeCategory | 'all')}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="all">All Themes</option>
                <option value="Search Accuracy">Search Accuracy</option>
                <option value="Performance">Performance</option>
                <option value="UX/UI">UX/UI</option>
                <option value="Features">Features</option>
                <option value="Integration">Integration</option>
                <option value="Reliability">Reliability</option>
                <option value="Mobile Experience">Mobile Experience</option>
              </select>
            </div>

            <div className="ml-auto">
              <label className="block text-xs font-medium text-gray-700 mb-1">&nbsp;</label>
              <div className="text-sm bg-blue-50 px-4 py-2 rounded-md border border-blue-200">
                <span className="font-semibold text-blue-900">{currentData.totalFeedback.toLocaleString()}</span>
                <span className="text-blue-700 ml-1">total mentions</span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-4 border-b border-gray-200">
            <div className="flex gap-4">
              <button
                onClick={() => setActiveTab('overview')}
                className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'overview'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('verbatims')}
                className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'verbatims'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                Verbatims ({filteredVerbatims.length})
              </button>
              <button
                onClick={() => setActiveTab('recommendations')}
                className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'recommendations'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                Feature Recommendations ({currentData.recommendations.length})
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* NPS Card */}
            <div className="lg:col-span-1">
              <NPSCard data={currentData.nps} />
            </div>

            {/* Theme Clusters */}
            <div className="lg:col-span-2">
              <ThemeClusters
                clusters={currentData.themeClusters}
                onThemeClick={(theme) => {
                  setSelectedTheme(theme as ThemeCategory);
                  setActiveTab('verbatims');
                }}
              />
            </div>

            {/* Top Recommendations Preview */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">Top 3 Priority Recommendations</h3>
                  <button
                    onClick={() => setActiveTab('recommendations')}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    View All →
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {currentData.recommendations.slice(0, 3).map((rec) => (
                    <div
                      key={rec.id}
                      className="border-2 border-gray-200 rounded-lg p-4 hover:border-blue-500 transition-all cursor-pointer"
                      onClick={() => setActiveTab('recommendations')}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
                          {rec.priority}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 text-sm mb-1">{rec.title}</h4>
                          <p className="text-xs text-gray-600 line-clamp-2">{rec.description}</p>
                          <div className="mt-2 flex items-center gap-2 text-xs">
                            <span className="text-gray-500">{rec.feedbackCount} mentions</span>
                            <span className="text-gray-400">•</span>
                            <span className={`font-medium ${
                              rec.severity === 'critical' ? 'text-red-600' : 'text-orange-600'
                            }`}>
                              {rec.severity}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'verbatims' && (
          <Verbatims verbatims={filteredVerbatims} />
        )}

        {activeTab === 'recommendations' && (
          <FeatureRecommendations recommendations={currentData.recommendations} />
        )}
      </main>
    </div>
  );
};
