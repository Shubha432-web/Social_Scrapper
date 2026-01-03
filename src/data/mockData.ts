import type { ProductDashboardData, Verbatim, ThemeCluster, FeatureRecommendation, NPSData } from '../types';

const now = new Date();
const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

// Mock Verbatims for Teams Search
const teamsVerbatims: Verbatim[] = [
  {
    id: 'tv1',
    text: "Teams search is painfully slow. Takes 5+ seconds to return results for simple queries. This is unacceptable for productivity.",
    source: 'Reddit',
    product: 'Teams Search',
    theme: 'Performance',
    sentiment: 'negative',
    date: new Date('2025-12-28'),
    author: 'productivitynerd',
    url: 'https://reddit.com/r/microsoft/comments/example1',
    upvotes: 234
  },
  {
    id: 'tv2',
    text: "Love the new Teams search! Finally can find messages from months ago. The relevance is much better than before.",
    source: 'X',
    product: 'Teams Search',
    theme: 'Search Accuracy',
    sentiment: 'positive',
    date: new Date('2025-12-30'),
    author: '@techworker',
    url: 'https://x.com/techworker/status/example',
    upvotes: 89
  },
  {
    id: 'tv3',
    text: "Why can't I search within specific channels? The UX is confusing - I have to filter after searching instead of scoping before.",
    source: 'Reddit',
    product: 'Teams Search',
    theme: 'UX/UI',
    sentiment: 'negative',
    date: new Date('2025-12-27'),
    author: 'uxcritique',
    url: 'https://reddit.com/r/microsoftteams/comments/example2',
    upvotes: 156
  },
  {
    id: 'tv4',
    text: "Search doesn't find files shared in chat. I know I shared that document yesterday but Teams search returns nothing. Frustrating!",
    source: 'X',
    product: 'Teams Search',
    theme: 'Search Accuracy',
    sentiment: 'negative',
    date: new Date('2025-12-29'),
    author: '@remote_manager',
    url: 'https://x.com/remote_manager/status/example2',
    upvotes: 312
  },
  {
    id: 'tv5',
    text: "Teams mobile search is barely functional. Results are different from desktop and the interface is clunky.",
    source: 'Reddit',
    product: 'Teams Search',
    theme: 'Mobile Experience',
    sentiment: 'negative',
    date: new Date('2025-12-26'),
    author: 'mobilefirst',
    url: 'https://reddit.com/r/microsoftteams/comments/example3',
    upvotes: 178
  },
  {
    id: 'tv6',
    text: "Search integration with SharePoint is seamless now. Can find documents across Teams and SharePoint in one search!",
    source: 'X',
    product: 'Teams Search',
    theme: 'Integration',
    sentiment: 'positive',
    date: new Date('2025-12-31'),
    author: '@msftfan',
    url: 'https://x.com/msftfan/status/example3',
    upvotes: 67
  },
  {
    id: 'tv7',
    text: "The search sometimes crashes Teams entirely on my Mac. Lost work multiple times because of this.",
    source: 'Reddit',
    product: 'Teams Search',
    theme: 'Reliability',
    sentiment: 'negative',
    date: new Date('2025-12-25'),
    author: 'macuser2025',
    url: 'https://reddit.com/r/microsoft/comments/example4',
    upvotes: 445
  },
  {
    id: 'tv8',
    text: "Finally! The new filter options make it so much easier to narrow down search results. Well done Microsoft!",
    source: 'X',
    product: 'Teams Search',
    theme: 'Features',
    sentiment: 'positive',
    date: new Date('2025-12-29'),
    author: '@corporateIT',
    url: 'https://x.com/corporateIT/status/example4',
    upvotes: 92
  },
  {
    id: 'tv9',
    text: "Search performance degrades significantly in large teams (1000+ members). Need serious optimization.",
    source: 'Reddit',
    product: 'Teams Search',
    theme: 'Performance',
    sentiment: 'negative',
    date: new Date('2025-12-30'),
    author: 'enterpriseit',
    url: 'https://reddit.com/r/sysadmin/comments/example5',
    upvotes: 267
  },
  {
    id: 'tv10',
    text: "The search UI is clean and intuitive. Love how results are categorized by type (messages, files, people).",
    source: 'X',
    product: 'Teams Search',
    theme: 'UX/UI',
    sentiment: 'positive',
    date: new Date('2025-12-31'),
    author: '@designthinking',
    url: 'https://x.com/designthinking/status/example5',
    upvotes: 54
  }
];

