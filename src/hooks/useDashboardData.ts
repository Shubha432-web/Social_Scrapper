import { useState, useEffect } from 'react';
import { fetchDashboardData } from '../services/api';
import type { ProductDashboardData, Product } from '../types';

interface UseDashboardDataOptions {
  product: Product;
  dateRange: '7d' | '30d' | '90d';
  source: string;
}

export function useDashboardData({ product, dateRange, source }: UseDashboardDataOptions) {
  const [data, setData] = useState<ProductDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchDashboardData(product, dateRange, source);

        if (!cancelled) {
          setData({
            product: result.product as Product,
            themeClusters: result.themeClusters,
            recommendations: result.recommendations,
            totalFeedback: result.totalFeedback,
            dateRange: {
              start: new Date(result.dateRange.start),
              end: new Date(result.dateRange.end),
            },
          });
        }
      } catch (err) {
        if (!cancelled) {
          setError(err as Error);
          console.error('Error loading dashboard data:', err);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [product, dateRange, source]);

  return { data, loading, error };
}
