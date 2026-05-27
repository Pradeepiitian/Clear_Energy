export function formatAge(minutes: number): string {
  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60);
    return `${hours}h`;
  }
  return `${minutes}m`;
}

export function isSlaBreached(ageMinutes: number, slaMinutes: number): boolean {
  return ageMinutes > slaMinutes;
}

export function formatSlaLabel(slaMinutes: number): string {
  if (slaMinutes >= 1440) {
    const days = Math.round(slaMinutes / 1440);
    return `SLA ${days}d`;
  }
  if (slaMinutes >= 60) {
    const hours = Math.round(slaMinutes / 60);
    return `SLA ${hours}h`;
  }
  return `SLA ${slaMinutes}m`;
}

export function shortenProductName(name: string): string {
  return name?.replace(/\s*\([^)]+\)\s*$/, '')?.trim() ?? name;
}

export function formatOrderDate(placedAt: string, eta: string | null): string {
  const ref = eta ? new Date(eta) : new Date(placedAt);
  if (Number.isNaN(ref.getTime())) {
    return '';
  }

  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const isTomorrow =
    ref.getDate() === tomorrow.getDate() &&
    ref.getMonth() === tomorrow.getMonth() &&
    ref.getFullYear() === tomorrow.getFullYear();

  if (isTomorrow) {
    return 'Tomorrow';
  }

  return ref.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}