// Mock Verbatims for Outlook Search
const outlookVerbatims: Verbatim[] = [
  {
    id: 'ov1',
    text: "Outlook search is a disaster. Can't find emails I received yesterday. The indexing is completely broken.",
    source: 'Reddit',
    product: 'Outlook Search',
    theme: 'Search Accuracy',
    sentiment: 'negative',
    date: new Date('2025-12-28'),
    author: 'emailheavyuser',
    url: 'https://reddit.com/r/outlook/comments/example1',
    upvotes: 523
  },
  {
    id: 'ov2',
    text: "New Outlook search is blazing fast! Results appear instantly as I type. Huge improvement over old version.",
    source: 'X',
    product: 'Outlook Search',
    theme: 'Performance',
    sentiment: 'positive',
    date: new Date('2025-12-30'),
    author: '@productivitypro',
    url: 'https://x.com/productivitypro/status/example1',
    upvotes: 145
  },
  {
    id: 'ov3',
    text: "Why does search only show 50 results? I have 10,000+ emails and can't paginate through results properly. Bad UX.",
    source: 'Reddit',
    product: 'Outlook Search',
    theme: 'UX/UI',
    sentiment: 'negative',
    date: new Date('2025-12-27'),
    author: 'poweruser365',
    url: 'https://reddit.com/r/microsoft365/comments/example2',
    upvotes: 289
  },
  {
    id: 'ov4',
    text: "Search operators are powerful! Using 'from:', 'subject:', 'hasattachments:' makes finding emails so easy.",
    source: 'X',
    product: 'Outlook Search',
    theme: 'Features',
    sentiment: 'positive',
    date: new Date('2025-12-29'),
    author: '@outlookpro',
    url: 'https://x.com/outlookpro/status/example2',
    upvotes: 78
  },
  {
    id: 'ov5',
    text: "Outlook mobile search is terrible. Takes forever to load and often returns 'no results' for emails I know exist.",
    source: 'Reddit',
    product: 'Outlook Search',
    theme: 'Mobile Experience',
    sentiment: 'negative',
    date: new Date('2025-12-26'),
    author: 'mobileworker',
    url: 'https://reddit.com/r/outlook/comments/example3',
    upvotes: 401
  },
  {
    id: 'ov6',
    text: "Search integration with OneDrive attachments is great. Can search email content and attachment content together!",
    source: 'X',
    product: 'Outlook Search',
    theme: 'Integration',
    sentiment: 'positive',
    date: new Date('2025-12-31'),
    author: '@cloudnative',
    url: 'https://x.com/cloudnative/status/example3',
    upvotes: 63
  },
  {
    id: 'ov7',
    text: "Outlook search freezes constantly on Windows 11. Have to restart the app multiple times a day. Critical bug!",
    source: 'Reddit',
    product: 'Outlook Search',
    theme: 'Reliability',
    sentiment: 'negative',
    date: new Date('2025-12-25'),
    author: 'win11user',
    url: 'https://reddit.com/r/windows11/comments/example4',
    upvotes: 612
  },
  {
    id: 'ov8',
    text: "Advanced search filters are hidden and hard to discover. Most users don't even know they exist!",
    source: 'X',
    product: 'Outlook Search',
    theme: 'UX/UI',
    sentiment: 'negative',
    date: new Date('2025-12-28'),
    author: '@uxdesigner',
    url: 'https://x.com/uxdesigner/status/example4',
    upvotes: 134
  },
  {
    id: 'ov9',
    text: "Search performance in shared mailboxes is abysmal. 30+ second wait times for simple searches.",
    source: 'Reddit',
    product: 'Outlook Search',
    theme: 'Performance',
    sentiment: 'negative',
    date: new Date('2025-12-30'),
    author: 'sharedmailboxadmin',
    url: 'https://reddit.com/r/sysadmin/comments/example6',
    upvotes: 378
  },
  {
    id: 'ov10',
    text: "The new search suggestions as I type are incredibly helpful. Finds what I need before I finish typing!",
    source: 'X',
    product: 'Outlook Search',
    theme: 'Search Accuracy',
    sentiment: 'positive',
    date: new Date('2025-12-31'),
    author: '@emailexpert',
    url: 'https://x.com/emailexpert/status/example5',
    upvotes: 87
  }
];

