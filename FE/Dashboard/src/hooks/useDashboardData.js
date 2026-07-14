import { useState, useEffect } from 'react';
import { getDashboardSummary, getDashboardChart } from '../services/dashboardService';

export const useDashboardData = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    setLoading(true);
    setApiError(null);
    getDashboardSummary()
      .then((data) => { setStats(data); setLoading(false); })
      .catch((err) => { setApiError(err.message); setLoading(false); });
  }, []);

  useEffect(() => {
    getDashboardChart()
      .then((data) => setChartData(data))
      .catch(() => setChartData(null));
  }, []);

  return { stats, loading, apiError, chartData };
};
