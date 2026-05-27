import { useMemo } from 'react';
import { getTrips } from '../api/client';
import { getTripMeta, toTripStopViews } from '../data/transforms';
import { useApiData } from './useApiData';

export function useTrips() {
  const { data, loading, error, reload } = useApiData(getTrips, []);

  const stops = useMemo(() => toTripStopViews(data ?? []), [data]);
  const meta = useMemo(() => getTripMeta(data ?? []), [data]);

  return { stops, meta, loading, error, reload };
}
