const cache = new Map();

export function getCachedUser(id) {
  return cache.get(id) ?? null;
}

export function cacheUser(id, data) {
  cache.set(id, data);
}
