import Snoowrap from 'snoowrap';
import { PrismaClient, Source, Product } from '@prisma/client';

const prisma = new PrismaClient();

interface RedditConfig {
  clientId: string;
  clientSecret: string;
  username: string;
  password: string;
}

export class RedditService {
  private reddit: Snoowrap;

  constructor(config: RedditConfig) {
    this.reddit = new Snoowrap({
      userAgent: 'SocialFeedbackScraper/1.0.0',
      clientId: config.clientId,
      clientSecret: config.clientSecret,
      username: config.username,
      password: config.password,
    });

    // Disable warnings for missing properties
    this.reddit.config({ continueAfterRatelimitError: true, requestDelay: 1000 });
  }

  /**
   * Search Reddit for mentions of Teams Search
   */
  async fetchTeamsSearchPosts(daysBack: number = 7): Promise<number> {
    const keywords = [
      'Teams search',
      'Microsoft Teams search',
      'Teams search not working',
      'Teams search slow',
    ];

    const subreddits = ['microsoft', 'microsoftteams', 'Office365', 'sysadmin'];

    let totalFetched = 0;

    for (const subreddit of subreddits) {
      for (const keyword of keywords) {
        try {
          const results = await this.reddit
            .getSubreddit(subreddit)
            .search({
              query: keyword,
              time: 'week',
              sort: 'relevance',
              limit: 25,
            });

          for (const post of results) {
            await this.savePost(post, Product.TEAMS_SEARCH);
            totalFetched++;
          }

          // Also fetch comments for context
          for (const post of results.slice(0, 5)) {
            const comments = await post.expandReplies({ limit: 5, depth: 1 });
            // Process top comments as additional feedback
            const topComments = comments.comments.slice(0, 5);
            for (const comment of topComments) {
              if (comment.body && comment.body.length > 20) {
                await this.saveComment(comment, post, Product.TEAMS_SEARCH);
                totalFetched++;
              }
            }
          }
        } catch (error) {
          console.error(`Error fetching from r/${subreddit} with keyword "${keyword}":`, error);
        }
      }
    }

    console.log(`✅ Fetched ${totalFetched} posts/comments for Teams Search from Reddit`);
    return totalFetched;
  }

  /**
   * Search Reddit for mentions of Outlook Search
   */
  async fetchOutlookSearchPosts(daysBack: number = 7): Promise<number> {
    const keywords = [
      'Outlook search',
      'Outlook search not working',
      'Outlook search broken',
      'Outlook search slow',
    ];

    const subreddits = ['outlook', 'microsoft', 'Office365', 'sysadmin'];

    let totalFetched = 0;

    for (const subreddit of subreddits) {
      for (const keyword of keywords) {
        try {
          const results = await this.reddit
            .getSubreddit(subreddit)
            .search({
              query: keyword,
              time: 'week',
              sort: 'relevance',
              limit: 25,
            });

          for (const post of results) {
            await this.savePost(post, Product.OUTLOOK_SEARCH);
            totalFetched++;
          }

          // Also fetch comments
          for (const post of results.slice(0, 5)) {
            const comments = await post.expandReplies({ limit: 5, depth: 1 });
            const topComments = comments.comments.slice(0, 5);
            for (const comment of topComments) {
              if (comment.body && comment.body.length > 20) {
                await this.saveComment(comment, post, Product.OUTLOOK_SEARCH);
                totalFetched++;
              }
            }
          }
        } catch (error) {
          console.error(`Error fetching from r/${subreddit} with keyword "${keyword}":`, error);
        }
      }
    }

    console.log(`✅ Fetched ${totalFetched} posts/comments for Outlook Search from Reddit`);
    return totalFetched;
  }

  /**
   * Save a Reddit post to database
   */
  private async savePost(post: any, product: Product): Promise<void> {
    try {
      await prisma.socialPost.upsert({
        where: { externalId: `reddit_${post.id}` },
        update: {
          upvotes: post.ups,
        },
        create: {
          externalId: `reddit_${post.id}`,
          text: `${post.title}\n\n${post.selftext || ''}`.trim(),
          source: Source.REDDIT,
          product,
          author: post.author.name,
          authorId: post.author.id,
          url: `https://reddit.com${post.permalink}`,
          upvotes: post.ups,
          postedAt: new Date(post.created_utc * 1000),
        },
      });
    } catch (error) {
      console.error(`Error saving post ${post.id}:`, error);
    }
  }

  /**
   * Save a Reddit comment to database
   */
  private async saveComment(comment: any, post: any, product: Product): Promise<void> {
    try {
      await prisma.socialPost.upsert({
        where: { externalId: `reddit_comment_${comment.id}` },
        update: {
          upvotes: comment.ups,
        },
        create: {
          externalId: `reddit_comment_${comment.id}`,
          text: comment.body,
          source: Source.REDDIT,
          product,
          author: comment.author.name,
          authorId: comment.author.id,
          url: `https://reddit.com${post.permalink}${comment.id}`,
          upvotes: comment.ups,
          postedAt: new Date(comment.created_utc * 1000),
        },
      });
    } catch (error) {
      console.error(`Error saving comment ${comment.id}:`, error);
    }
  }

  /**
   * Fetch all posts for both products
   */
  async fetchAllPosts(daysBack: number = 7): Promise<{ teams: number; outlook: number }> {
    console.log('🔍 Starting Reddit fetch...');
    const teams = await this.fetchTeamsSearchPosts(daysBack);
    const outlook = await this.fetchOutlookSearchPosts(daysBack);
    console.log(`✅ Reddit fetch complete: ${teams + outlook} total posts/comments`);
    return { teams, outlook };
  }
}

// Export a singleton instance
let redditService: RedditService | null = null;

export function getRedditService(): RedditService {
  if (!redditService) {
    const config: RedditConfig = {
      clientId: process.env.REDDIT_CLIENT_ID!,
      clientSecret: process.env.REDDIT_CLIENT_SECRET!,
      username: process.env.REDDIT_USERNAME!,
      password: process.env.REDDIT_PASSWORD!,
    };

    if (!config.clientId || !config.clientSecret || !config.username || !config.password) {
      throw new Error('Reddit API credentials not configured in .env file');
    }

    redditService = new RedditService(config);
  }

  return redditService;
}
