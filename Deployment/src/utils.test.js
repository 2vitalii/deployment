// test/utils.test.js
import { add, divide } from '../src/utils.js';

describe('utils.add', () => {
  test('adds positive numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds negative numbers', () => {
    expect(add(-1, -4)).toBe(-5);
  });

  test('throws when not numbers', () => {
    expect(() => add('2', 3)).toThrow(TypeError);
    expect(() => add(2, null)).toThrow(TypeError);
  });
});

describe('utils.divide', () => {
  test('divides correctly', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('throws on division by zero', () => {
    expect(() => divide(1, 0)).toThrow(/division by zero/);
  });

  test('throws when args not numbers', () => {
    expect(() => divide('10', 2)).toThrow(TypeError);
  });
});
