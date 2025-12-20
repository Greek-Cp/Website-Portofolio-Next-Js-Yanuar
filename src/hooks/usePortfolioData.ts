import { useState, useEffect } from 'react';
import { PortfolioData } from '../types/portfolio';

export const usePortfolioData = () => {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/portfolio');
        
        if (!response.ok) {
          // Fallback to static file
          const fallbackResponse = await fetch('/data/portfolio.json');
          if (!fallbackResponse.ok) {
            throw new Error('Failed to fetch portfolio data');
          }
          const fallbackData = await fallbackResponse.json();
          setData(fallbackData);
        } else {
          const data = await response.json();
          setData(data);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error, refetch: () => window.location.reload() };
};

export default usePortfolioData; 