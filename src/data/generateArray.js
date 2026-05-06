export function createRandomArray(size, minimum = 8, maximum = 100) {
  return Array.from({ length: size }, () => {
    return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
  });
}

