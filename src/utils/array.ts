export function unique<T>(array: T[]): T[] {
  return Array.from(new Set(array));
}

export function flatten<T>(arrays: T[][]): T[] {
  return arrays.reduce((acc, val) => acc.concat(val), []);
}