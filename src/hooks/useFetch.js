import { useCallback, useEffect, useRef, useState } from "react";

export function useFetch(requestFn, options = {}) {
  const {
    immediate = true,
    dependencies = [],
    fallbackData = null
  } = options;

  const requestRef = useRef(requestFn);
  const fallbackRef = useRef(fallbackData);
  const [data, setData] = useState(fallbackData);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(immediate);

  useEffect(() => {
    requestRef.current = requestFn;
  }, [requestFn]);

  useEffect(() => {
    fallbackRef.current = fallbackData;
  }, [fallbackData]);

  const execute = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await requestRef.current();
      setData(result);
      return result;
    } catch (requestError) {
      setError(requestError.message || "Something went wrong while fetching.");
      setData(fallbackRef.current);
      return fallbackRef.current;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!immediate) {
      setLoading(false);
      return undefined;
    }

    execute();
    return undefined;
  }, [execute, immediate, ...dependencies]);

  return {
    data,
    error,
    loading,
    refetch: execute
  };
}
