import { useEffect, useState, useCallback } from 'react';
import { fetchPublicPortfolioData, getDefaultPortfolioState } from '../services/portfolioService';

export function usePortfolioData() {
  const [data, setData] = useState(() => getDefaultPortfolioState());
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    const next = await fetchPublicPortfolioData();
    setData(next);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    fetchPublicPortfolioData().then((next) => {
      if (active) {
        setData(next);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return { ...data, loading, reload };
}
