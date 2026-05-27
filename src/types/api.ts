/** Types aligned with openapi.yaml */

export type OrderStatus =
  | 'placed'
  | 'assigned'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'returned';

export type ApiOrder = {
  id: string;
  customerId: string;
  customerName: string;
  address: string;
  amountPaise: number;
  sku: { code: string; name: string; qty: number };
  status: OrderStatus;
  placedAt: string;
  eta: string | null;
};

export type TripStopStatus = 'pending' | 'active' | 'done' | 'skipped';

export type ApiTripStop = {
  seq: number;
  orderId: string;
  driverId: string;
  customerName: string;
  sku: string;
  address: string;
  distanceKm: number;
  status: TripStopStatus;
  etaMin: number | null;
};

export type PendingCategory =
  | 'mi_empty'
  | 'mi_full'
  | 'cash'
  | 'prior_delivery'
  | 'unassigned'
  | 'verification'
  | 'branch_assign'
  | 'kyc';

export type PendingActionType =
  | 'approve'
  | 'route'
  | 'decide'
  | 'assign'
  | 'remind'
  | 'review';

export type ApiPendingAction = {
  id: string;
  adminId: string;
  category: PendingCategory;
  summary: string;
  priority: 'low' | 'med' | 'high' | 'breached';
  ageMinutes: number;
  slaMinutes: number;
  action: PendingActionType;
};

export type MockApiFile = {
  orders: ApiOrder[];
  trips: ApiTripStop[];
  'pending-actions': ApiPendingAction[];
};
