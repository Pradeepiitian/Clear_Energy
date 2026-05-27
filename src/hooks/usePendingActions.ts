import { useMemo } from 'react';
import { getPendingActions } from '../api/client';
import { getAdminMeta, toPendingCategories } from '../data/transforms';
import { useApiData } from './useApiData';

export function usePendingActions() {
  const { data, loading, error, reload } = useApiData(getPendingActions, []);

  const categories = useMemo(
    () => toPendingCategories(data ?? []),
    [data],
  );
  const meta = useMemo(() => getAdminMeta(data ?? []), [data]);

  return { categories, meta, loading, error, reload };
}