// Theme Clusters for Teams Search
const teamsThemeClusters: ThemeCluster[] = [
  {
    theme: 'Performance',
    totalCount: 156,
    positiveCount: 23,
    negativeCount: 118,
    neutralCount: 15,
    sentimentScore: -61,
    verbatims: teamsVerbatims.filter(v => v.theme === 'Performance'),
    trend: 'down',
    trendPercentage: -15
  },
  {
    theme: 'Search Accuracy',
    totalCount: 243,
    positiveCount: 89,
    negativeCount: 134,
    neutralCount: 20,
    sentimentScore: -19,
    verbatims: teamsVerbatims.filter(v => v.theme === 'Search Accuracy'),
    trend: 'up',
    trendPercentage: 12
  },
  {
    theme: 'UX/UI',
    totalCount: 187,
    positiveCount: 67,
    negativeCount: 98,
    neutralCount: 22,
    sentimentScore: -17,
    verbatims: teamsVerbatims.filter(v => v.theme === 'UX/UI'),
    trend: 'stable',
    trendPercentage: 2
  },
  {
    theme: 'Mobile Experience',
    totalCount: 134,
    positiveCount: 18,
    negativeCount: 106,
    neutralCount: 10,
    sentimentScore: -66,
    verbatims: teamsVerbatims.filter(v => v.theme === 'Mobile Experience'),
    trend: 'down',
    trendPercentage: -22
  },
  {
    theme: 'Integration',
    totalCount: 98,
    positiveCount: 72,
    negativeCount: 18,
    neutralCount: 8,
    sentimentScore: 55,
    verbatims: teamsVerbatims.filter(v => v.theme === 'Integration'),
    trend: 'up',
    trendPercentage: 28
  },
  {
    theme: 'Reliability',
    totalCount: 112,
    positiveCount: 12,
    negativeCount: 95,
    neutralCount: 5,
    sentimentScore: -74,
    verbatims: teamsVerbatims.filter(v => v.theme === 'Reliability'),
    trend: 'down',
    trendPercentage: -31
  },
  {
    theme: 'Features',
    totalCount: 76,
    positiveCount: 58,
    negativeCount: 12,
    neutralCount: 6,
    sentimentScore: 61,
    verbatims: teamsVerbatims.filter(v => v.theme === 'Features'),
    trend: 'up',
    trendPercentage: 18
  }
];

