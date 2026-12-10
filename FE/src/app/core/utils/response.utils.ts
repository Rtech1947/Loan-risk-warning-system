export function unwrap<T>(response: unknown, fallback: T): T {
  if (response === null || response === undefined) return fallback;
  if (typeof response === 'object' && 'data' in (response as object)) {
    const data = (response as { data: unknown }).data;
    return (data ?? fallback) as T;
  }
  return response as T;
}

export function arrayFrom(response: unknown): unknown[] {
  const value = unwrap<unknown>(response, []);
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object') {
    for (const key of ['borrowers', 'alerts', 'items', 'rows', 'payments', 'transactions', 'history']) {
      const candidate = (value as Record<string, unknown[]>)[key];
      if (Array.isArray(candidate)) return candidate;
    }
  }
  return [];
}
