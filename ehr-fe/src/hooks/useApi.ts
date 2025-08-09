import { useState, useEffect, useCallback } from 'react';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface fetchProps {
  fetchBody?: Record<string, unknown>;
  onSuccess?: (data: unknown) => void;
  onError?: (error: unknown) => void;
}
export interface UseApiReturn<T> {
  isLoading: boolean;
  hasErrors: boolean;
  hasFetched: boolean;
  data: T | null;
  errors: unknown;
  fetchData: (fetchProps?: fetchProps) => Promise<void>;
}

interface UseApiParams<B> {
  endpointPath: string;
  method: HttpMethod;
  body?: B;
  fetchOnLoad?: boolean;
}

export function useApi<T = unknown, B = unknown>({
  endpointPath,
  method,
  body,
  fetchOnLoad = true,
}: UseApiParams<B>): UseApiReturn<T> {
  const [isLoading, setIsLoading] = useState(false);
  const [hasErrors, setHasErrors] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);
  const [data, setData] = useState<T | null>(null);
  const [errors, setErrors] = useState<unknown>(null);

  const fetchData = useCallback(
    async (fetchProps?: fetchProps) => {
      const { fetchBody, onSuccess, onError } = fetchProps || {};
      
      setIsLoading(true);
      setHasErrors(false);
      setErrors(null);
      setHasFetched(false);

      const requestBody = fetchBody || body;

      try {
        const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
        if (!apiBaseUrl) {
          throw new Error('API base URL is not defined');
        }

        const baseUrl = apiBaseUrl || ''; // or import.meta.env for Vite
        const url = `${baseUrl}${endpointPath}`;
        const headers: HeadersInit = {
          'Content-Type': 'application/json',
        };

        const options: RequestInit = {
          method,
          headers,
        };

        if (requestBody && method !== 'GET') {
          options.body = JSON.stringify(requestBody);
        }

        const response = await fetch(url, options);

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);
          const errors = errorData || response.statusText;

          setHasErrors(true);
          setErrors(errors);
          setData(null);

          onError?.(errors);
        } else {
          const responseData = await response.json();
          setData(responseData);
          onSuccess?.(responseData);
        }
      } catch (error) {
        setHasErrors(true);
        setErrors(error);
        setData(null);

        onError?.(error);
      } finally {
        setIsLoading(false);
        setHasFetched(true);
      }
    },
    [endpointPath, method, body]
  );

  useEffect(() => {
    if (!endpointPath || !method || !fetchOnLoad) return;

    fetchData();
  }, [endpointPath, method, body, fetchOnLoad, fetchData]);

  return { isLoading, hasErrors, hasFetched, data, errors, fetchData };
}