// Theme Clusters for Outlook Search
const outlookThemeClusters: ThemeCluster[] = [
  {
    theme: 'Search Accuracy',
    totalCount: 312,
    positiveCount: 67,
    negativeCount: 221,
    neutralCount: 24,
    sentimentScore: -49,
    verbatims: outlookVerbatims.filter(v => v.theme === 'Search Accuracy'),
    trend: 'down',
    trendPercentage: -18
  },
  {
    theme: 'Performance',
    totalCount: 267,
    positiveCount: 89,
    negativeCount: 156,
    neutralCount: 22,
    sentimentScore: -25,
    verbatims: outlookVerbatims.filter(v => v.theme === 'Performance'),
    trend: 'up',
    trendPercentage: 8
  },
  {
    theme: 'UX/UI',
    totalCount: 198,
    positiveCount: 45,
    negativeCount: 134,
    neutralCount: 19,
    sentimentScore: -45,
    verbatims: outlookVerbatims.filter(v => v.theme === 'UX/UI'),
    trend: 'stable',
    trendPercentage: -3
  },
  {
    theme: 'Mobile Experience',
    totalCount: 223,
    positiveCount: 28,
    negativeCount: 183,
    neutralCount: 12,
    sentimentScore: -69,
    verbatims: outlookVerbatims.filter(v => v.theme === 'Mobile Experience'),
    trend: 'down',
    trendPercentage: -25
  },
  {
    theme: 'Integration',
    totalCount: 87,
    positiveCount: 64,
    negativeCount: 15,
    neutralCount: 8,
    sentimentScore: 56,
    verbatims: outlookVerbatims.filter(v => v.theme === 'Integration'),
    trend: 'up',
    trendPercentage: 22
  },
  {
    theme: 'Reliability',
    totalCount: 189,
    positiveCount: 15,
    negativeCount: 167,
    neutralCount: 7,
    sentimentScore: -80,
    verbatims: outlookVerbatims.filter(v => v.theme === 'Reliability'),
    trend: 'down',
    trendPercentage: -35
  },
  {
    theme: 'Features',
    totalCount: 92,
    positiveCount: 71,
    negativeCount: 14,
    neutralCount: 7,
    sentimentScore: 62,
    verbatims: outlookVerbatims.filter(v => v.theme === 'Features'),
    trend: 'up',
    trendPercentage: 15
  }
];

// Feature Recommendations for Teams Search
const teamsRecommendations: FeatureRecommendation[] = [
  {
    id: 'tr1',
    title: 'Fix Critical Reliability Issues on macOS',
    description: 'Address search crashes on Mac causing data loss and productivity disruption',
    relatedThemes: ['Reliability'],
    priority: 1,
    impactScore: 95,
    feedbackCount: 112,
    severity: 'critical',
    estimatedEffort: 'medium',
    supportingVerbatims: teamsVerbatims.filter(v => v.theme === 'Reliability')
  },
  {
    id: 'tr2',
    title: 'Optimize Mobile Search Experience',
    description: 'Improve mobile search performance and feature parity with desktop',
    relatedThemes: ['Mobile Experience', 'Performance'],
    priority: 2,
    impactScore: 88,
    feedbackCount: 134,
    severity: 'high',
    estimatedEffort: 'large',
    supportingVerbatims: teamsVerbatims.filter(v => v.theme === 'Mobile Experience')
  },
  {
    id: 'tr3',
    title: 'Improve Search Performance in Large Teams',
    description: 'Optimize search indexing and query performance for teams with 1000+ members',
    relatedThemes: ['Performance'],
    priority: 3,
    impactScore: 82,
    feedbackCount: 156,
    severity: 'high',
    estimatedEffort: 'large',
    supportingVerbatims: teamsVerbatims.filter(v => v.theme === 'Performance')
  },
  {
    id: 'tr4',
    title: 'Add Pre-Search Scoping Controls',
    description: 'Allow users to scope search to specific channels/chats before executing query',
    relatedThemes: ['UX/UI', 'Features'],
    priority: 4,
    impactScore: 71,
    feedbackCount: 187,
    severity: 'medium',
    estimatedEffort: 'small',
    supportingVerbatims: teamsVerbatims.filter(v => v.theme === 'UX/UI')
  },
  {
    id: 'tr5',
    title: 'Enhance File Search in Chat',
    description: 'Improve indexing and retrieval of files shared in chat conversations',
    relatedThemes: ['Search Accuracy'],
    priority: 5,
    impactScore: 69,
    feedbackCount: 243,
    severity: 'medium',
    estimatedEffort: 'medium',
    supportingVerbatims: teamsVerbatims.filter(v => v.theme === 'Search Accuracy')
  }
];

