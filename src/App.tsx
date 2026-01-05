import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { useDashboardData } from './hooks/useDashboardData';
import { teamsDashboardData, outlookDashboardData } from './data/mockData';
import type { Product } from './types';

function App() {
  const [useRealData] = useState(true); // Set to false to use mock data
  const [selectedProduct] = useState<Product>('Teams Search');

  // Fetch real data from API (only if useRealData is true)
  const { data, loading, error } = useDashboardData({
    product: selectedProduct,
    dateRange: '7d',
    source: 'all',
  });

  // Use mock data if not using real data or if loading/error
  const displayData = useRealData && data && !error ? data : teamsDashboardData;
  const allData = useRealData && data && !error ? [data] : [teamsDashboardData, outlookDashboardData];

  if (loading && useRealData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (error && useRealData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="text-red-600 text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Unable to Load Dashboard</h2>
          <p className="text-gray-600 mb-4">
            {error.message || 'Failed to connect to the API'}
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Make sure the backend server is running at http://localhost:3000
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <Dashboard
      data={displayData}
      allData={allData}
    />
  );
}

export default App;
