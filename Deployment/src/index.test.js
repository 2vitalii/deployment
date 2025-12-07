// test/index.test.js
import { sumArray, add } from '../src/index.js';

describe('index.sumArray', () => {
  test('sums values', () => {
    expect(sumArray([1, 2, 3])).toBe(6);
  });

  test('returns 0 for empty array', () => {
    expect(sumArray([])).toBe(0);
  });

  test('throws on non-array', () => {
    expect(() => sumArray(123)).toThrow(TypeError);
  });

  test('throws if array contains non-number', () => {
    expect(() => sumArray([1, '2'])).toThrow(TypeError);
  });
});

describe('integration: exported add works', () => {
  test('add is re-exported and functional', () => {
    expect(add(4, 5)).toBe(9);
  });
});
