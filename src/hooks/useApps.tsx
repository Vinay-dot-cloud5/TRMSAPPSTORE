import { useState, useEffect } from 'react';
import { getApps, getAppsByCategory } from '../firebase/firestore';
import type { App } from '../types';

export const useApps = (category?: string) => {
  const [apps, setApps] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchApps = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const appsData = category && category !== 'all' 
        ? await getAppsByCategory(category)
        : await getApps();
      
      setApps(appsData);
    } catch (err) {
      setError('Failed to fetch apps');
      console.error('Error fetching apps:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApps();
  }, [category]);

  return { apps, loading, error, refetch: fetchApps };
};