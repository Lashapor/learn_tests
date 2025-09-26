import { bubbleSort, quickSort, binarySearch } from "../sorting";

describe('bubbleSort', () => {
  it('sorts an array of numbers', () => {
    expect(bubbleSort([3, 1, 4, 1, 5])).toEqual([1, 1, 3, 4, 5]);
  });

  it('handles empty array', () => {
    expect(bubbleSort([])).toEqual([]);
  });

  it('handles single element', () => {
    expect(bubbleSort([42])).toEqual([42]);
  });

  it('handles already sorted array', () => {
    expect(bubbleSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
  });

  it('handles reverse sorted array', () => {
    expect(bubbleSort([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5]);
  });
});

describe('quickSort', () => {
  it('sorts an array of numbers', () => {
    expect(quickSort([3, 1, 4, 1, 5])).toEqual([1, 1, 3, 4, 5]);
  });

  it('handles empty array', () => {
    expect(quickSort([])).toEqual([]);
  });

  it('handles single element', () => {
    expect(quickSort([42])).toEqual([42]);
  });

  it('handles array with duplicates', () => {
    expect(quickSort([3, 3, 1, 3, 2])).toEqual([1, 2, 3, 3, 3]);
  });
});

describe('binarySearch', () => {
  const sortedArray = [1, 3, 5, 7, 9, 11, 13, 15];

  it('finds element in sorted array', () => {
    expect(binarySearch(sortedArray, 7)).toBe(3);
  });

  it('returns -1 for element not in array', () => {
    expect(binarySearch(sortedArray, 4)).toBe(-1);
  });

  it('finds first element', () => {
    expect(binarySearch(sortedArray, 1)).toBe(0);
  });

  it('finds last element', () => {
    expect(binarySearch(sortedArray, 15)).toBe(7);
  });

  it('handles empty array', () => {
    expect(binarySearch([], 5)).toBe(-1);
  });
});
