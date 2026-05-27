import { useMemo } from 'react';
import { getOrders } from '../api/client';
import { toOrderViews } from '../data/transforms';
import { useApiData } from './useApiData';

export function useOrders() {
  const { data, loading, error, reload } = useApiData(getOrders, []);

  const orders = useMemo(() => toOrderViews(data ?? []), [data]);

  return { orders, loading, error, reload };
}
