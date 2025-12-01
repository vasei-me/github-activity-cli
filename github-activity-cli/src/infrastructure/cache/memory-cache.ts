// src/infrastructure/cache/memory-cache.ts
export interface CacheItem<T> {
  data: T;
  expiresAt: Date;
}

export class MemoryCache {
  private cache = new Map<string, CacheItem<any>>();
  private defaultTTL = 5 * 60 * 1000; // 5 دقیقه

  set<T>(key: string, data: T, ttl?: number): void {
    const expiresAt = new Date(Date.now() + (ttl || this.defaultTTL));
    this.cache.set(key, { data, expiresAt });
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);

    if (!item) return null;

    if (item.expiresAt < new Date()) {
      this.cache.delete(key);
      return null;
    }

    return item.data as T;
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  has(key: string): boolean {
    const item = this.cache.get(key);
    return !!item && item.expiresAt >= new Date();
  }
}
