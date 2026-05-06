import assert from "node:assert/strict";
import test from "node:test";

import { bubbleSortSteps } from "../src/algorithms/bubbleSort.js";
import { insertionSortSteps } from "../src/algorithms/insertionSort.js";
import { mergeSortSteps } from "../src/algorithms/mergeSort.js";
import { quickSortSteps } from "../src/algorithms/quickSort.js";
import { selectionSortSteps } from "../src/algorithms/selectionSort.js";

const algorithms = {
  bubbleSortSteps,
  selectionSortSteps,
  insertionSortSteps,
  mergeSortSteps,
  quickSortSteps,
};

const cases = [
  [],
  [7],
  [1, 2, 3, 4, 5],
  [5, 4, 3, 2, 1],
  [4, 1, 4, 2, 8, 5, 2],
  [19, 3, 42, 7, 11, 5, 29, 13],
];

function finalArrayFromSteps(sortSteps, values) {
  let lastStep = { array: [...values] };
  for (const step of sortSteps(values)) {
    lastStep = step;
  }

  return lastStep.array;
}

for (const [name, sortSteps] of Object.entries(algorithms)) {
  test(`${name} sorts representative arrays`, () => {
    for (const values of cases) {
      const expected = [...values].sort((left, right) => left - right);
      assert.deepEqual(finalArrayFromSteps(sortSteps, values), expected);
    }
  });
}

