import type {
  ApiOrder,
  ApiPendingAction,
  ApiTripStop,
  PendingActionType,
} from '../types/api';
import {
  formatAge,
  formatOrderDate,
  formatSlaLabel,
  isSlaBreached,
  shortenProductName,
} from './format';

export type FilterChip = 'all' | 'active' | 'delivered' | 'returns';

export const filterChips: { key: FilterChip; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'delivered', label: 'Delivered' },
  { key: 'returns', label: 'Returns' },
];

export type OrderView = {
  id: string;
  productName: string;
  status: ApiOrder['status'];
  statusLabel: string;
  dateLabel: string;
  filter: FilterChip;
};

export type TripStopView = {
  seq: number;
  orderId: string;
  customerName: string;
  sku: string;
  address: string;
  status: ApiTripStop['status'];
};

export type PendingItemView = {
  id: string;
  summary: string;
  ageMinutes: number;
  slaMinutes: number;
  action: PendingActionType;
};

export type PendingCategoryView = {
  key: string;
  title: string;
  slaLabel: string;
  pendingLabel: string;
  items: PendingItemView[];
};

const categoryTitles: Record<string, string> = {
  cash: 'Cash',
  mi_empty: 'MI Empty',
  mi_full: 'MI Full',
  unassigned: 'Unassigned orders',
  prior_delivery: 'Prior delivery',
  kyc: 'KYC',
  verification: 'Verification',
  branch_assign: 'Branch assign',
};

function orderStatusLabel(status: ApiOrder['status']): string {
  switch (status) {
    case 'out_for_delivery':
      return 'Out for delivery';
    case 'delivered':
      return 'Delivered';
    case 'cancelled':
      return 'Cancelled · Refund processed';
    case 'returned':
      return 'Returned';
    case 'placed':
      return 'Placed';
    case 'assigned':
      return 'Assigned';
    default:
      return status;
  }
}

function orderFilter(status: ApiOrder['status']): FilterChip {
  if (status === 'out_for_delivery' || status === 'placed' || status === 'assigned') {
    return 'active';
  }
  if (status === 'delivered') {
    return 'delivered';
  }
  if (status === 'cancelled' || status === 'returned') {
    return 'returns';
  }
  return 'all';
}

function breachScore(item: ApiPendingAction): number {
  const ratio = (item?.ageMinutes ?? 0) / Math.max(item?.slaMinutes ?? 1, 1);
  const priorityWeight =
    item?.priority === 'breached'
      ? 4
      : item?.priority === 'high'
        ? 3
        : item?.priority === 'med'
          ? 2
          : 1;
  return ratio * 10 + priorityWeight;
}

export function toOrderViews(orders: ApiOrder[]): OrderView[] {
  return [...(orders ?? [])]
    .sort(
      (a, b) =>
        new Date(b?.placedAt ?? 0).getTime() - new Date(a?.placedAt ?? 0).getTime(),
    )
    .map((order) => ({
      id: order?.id ?? '',
      productName: shortenProductName(order?.sku?.name ?? ''),
      status: order?.status ?? 'placed',
      statusLabel: orderStatusLabel(order?.status ?? 'placed'),
      dateLabel: formatOrderDate(order?.placedAt ?? '', order?.eta ?? null),
      filter: orderFilter(order?.status ?? 'placed'),
    }));
}

export function toTripStopViews(trips: ApiTripStop[]): TripStopView[] {
  return [...(trips ?? [])]
    .sort((a, b) => (a?.seq ?? 0) - (b?.seq ?? 0))
    .map((stop) => ({
      seq: stop?.seq ?? 0,
      orderId: stop?.orderId ?? '',
      customerName: stop?.customerName ?? '',
      sku: stop?.sku ?? '',
      address: stop?.address ?? '',
      status: stop?.status ?? 'pending',
    }));
}

export function getTripMeta(trips: ApiTripStop[]) {
  const active = trips?.find((t) => t?.status === 'active');
  return {
    stopCount: trips?.length ?? 0,
    etaMinutes: active?.etaMin ?? 8,
  };
}

export function toPendingCategories(
  actions: ApiPendingAction[],
): PendingCategoryView[] {
  const grouped = new Map<string, ApiPendingAction[]>();

  for (const action of actions ?? []) {
    const key = action?.category ?? 'cash';
    const list = grouped.get(key) ?? [];
    list.push(action);
    grouped.set(key, list);
  }

  const categories: PendingCategoryView[] = [];

  for (const [key, items] of grouped.entries()) {
    const sortedItems = [...items].sort(
      (a, b) => breachScore(b) - breachScore(a),
    );
    const breachedCount = sortedItems.filter((i) =>
      isSlaBreached(i?.ageMinutes ?? 0, i?.slaMinutes ?? 0),
    ).length;
    const slaMinutes = sortedItems[0]?.slaMinutes ?? 60;

    let pendingLabel = `${sortedItems.length} pending`;
    if (breachedCount > 0) {
      pendingLabel += ` · ${breachedCount} breached`;
    }

    categories.push({
      key,
      title: categoryTitles[key] ?? key,
      slaLabel: formatSlaLabel(slaMinutes),
      pendingLabel,
      items: sortedItems.map((item) => ({
        id: item?.id ?? '',
        summary: item?.summary ?? '',
        ageMinutes: item?.ageMinutes ?? 0,
        slaMinutes: item?.slaMinutes ?? 0,
        action: item?.action ?? 'approve',
      })),
    });
  }

  return categories.sort((a, b) => categoryBreachScore(b) - categoryBreachScore(a));
}

function categoryBreachScore(category: PendingCategoryView): number {
  const scores = category?.items?.map((item) => {
    const ratio = (item?.ageMinutes ?? 0) / Math.max(item?.slaMinutes ?? 1, 1);
    return ratio * 10;
  });
  return Math.max(...(scores ?? [0]), 0);
}

export function getAdminMeta(actions: ApiPendingAction[]) {
  const categories = new Set(actions?.map((a) => a?.category));
  return {
    totalItems: actions?.length ?? 0,
    categoryCount: categories.size,
    hub: 'Banjara Hills',
  };
}
