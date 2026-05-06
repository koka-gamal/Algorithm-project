export function* selectionSortSteps(input) {
  const array = [...input];
  let comparisons = 0;
  let swaps = 0;

  for (let start = 0; start < array.length - 1; start += 1) {
    let minimum = start;

    for (let index = start + 1; index < array.length; index += 1) {
      comparisons += 1;
      yield { array: [...array], activeIndices: [minimum, index], comparisons, swaps };

      if (array[index] < array[minimum]) {
        minimum = index;
        yield { array: [...array], activeIndices: [start, minimum], comparisons, swaps };
      }
    }

    if (minimum !== start) {
      [array[start], array[minimum]] = [array[minimum], array[start]];
      swaps += 1;
      yield { array: [...array], activeIndices: [start, minimum], comparisons, swaps };
    }
  }

  yield { array: [...array], activeIndices: [], comparisons, swaps };
}

