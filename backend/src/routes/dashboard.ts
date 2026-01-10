import { Router } from 'express';
import { PrismaClient, Product, Theme, Sentiment } from '@prisma/client';
import { subDays } from '../utils/helpers';

const router = Router();
const prisma = new PrismaClient();

/**
 * GET /api/v1/dashboard/:product
 * Get dashboard data for a specific product
 * Query params: dateRange (7d, 30d, 90d), source (reddit, all)
 */
router.get('/:product', async (req, res) => {
  try {
    const { product } = req.params;
    const { dateRange = '7d', source = 'all' } = req.query;

    // Validate product
    const productEnum = product === 'Teams Search' ? Product.TEAMS_SEARCH : Product.OUTLOOK_SEARCH;

    // Calculate date range
    const days = dateRange === '30d' ? 30 : dateRange === '90d' ? 90 : 7;
    const startDate = subDays(new Date(), days);

    // Fetch theme clusters
    const themeClusters = await getThemeClusters(productEnum, startDate);

    // Fetch recommendations
    const recommendations = await getRecommendations(productEnum);

    // Get total feedback count
    const totalFeedback = await prisma.socialPost.count({
      where: {
        product: productEnum,
        postedAt: { gte: startDate },
      },
    });

    res.json({
      product: product,
      themeClusters,
      recommendations,
      totalFeedback,
      dateRange: {
        start: startDate,
        end: new Date(),
      },
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

/**
 * GET /api/v1/dashboard/verbatims
 * Get verbatims with filters
 */
router.get('/verbatims/all', async (req, res) => {
  try {
    const { product, theme, sentiment, source, page = '1', limit = '50' } = req.query;

    const where: any = {};

    if (product) {
      where.product = product === 'Teams Search' ? Product.TEAMS_SEARCH : Product.OUTLOOK_SEARCH;
    }
    if (theme) {
      where.theme = theme;
    }
    if (sentiment) {
      where.sentiment = sentiment;
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const [verbatims, total] = await Promise.all([
      prisma.socialPost.findMany({
        where,
        orderBy: { postedAt: 'desc' },
        skip,
        take: parseInt(limit as string),
      }),
      prisma.socialPost.count({ where }),
    ]);

    res.json({
      data: verbatims.map(mapPostToVerbatim),
      total,
      page: parseInt(page as string),
      totalPages: Math.ceil(total / parseInt(limit as string)),
    });
  } catch (error) {
    console.error('Error fetching verbatims:', error);
    res.status(500).json({ error: 'Failed to fetch verbatims' });
  }
});

/**
 * Helper: Get theme clusters for a product
 */
async function getThemeClusters(product: Product, startDate: Date) {
  const posts = await prisma.socialPost.findMany({
    where: {
      product,
      postedAt: { gte: startDate },
      theme: { not: null },
      sentiment: { not: null },
    },
    include: {
      aiAnalysis: true,
    },
  });

  // Group by theme
  const themeMap = new Map<Theme, any>();

  for (const post of posts) {
    if (!post.theme) continue;

    if (!themeMap.has(post.theme)) {
      themeMap.set(post.theme, {
        theme: formatTheme(post.theme),
        totalCount: 0,
        positiveCount: 0,
        negativeCount: 0,
        neutralCount: 0,
        sentimentScore: 0,
        verbatims: [],
        trend: 'stable',
        trendPercentage: 0,
      });
    }

    const cluster = themeMap.get(post.theme)!;
    cluster.totalCount++;

    if (post.sentiment === Sentiment.POSITIVE) cluster.positiveCount++;
    if (post.sentiment === Sentiment.NEGATIVE) cluster.negativeCount++;
    if (post.sentiment === Sentiment.NEUTRAL) cluster.neutralCount++;

    cluster.verbatims.push(mapPostToVerbatim(post));
  }

  // Calculate sentiment scores
  const clusters = Array.from(themeMap.values());
  for (const cluster of clusters) {
    cluster.sentimentScore = Math.round(
      ((cluster.positiveCount - cluster.negativeCount) / cluster.totalCount) * 100
    );
    // Simple trend calculation (could be improved with historical data)
    cluster.trend = cluster.sentimentScore > 20 ? 'up' : cluster.sentimentScore < -20 ? 'down' : 'stable';
    cluster.trendPercentage = Math.abs(cluster.sentimentScore) / 2;
  }

  return clusters.sort((a, b) => b.totalCount - a.totalCount);
}

/**
 * Helper: Get recommendations for a product
 */
async function getRecommendations(product: Product) {
  const recommendations = await prisma.featureRecommendation.findMany({
    where: { product },
    orderBy: { priority: 'asc' },
    take: 10,
  });

  return recommendations.map((rec) => ({
    id: rec.id,
    title: rec.title,
    description: rec.description,
    relatedThemes: JSON.parse(rec.relatedThemes),
    priority: rec.priority,
    impactScore: rec.impactScore,
    feedbackCount: rec.feedbackCount,
    severity: rec.severity.toLowerCase(),
    estimatedEffort: rec.estimatedEffort.toLowerCase(),
    supportingVerbatims: [],
  }));
}

/**
 * Helper: Map database post to frontend verbatim format
 */
function mapPostToVerbatim(post: any) {
  return {
    id: post.id,
    text: post.text,
    source: post.source === 'REDDIT' ? 'Reddit' : 'X',
    product: post.product === 'TEAMS_SEARCH' ? 'Teams Search' : 'Outlook Search',
    theme: formatTheme(post.theme),
    sentiment: post.sentiment?.toLowerCase() || 'neutral',
    date: post.postedAt,
    author: post.author,
    url: post.url,
    upvotes: post.upvotes,
  };
}

/**
 * Helper: Format theme enum to display string
 */
function formatTheme(theme: Theme | null): string {
  if (!theme) return 'Unknown';
  const map: Record<Theme, string> = {
    SEARCH_ACCURACY: 'Search Accuracy',
    PERFORMANCE: 'Performance',
    UX_UI: 'UX/UI',
    FEATURES: 'Features',
    INTEGRATION: 'Integration',
    RELIABILITY: 'Reliability',
    MOBILE_EXPERIENCE: 'Mobile Experience',
  };
  return map[theme] || theme;
}

export { router as dashboardRouter };
