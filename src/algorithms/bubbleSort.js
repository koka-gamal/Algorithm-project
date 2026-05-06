export function* bubbleSortSteps(input) {
  const array = [...input];
  let comparisons = 0;
  let swaps = 0;

  for (let end = array.length - 1; end > 0; end -= 1) {
    let swapped = false;

    for (let index = 0; index < end; index += 1) {
      comparisons += 1;
      yield { array: [...array], activeIndices: [index, index + 1], comparisons, swaps };

      if (array[index] > array[index + 1]) {
        [array[index], array[index + 1]] = [array[index + 1], array[index]];
        swaps += 1;
        swapped = true;
        yield { array: [...array], activeIndices: [index, index + 1], comparisons, swaps };
      }
    }

    if (!swapped) break;
  }

  yield { array: [...array], activeIndices: [], comparisons, swaps };
}

