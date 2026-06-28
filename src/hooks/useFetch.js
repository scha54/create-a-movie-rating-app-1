import { useState, useEffect } from "react";

/**
 * Reusable hook to handle asynchronous data fetching.
 * @param {Function} fetchFn - Async function returning a promise.
 * @returns {Object} { data, loading, setData }
 */
export function useFetch(fetchFn) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchFn().then((result) => {
      if (active) {
        setData(result);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [fetchFn]);

  return { data, loading, setData };
}
