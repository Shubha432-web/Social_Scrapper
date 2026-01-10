import { Router } from 'express';
import { getRedditService } from '../services/redditService';
import { getClaudeService } from '../services/claudeService';

const router = Router();

/**
 * POST /api/v1/jobs/fetch-reddit
 * Trigger Reddit data fetch manually
 */
router.post('/fetch-reddit', async (req, res) => {
  try {
    console.log('🔄 Manual Reddit fetch triggered');
    const redditService = getRedditService();
    const result = await redditService.fetchAllPosts(7);

    res.json({
      success: true,
      message: 'Reddit fetch completed',
      data: result,
    });
  } catch (error: any) {
    console.error('Error in fetch-reddit job:', error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/v1/jobs/analyze-sentiment
 * Trigger AI sentiment analysis manually
 */
router.post('/analyze-sentiment', async (req, res) => {
  try {
    console.log('🔄 Manual sentiment analysis triggered');
    const claudeService = getClaudeService();
    const count = await claudeService.analyzeUnanalyzedPosts();

    res.json({
      success: true,
      message: 'Sentiment analysis completed',
      postsAnalyzed: count,
    });
  } catch (error: any) {
    console.error('Error in analyze-sentiment job:', error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/v1/jobs/full-refresh
 * Fetch from Reddit AND run sentiment analysis
 */
router.post('/full-refresh', async (req, res) => {
  try {
    console.log('🔄 Full refresh triggered');

    // Step 1: Fetch from Reddit
    const redditService = getRedditService();
    const fetchResult = await redditService.fetchAllPosts(7);

    // Step 2: Analyze sentiment
    const claudeService = getClaudeService();
    const analyzed = await claudeService.analyzeUnanalyzedPosts();

    res.json({
      success: true,
      message: 'Full refresh completed',
      fetched: fetchResult,
      analyzed,
    });
  } catch (error: any) {
    console.error('Error in full-refresh job:', error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

export { router as jobsRouter };
