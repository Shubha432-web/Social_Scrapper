export type Product = 'Teams Search' | 'Outlook Search';
export type SocialSource = 'Reddit' | 'X';
export type SentimentType = 'positive' | 'negative' | 'neutral';
export type ThemeCategory = 'Search Accuracy' | 'Performance' | 'UX/UI' | 'Features' | 'Integration' | 'Reliability' | 'Mobile Experience';

export interface DateRange {
  start: Date;
  end: Date;
}

export interface Verbatim {
  id: string;
  text: string;
  source: SocialSource;
  product: Product;
  theme: ThemeCategory;
  sentiment: SentimentType;
  date: Date;
  author: string;
  url: string;
  upvotes?: number;
}

export interface ThemeCluster {
  theme: ThemeCategory;
  totalCount: number;
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
  sentimentScore: number; // -100 to 100
  verbatims: Verbatim[];
  trend: 'up' | 'down' | 'stable';
  trendPercentage: number;
}

export interface NPSData {
  score: number; // -100 to 100
  promoters: number;
  passives: number;
  detractors: number;
  totalResponses: number;
  trend: 'up' | 'down' | 'stable';
  previousScore?: number;
}

export interface FeatureRecommendation {
  id: string;
  title: string;
  description: string;
  relatedThemes: ThemeCategory[];
  priority: number; // 1 = highest priority
  impactScore: number; // 0-100
  feedbackCount: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
  estimatedEffort: 'small' | 'medium' | 'large';
  supportingVerbatims: Verbatim[];
}

export interface DashboardFilters {
  product: Product | 'all';
  source: SocialSource | 'all';
  dateRange: DateRange;
  themes: ThemeCategory[];
}

export interface ProductDashboardData {
  product: Product;
  nps: NPSData;
  themeClusters: ThemeCluster[];
  recommendations: FeatureRecommendation[];
  totalFeedback: number;
  dateRange: DateRange;
}
