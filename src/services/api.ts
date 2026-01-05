/**
 * API client for backend communication
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1';

interface DashboardResponse {
  product: string;
  themeClusters: any[];
  recommendations: any[];
  totalFeedback: number;
  dateRange: {
    start: Date;
    end: Date;
  };
}

/**
 * Fetch dashboard data for a product
 */
export async function fetchDashboardData(
  product: string,
  dateRange: '7d' | '30d' | '90d' = '7d',
  source: string = 'all'
): Promise<DashboardResponse> {
  const productParam = product === 'Teams Search' ? 'Teams%20Search' : 'Outlook%20Search';
  const url = `${API_BASE_URL}/dashboard/${productParam}?dateRange=${dateRange}&source=${source}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch dashboard data: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Trigger Reddit data fetch
 */
export async function triggerRedditFetch(): Promise<{ success: boolean; data: any }> {
  const response = await fetch(`${API_BASE_URL}/jobs/fetch-reddit`, {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error(`Failed to trigger Reddit fetch: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Trigger sentiment analysis
 */
export async function triggerSentimentAnalysis(): Promise<{ success: boolean; postsAnalyzed: number }> {
  const response = await fetch(`${API_BASE_URL}/jobs/analyze-sentiment`, {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error(`Failed to trigger sentiment analysis: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Trigger full refresh (fetch + analyze)
 */
export async function triggerFullRefresh(): Promise<{ success: boolean; fetched: any; analyzed: number }> {
  const response = await fetch(`${API_BASE_URL}/jobs/full-refresh`, {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error(`Failed to trigger full refresh: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Check API health
 */
export async function checkHealth(): Promise<{ status: string; timestamp: string }> {
  const response = await fetch(`${API_BASE_URL}/health`);

  if (!response.ok) {
    throw new Error('API is not healthy');
  }

  return response.json();
}
