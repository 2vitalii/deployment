// src/index.js
import { add, divide } from './utils.js';

/**
 * sumArray - sums numbers in an array
 * @param {number[]} arr
 * @returns {number}
 */
export function sumArray(arr) {
  if (!Array.isArray(arr)) throw new TypeError('arr must be an array');
  return arr.reduce((acc, el) => {
    if (typeof el !== 'number') throw new TypeError('array must contain numbers');
    return acc + el;
  }, 0);
}

export { add, divide };
