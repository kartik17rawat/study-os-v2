export function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  const value = localStorage.getItem(key);

  if (!value) return fallback;

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function save<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(key, JSON.stringify(value));
}

export function remove(key: string): void {
  if (typeof window === "undefined") return;

  localStorage.removeItem(key);
}

export function clearStorage(): void {
  if (typeof window === "undefined") return;

  localStorage.clear();
}
