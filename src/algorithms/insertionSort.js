export function* insertionSortSteps(input) {
  const array = [...input];
  let comparisons = 0;
  let swaps = 0;

  for (let index = 1; index < array.length; index += 1) {
    const current = array[index];
    let position = index - 1;

    while (position >= 0) {
      comparisons += 1;
      yield { array: [...array], activeIndices: [position, position + 1], comparisons, swaps };

      if (array[position] <= current) break;
      array[position + 1] = array[position];
      swaps += 1;
      position -= 1;
      yield { array: [...array], activeIndices: [position + 1], comparisons, swaps };
    }

    array[position + 1] = current;
    swaps += 1;
    yield { array: [...array], activeIndices: [position + 1], comparisons, swaps };
  }

  yield { array: [...array], activeIndices: [], comparisons, swaps };
}

