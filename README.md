# Social Sentiment Dashboard for Microsoft Search Products

A comprehensive dashboard for monitoring user sentiment across social networks (Reddit and X) for Microsoft Teams Search and Outlook Search products.

## Features

### 1. **Net Promoter Score (NPS) Tracking**
- Visual NPS score display with trend indicators
- Breakdown of promoters, passives, and detractors
- Period-over-period comparison
- Classification: Excellent (50+), Great (30-49), Good (0-29), Needs Improvement (-1 to -20), Critical (<-20)

### 2. **Feedback Theme Clustering**
- Automatic categorization of feedback into themes:
  - Search Accuracy
  - Performance
  - UX/UI
  - Features
  - Integration
  - Reliability
  - Mobile Experience
- Sentiment scoring for each theme (-100 to +100)
- Trend analysis (up/down/stable)
- Interactive stacked bar chart visualization
- Click-to-expand for detailed sentiment breakdown

### 3. **Sentiment Analysis**
- Positive, negative, and neutral sentiment classification
- Verbatim-level sentiment tracking
- Theme-level sentiment aggregation
- Visual sentiment distribution

### 4. **User Verbatims Display**
- Complete user feedback with source links
- Advanced filtering:
  - By sentiment (positive/negative/neutral)
  - By source (Reddit/X)
  - By theme
  - By date
- Sort by recency or upvotes
- Direct links to original posts

### 5. **Feature Recommendations with Stack Ranking**
- Automatically prioritized feature backlog
- Priority ranking based on:
  - Feedback volume/density
  - Severity of user pain
  - Impact score (0-100)
  - Related themes
- Severity classification: Critical, High, Medium, Low
- Effort estimation: Small (1-2 weeks), Medium (2-4 weeks), Large (1-2 months)
- Supporting verbatims for each recommendation
- Clear feature descriptions and rationale

### 6. **Filtering & Navigation**
- Multi-level filtering:
  - Product selector (Teams Search / Outlook Search)
  - Date range selector (7d / 30d / 90d)
  - Source filter (All / Reddit / X)
  - Theme filter
- Tab-based navigation:
  - Overview (NPS + Theme Clusters + Top Recommendations)
  - Verbatims (Detailed feedback view)
  - Feature Recommendations (Complete backlog)
- Responsive design for desktop and mobile

## Technology Stack

- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Project Structure

```
src/
├── components/
│   ├── Badge.tsx                    # Reusable badge component
│   ├── Card.tsx                     # Reusable card container
│   ├── Dashboard.tsx                # Main dashboard layout & filters
│   ├── NPSCard.tsx                  # NPS score visualization
│   ├── ThemeClusters.tsx            # Theme clustering with charts
│   ├── Verbatims.tsx                # User feedback verbatims display
│   └── FeatureRecommendations.tsx   # Stack-ranked feature backlog
├── data/
│   └── mockData.ts                  # Mock data for demonstration
├── types/
│   └── index.ts                     # TypeScript type definitions
├── App.tsx                          # Root application component
├── index.css                        # Global styles
└── main.tsx                         # Application entry point
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Social_Scrapper
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## Usage Guide

### Switching Between Products
Use the **Product** dropdown in the header to switch between Teams Search and Outlook Search views.

### Adjusting Time Range
Select from 7 days, 30 days, or 90 days using the **Date Range** dropdown.

### Filtering Feedback
1. Use the **Source** filter to view feedback from specific platforms
2. Use the **Theme Filter** to focus on specific categories
3. Filters apply across all views and update counts dynamically

### Exploring Themes
1. Click on any theme in the Theme Clusters section to expand details
2. View sentiment breakdown (positive/negative/neutral)
3. Click again to view filtered verbatims for that theme

### Reviewing Verbatims
1. Navigate to the **Verbatims** tab
2. Use the filter panel to narrow down feedback
3. Sort by recency or popularity (upvotes)
4. Click "View Source" to see the original post

### Prioritizing Features
1. Navigate to the **Feature Recommendations** tab
2. Features are stack-ranked by priority (1 = highest)
3. Click on any recommendation to view supporting verbatims
4. Review impact scores, severity, and effort estimates

## Data Model

### Current Implementation
The dashboard currently uses **mock data** (`src/data/mockData.ts`) for demonstration purposes.

### Next Steps: API Integration

To connect to real social media APIs, you'll need to:

#### 1. Reddit API Integration
```typescript
// Install Reddit API client
npm install snoowrap

// Example implementation
import Snoowrap from 'snoowrap';

const reddit = new Snoowrap({
  userAgent: 'your-app-name',
  clientId: process.env.REDDIT_CLIENT_ID,
  clientSecret: process.env.REDDIT_CLIENT_SECRET,
  refreshToken: process.env.REDDIT_REFRESH_TOKEN
});

async function fetchRedditFeedback(searchTerm: string, limit: number = 100) {
  const results = await reddit.search({
    query: searchTerm,
    time: 'week',
    limit: limit
  });

  return results.map(post => ({
    text: post.title + ' ' + post.selftext,
    author: post.author.name,
    url: post.url,
    upvotes: post.ups,
    date: new Date(post.created_utc * 1000),
    source: 'Reddit' as const
  }));
}
```

#### 2. X (Twitter) API Integration
```typescript
// Install Twitter API client
npm install twitter-api-v2

