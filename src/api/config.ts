/** json-server base — see openapi.yaml servers */
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000';

export const API_IDS = {
  customerId: 'c-001',
  driverId: 'd-101',
  adminId: 'a-201',
} as const;
