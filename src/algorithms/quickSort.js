export function* quickSortSteps(input) {
  const array = [...input];
  const counters = { comparisons: 0, swaps: 0 };

  yield* quickSort(array, 0, array.length - 1, counters);
  yield { array: [...array], activeIndices: [], comparisons: counters.comparisons, swaps: counters.swaps };
}

function* quickSort(array, low, high, counters) {
  if (low >= high) return;

  const pivotIndex = yield* partition(array, low, high, counters);
  yield* quickSort(array, low, pivotIndex - 1, counters);
  yield* quickSort(array, pivotIndex + 1, high, counters);
}

function* partition(array, low, high, counters) {
  const pivot = array[high];
  let smaller = low - 1;

  for (let current = low; current < high; current += 1) {
    counters.comparisons += 1;
    yield { array: [...array], activeIndices: [current, high], comparisons: counters.comparisons, swaps: counters.swaps };

    if (array[current] <= pivot) {
      smaller += 1;
      [array[smaller], array[current]] = [array[current], array[smaller]];
      counters.swaps += 1;
      yield { array: [...array], activeIndices: [smaller, current, high], comparisons: counters.comparisons, swaps: counters.swaps };
    }
  }

  [array[smaller + 1], array[high]] = [array[high], array[smaller + 1]];
  counters.swaps += 1;
  yield { array: [...array], activeIndices: [smaller + 1, high], comparisons: counters.comparisons, swaps: counters.swaps };

  return smaller + 1;
}

