import { useEffect, useRef } from 'react';

export const useInitialFetch = (fetchFunction) => {
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      fetchFunction();
    }
  }, [fetchFunction]);
};