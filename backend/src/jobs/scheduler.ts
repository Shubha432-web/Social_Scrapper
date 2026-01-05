/**
 * Background job scheduler
 *
 * This file sets up periodic jobs to:
 * 1. Fetch posts from Reddit every hour
 * 2. Analyze new posts with Claude AI
 * 3. Update aggregated statistics
 *
 * For now, we'll use simple setInterval.
 * In production, consider using Bull + Redis for robust job queuing.
 */

import { getRedditService } from '../services/redditService';
import { getClaudeService } from '../services/claudeService';

const ONE_HOUR = 60 * 60 * 1000;

/**
 * Start background job scheduler
 */
export function startScheduler() {
  console.log('⏰ Starting background job scheduler...');

  // Job 1: Fetch Reddit posts every hour
  setInterval(async () => {
    try {
      console.log('🔄 [Scheduled] Fetching Reddit posts...');
      const redditService = getRedditService();
      await redditService.fetchAllPosts(7);
    } catch (error) {
      console.error('❌ Error in scheduled Reddit fetch:', error);
    }
  }, ONE_HOUR);

  // Job 2: Analyze posts every 30 minutes
  setInterval(async () => {
    try {
      console.log('🔄 [Scheduled] Analyzing posts with Claude...');
      const claudeService = getClaudeService();
      await claudeService.analyzeUnanalyzedPosts();
    } catch (error) {
      console.error('❌ Error in scheduled analysis:', error);
    }
  }, ONE_HOUR / 2);

  console.log('✅ Background jobs scheduled:');
  console.log('   - Reddit fetch: every 1 hour');
  console.log('   - AI analysis: every 30 minutes');
}

/**
 * Run initial data load (called on server startup)
 */
export async function runInitialLoad() {
  console.log('🚀 Running initial data load...');

  try {
    // Fetch Reddit posts
    const redditService = getRedditService();
    await redditService.fetchAllPosts(7);

    // Analyze posts
    const claudeService = getClaudeService();
    await claudeService.analyzeUnanalyzedPosts();

    console.log('✅ Initial data load complete');
  } catch (error) {
    console.error('❌ Error during initial load:', error);
    console.log('⚠️  Server will continue, but dashboard may have no data');
  }
}
