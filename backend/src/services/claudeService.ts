import Anthropic from '@anthropic-ai/sdk';
import { PrismaClient, Sentiment, Theme } from '@prisma/client';

const prisma = new PrismaClient();

interface AnalysisResult {
  sentiment: Sentiment;
  sentimentScore: number; // -1 to 1
  theme: Theme;
  themeConfidence: number; // 0 to 1
  keyPhrases: string[];
}

export class ClaudeService {
  private client: Anthropic;
  private model: string = 'claude-haiku-4-20250514';

  constructor(apiKey: string) {
    this.client = new Anthropic({ apiKey });
  }

  /**
   * Analyze a batch of posts for sentiment and themes
   */
  async analyzePosts(posts: Array<{ id: string; text: string }>, batchSize: number = 20): Promise<void> {
    console.log(`🤖 Analyzing ${posts.length} posts with Claude Haiku...`);

    // Process in batches
    for (let i = 0; i < posts.length; i += batchSize) {
      const batch = posts.slice(i, i + batchSize);
      await this.analyzeBatch(batch);
    }

    console.log(`✅ Analysis complete for ${posts.length} posts`);
  }

  /**
   * Analyze a single batch of posts
   */
  private async analyzeBatch(posts: Array<{ id: string; text: string }>): Promise<void> {
    const prompt = this.buildAnalysisPrompt(posts);

    try {
      const response = await this.client.messages.create({
        model: this.model,
        max_tokens: 4096,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      });

      // Parse response
      const content = response.content[0];
      if (content.type === 'text') {
        const results = this.parseAnalysisResponse(content.text, posts);

        // Save results to database
        for (const result of results) {
          await this.saveAnalysis(result.postId, result.analysis, response.usage);
        }
      }
    } catch (error) {
      console.error('Error during Claude analysis:', error);
      throw error;
    }
  }

  /**
   * Build the analysis prompt for Claude
   */
  private buildAnalysisPrompt(posts: Array<{ id: string; text: string }>): string {
    const postsJson = posts
      .map(
        (p, idx) => `{
  "index": ${idx},
  "id": "${p.id}",
  "text": ${JSON.stringify(p.text)}
}`
      )
      .join(',\n');

    return `You are analyzing social media posts about Microsoft search products (Teams Search and Outlook Search).

For each post below, analyze:
1. **Sentiment**: POSITIVE, NEGATIVE, or NEUTRAL
2. **Sentiment Score**: A number from -1 (very negative) to 1 (very positive)
3. **Theme**: One of these categories:
   - SEARCH_ACCURACY (results quality, relevance, missing results)
   - PERFORMANCE (speed, latency, indexing time)
   - UX_UI (interface, design, usability)
   - FEATURES (missing features, new capabilities)
   - INTEGRATION (with other services like SharePoint, OneDrive)
   - RELIABILITY (crashes, freezes, bugs)
   - MOBILE_EXPERIENCE (mobile-specific issues)
4. **Theme Confidence**: 0-1 (how confident you are in the theme)
5. **Key Phrases**: 3-5 important phrases from the post

Return ONLY a valid JSON array with this exact structure:
[
  {
    "index": 0,
    "sentiment": "NEGATIVE",
    "sentimentScore": -0.8,
    "theme": "PERFORMANCE",
    "themeConfidence": 0.95,
    "keyPhrases": ["painfully slow", "5+ seconds", "unacceptable"]
  }
]

Posts to analyze:
[
${postsJson}
]

Remember: Return ONLY the JSON array, no other text.`;
  }

  /**
   * Parse Claude's response into structured results
   */
  private parseAnalysisResponse(
    responseText: string,
    posts: Array<{ id: string; text: string }>
  ): Array<{ postId: string; analysis: AnalysisResult }> {
    try {
      // Extract JSON from response (sometimes Claude adds text before/after)
      const jsonMatch = responseText.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        console.error('No JSON found in response:', responseText);
        return [];
      }

      const analysisResults = JSON.parse(jsonMatch[0]);

      return analysisResults.map((result: any) => ({
        postId: posts[result.index].id,
        analysis: {
          sentiment: result.sentiment as Sentiment,
          sentimentScore: result.sentimentScore,
          theme: result.theme as Theme,
          themeConfidence: result.themeConfidence,
          keyPhrases: result.keyPhrases,
        },
      }));
    } catch (error) {
      console.error('Error parsing Claude response:', error);
      console.error('Response was:', responseText);
      return [];
    }
  }

  /**
   * Save analysis results to database
   */
  private async saveAnalysis(
    postId: string,
    analysis: AnalysisResult,
    usage: { input_tokens: number; output_tokens: number }
  ): Promise<void> {
    try {
      // Update the post with sentiment and theme
      await prisma.socialPost.update({
        where: { id: postId },
        data: {
          sentiment: analysis.sentiment,
          sentimentScore: analysis.sentimentScore,
          theme: analysis.theme,
        },
      });

      // Create detailed AI analysis record
      await prisma.aIAnalysis.create({
        data: {
          postId,
          sentiment: analysis.sentiment,
          sentimentScore: analysis.sentimentScore,
          theme: analysis.theme,
          themeConfidence: analysis.themeConfidence,
          keyPhrases: JSON.stringify(analysis.keyPhrases),
          rawResponse: JSON.stringify(analysis),
          model: this.model,
          tokensUsed: usage.input_tokens + usage.output_tokens,
        },
      });
    } catch (error) {
      console.error(`Error saving analysis for post ${postId}:`, error);
    }
  }

  /**
   * Analyze all unanalyzed posts
   */
  async analyzeUnanalyzedPosts(): Promise<number> {
    // Get posts that don't have analysis yet
    const unanalyzedPosts = await prisma.socialPost.findMany({
      where: {
        sentiment: null,
      },
      select: {
        id: true,
        text: true,
      },
    });

    if (unanalyzedPosts.length === 0) {
      console.log('✅ No posts need analysis');
      return 0;
    }

    console.log(`📊 Found ${unanalyzedPosts.length} posts to analyze`);
    await this.analyzePosts(unanalyzedPosts);

    return unanalyzedPosts.length;
  }
}

// Export singleton instance
let claudeService: ClaudeService | null = null;

export function getClaudeService(): ClaudeService {
  if (!claudeService) {
    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      throw new Error('ANTHROPIC_API_KEY not configured in .env file');
    }

    claudeService = new ClaudeService(apiKey);
  }

  return claudeService;
}
