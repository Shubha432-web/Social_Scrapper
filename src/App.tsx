import { Dashboard } from './components/Dashboard';
import { teamsDashboardData, outlookDashboardData } from './data/mockData';

function App() {
  return (
    <Dashboard
      data={teamsDashboardData}
      allData={[teamsDashboardData, outlookDashboardData]}
    />
  );
}

export default App;