// Feature Recommendations for Outlook Search
const outlookRecommendations: FeatureRecommendation[] = [
  {
    id: 'or1',
    title: 'Fix Search Reliability on Windows 11',
    description: 'Eliminate search freezes and crashes affecting Windows 11 users',
    relatedThemes: ['Reliability'],
    priority: 1,
    impactScore: 98,
    feedbackCount: 189,
    severity: 'critical',
    estimatedEffort: 'medium',
    supportingVerbatims: outlookVerbatims.filter(v => v.theme === 'Reliability')
  },
  {
    id: 'or2',
    title: 'Rebuild Mobile Search from Ground Up',
    description: 'Complete overhaul of mobile search for performance and reliability',
    relatedThemes: ['Mobile Experience', 'Performance', 'Reliability'],
    priority: 2,
    impactScore: 92,
    feedbackCount: 223,
    severity: 'critical',
    estimatedEffort: 'large',
    supportingVerbatims: outlookVerbatims.filter(v => v.theme === 'Mobile Experience')
  },
  {
    id: 'or3',
    title: 'Fix Email Indexing Issues',
    description: 'Resolve critical indexing problems causing emails to not appear in search results',
    relatedThemes: ['Search Accuracy'],
    priority: 3,
    impactScore: 89,
    feedbackCount: 312,
    severity: 'critical',
    estimatedEffort: 'large',
    supportingVerbatims: outlookVerbatims.filter(v => v.theme === 'Search Accuracy')
  },
  {
    id: 'or4',
    title: 'Optimize Shared Mailbox Search Performance',
    description: 'Dramatically improve search speed in shared mailboxes (target <2s)',
    relatedThemes: ['Performance'],
    priority: 4,
    impactScore: 78,
    feedbackCount: 267,
    severity: 'high',
    estimatedEffort: 'medium',
    supportingVerbatims: outlookVerbatims.filter(v => v.theme === 'Performance')
  },
  {
    id: 'or5',
    title: 'Improve Search UX Discoverability',
    description: 'Make advanced search features more discoverable and easier to access',
    relatedThemes: ['UX/UI', 'Features'],
    priority: 5,
    impactScore: 65,
    feedbackCount: 198,
    severity: 'medium',
    estimatedEffort: 'small',
    supportingVerbatims: outlookVerbatims.filter(v => v.theme === 'UX/UI')
  },
  {
    id: 'or6',
    title: 'Implement Unlimited Result Pagination',
    description: 'Remove 50-result limit and add proper pagination for large result sets',
    relatedThemes: ['UX/UI'],
    priority: 6,
    impactScore: 58,
    feedbackCount: 198,
    severity: 'medium',
    estimatedEffort: 'small',
    supportingVerbatims: outlookVerbatims.filter(v => v.theme === 'UX/UI')
  }
];

// NPS Data
const teamsNPS: NPSData = {
  score: -12,
  promoters: 289,
  passives: 267,
  detractors: 450,
  totalResponses: 1006,
  trend: 'down',
  previousScore: -8
};

const outlookNPS: NPSData = {
  score: -28,
  promoters: 234,
  passives: 298,
  detractors: 836,
  totalResponses: 1368,
  trend: 'down',
  previousScore: -22
};

// Complete Dashboard Data
export const teamsDashboardData: ProductDashboardData = {
  product: 'Teams Search',
  nps: teamsNPS,
  themeClusters: teamsThemeClusters,
  recommendations: teamsRecommendations,
  totalFeedback: 1006,
  dateRange: {
    start: weekAgo,
    end: now
  }
};

export const outlookDashboardData: ProductDashboardData = {
  product: 'Outlook Search',
  nps: outlookNPS,
  themeClusters: outlookThemeClusters,
  recommendations: outlookRecommendations,
  totalFeedback: 1368,
  dateRange: {
    start: weekAgo,
    end: now
  }
};

export const allVerbatims = [...teamsVerbatims, ...outlookVerbatims];
