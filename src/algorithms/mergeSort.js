export function* mergeSortSteps(input) {
  const array = [...input];
  const auxiliary = [...input];
  const counters = { comparisons: 0, swaps: 0 };

  yield* splitAndMerge(array, auxiliary, 0, array.length - 1, counters);
  yield { array: [...array], activeIndices: [], comparisons: counters.comparisons, swaps: counters.swaps };
}

function* splitAndMerge(array, auxiliary, left, right, counters) {
  if (left >= right) return;

  const middle = Math.floor((left + right) / 2);
  yield* splitAndMerge(auxiliary, array, left, middle, counters);
  yield* splitAndMerge(auxiliary, array, middle + 1, right, counters);
  yield* merge(array, auxiliary, left, middle, right, counters);
}

function* merge(array, auxiliary, left, middle, right, counters) {
  let leftIndex = left;
  let rightIndex = middle + 1;

  for (let target = left; target <= right; target += 1) {
    if (leftIndex > middle) {
      array[target] = auxiliary[rightIndex];
      rightIndex += 1;
    } else if (rightIndex > right) {
      array[target] = auxiliary[leftIndex];
      leftIndex += 1;
    } else {
      counters.comparisons += 1;
      if (auxiliary[leftIndex] <= auxiliary[rightIndex]) {
        array[target] = auxiliary[leftIndex];
        leftIndex += 1;
      } else {
        array[target] = auxiliary[rightIndex];
        rightIndex += 1;
      }
    }

    counters.swaps += 1;
    yield {
      array: [...array],
      activeIndices: [target, leftIndex, rightIndex].filter((index) => index <= right),
      comparisons: counters.comparisons,
      swaps: counters.swaps,
    };
  }
}