// Example implementation
import { TwitterApi } from 'twitter-api-v2';

const twitterClient = new TwitterApi({
  appKey: process.env.TWITTER_API_KEY,
  appSecret: process.env.TWITTER_API_SECRET,
  accessToken: process.env.TWITTER_ACCESS_TOKEN,
  accessSecret: process.env.TWITTER_ACCESS_SECRET,
});

async function fetchTwitterFeedback(searchTerm: string) {
  const tweets = await twitterClient.v2.search(searchTerm, {
    max_results: 100,
    'tweet.fields': ['created_at', 'public_metrics', 'author_id']
  });

  return tweets.data.map(tweet => ({
    text: tweet.text,
    author: tweet.author_id,
    url: `https://twitter.com/i/web/status/${tweet.id}`,
    upvotes: tweet.public_metrics?.like_count || 0,
    date: new Date(tweet.created_at),
    source: 'X' as const
  }));
}
```

#### 3. Sentiment Analysis Integration
For sentiment analysis, integrate with services like:

- **Azure Cognitive Services** (Text Analytics)
- **Google Cloud Natural Language API**
- **AWS Comprehend**
- **Open-source models** (VADER, TextBlob, or transformer models)

Example with Azure:
```typescript
import { TextAnalyticsClient, AzureKeyCredential } from "@azure/ai-text-analytics";

const client = new TextAnalyticsClient(
  process.env.AZURE_ENDPOINT,
  new AzureKeyCredential(process.env.AZURE_KEY)
);

async function analyzeSentiment(texts: string[]) {
  const results = await client.analyzeSentiment(texts);
  return results.map(result => ({
    sentiment: result.sentiment, // positive, negative, neutral
    scores: result.confidenceScores
  }));
}
```

#### 4. Theme Classification
Implement ML-based theme classification or keyword matching:

```typescript
// Simple keyword-based classification
function classifyTheme(text: string): ThemeCategory {
  const keywords = {
    'Search Accuracy': ['can\'t find', 'wrong results', 'accuracy', 'relevant', 'indexing'],
    'Performance': ['slow', 'fast', 'speed', 'lag', 'performance', 'freezes'],
    'UX/UI': ['interface', 'design', 'confusing', 'easy to use', 'ui', 'ux'],
    'Features': ['feature', 'functionality', 'capability', 'missing'],
    'Integration': ['integration', 'sharepoint', 'onedrive', 'sync'],
    'Reliability': ['crash', 'bug', 'error', 'broken', 'fails'],
    'Mobile Experience': ['mobile', 'app', 'ios', 'android', 'phone']
  };

  // Score each theme and return highest
  const scores = Object.entries(keywords).map(([theme, words]) => ({
    theme: theme as ThemeCategory,
    score: words.filter(word => text.toLowerCase().includes(word)).length
  }));

  return scores.sort((a, b) => b.score - a.score)[0].theme;
}
```

### Database Schema Recommendation

For production use, consider this schema:

```sql
-- Verbatims table
CREATE TABLE verbatims (
  id VARCHAR(255) PRIMARY KEY,
  text TEXT NOT NULL,
  source VARCHAR(50) NOT NULL,
  product VARCHAR(100) NOT NULL,
  theme VARCHAR(100) NOT NULL,
  sentiment VARCHAR(50) NOT NULL,
  date TIMESTAMP NOT NULL,
  author VARCHAR(255),
  url TEXT,
  upvotes INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Theme aggregations (materialized view or scheduled job)
CREATE TABLE theme_aggregations (
  id SERIAL PRIMARY KEY,
  product VARCHAR(100) NOT NULL,
  theme VARCHAR(100) NOT NULL,
  date_range_start TIMESTAMP NOT NULL,
  date_range_end TIMESTAMP NOT NULL,
  total_count INT,
  positive_count INT,
  negative_count INT,
  neutral_count INT,
  sentiment_score FLOAT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- NPS scores (calculated periodically)
CREATE TABLE nps_scores (
  id SERIAL PRIMARY KEY,
  product VARCHAR(100) NOT NULL,
  score FLOAT NOT NULL,
  promoters INT,
  passives INT,
  detractors INT,
  total_responses INT,
  period_start TIMESTAMP NOT NULL,
  period_end TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Customization

### Adding New Themes
Edit `src/types/index.ts`:
```typescript
export type ThemeCategory =
  'Search Accuracy' |
  'Performance' |
  'YourNewTheme';
```

### Modifying NPS Calculation
Edit `src/components/NPSCard.tsx` to adjust NPS score ranges and labels.

### Changing Color Schemes
Edit `tailwind.config.js` to customize the color palette.

## Future Enhancements

- [ ] Real-time data fetching from Reddit and X APIs
- [ ] Automated sentiment analysis pipeline
- [ ] Weekly email reports
- [ ] Export functionality (CSV, PDF)
- [ ] Historical trend analysis
- [ ] Competitive benchmarking
- [ ] AI-powered insight generation
- [ ] Custom alert thresholds
- [ ] Multi-language support
- [ ] Advanced analytics (cohort analysis, churn prediction)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Contact

For questions or feedback, please open an issue in the repository.
