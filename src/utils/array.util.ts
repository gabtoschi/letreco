export function completeArray<T>(
  array: T[], newSize: number, elementToComplete: T
): T[] {
  return [
    ...array,
    ...Array(newSize - array.length).fill(undefined).map(() => (Object.assign({}, elementToComplete)))
  ];
}

export function getLast<T>(array: T[]) {
  return array[array.length - 1];
}

export function cloneArray<T>(array: Array<T>): Array<T> {
  return JSON.parse(JSON.stringify(array));
}