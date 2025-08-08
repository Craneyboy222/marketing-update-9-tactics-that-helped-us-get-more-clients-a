import { useEffect, useState } from 'react';
import axios from 'axios';
import { AnalyticsDashboard } from '../../components/AnalyticsDashboard';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorComponent } from '../../components/ErrorComponent';

const AdminAnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/admin/analytics')
      .then(response => {
        setAnalyticsData(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message="Failed to load analytics data." />;

  return (
    <div className="p-4">
      <AnalyticsDashboard data={analyticsData} />
    </div>
  );
};

export default AdminAnalyticsPage;