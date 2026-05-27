import mockApi from '../data/mock-api.json';
import { API_BASE_URL, API_IDS } from './config';
import type {
  ApiOrder,
  ApiPendingAction,
  ApiTripStop,
  MockApiFile,
} from '../types/api';

const bundled = mockApi as MockApiFile;

async function fetchJson<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`);
    if (!response?.ok) {
      return null;
    }
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function getOrders(
  customerId = API_IDS.customerId,
): Promise<ApiOrder[]> {
  const remote = await fetchJson<ApiOrder[]>(
    `/orders?customerId=${encodeURIComponent(customerId)}`,
  );
  if (remote) {
    return remote;
  }
  return bundled.orders?.filter((o) => o?.customerId === customerId) ?? [];
}

export async function getTrips(
  driverId = API_IDS.driverId,
): Promise<ApiTripStop[]> {
  const remote = await fetchJson<ApiTripStop[]>(
    `/trips?driverId=${encodeURIComponent(driverId)}`,
  );
  if (remote) {
    return remote;
  }
  return (
    bundled.trips
      ?.filter((t) => t?.driverId === driverId)
      ?.sort((a, b) => (a?.seq ?? 0) - (b?.seq ?? 0)) ?? []
  );
}

export async function getPendingActions(
  adminId = API_IDS.adminId,
): Promise<ApiPendingAction[]> {
  const remote = await fetchJson<ApiPendingAction[]>(
    `/pending-actions?adminId=${encodeURIComponent(adminId)}`,
  );
  if (remote) {
    return remote;
  }
  return (
    bundled['pending-actions']?.filter((a) => a?.adminId === adminId) ?? []
  );
}
