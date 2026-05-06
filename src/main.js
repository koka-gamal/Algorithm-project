import { bubbleSortSteps } from "./algorithms/bubbleSort.js";
import { insertionSortSteps } from "./algorithms/insertionSort.js";
import { mergeSortSteps } from "./algorithms/mergeSort.js";
import { quickSortSteps } from "./algorithms/quickSort.js";
import { selectionSortSteps } from "./algorithms/selectionSort.js";
import { createRandomArray } from "./data/generateArray.js";
import { renderBars } from "./visualizer/renderer.js";

const algorithms = {
  bubble: bubbleSortSteps,
  selection: selectionSortSteps,
  insertion: insertionSortSteps,
  merge: mergeSortSteps,
  quick: quickSortSteps,
};

const elements = {
  algorithm: document.querySelector("#algorithm-select"),
  size: document.querySelector("#size-input"),
  speed: document.querySelector("#speed-input"),
  generate: document.querySelector("#generate-button"),
  sort: document.querySelector("#sort-button"),
  bars: document.querySelector("#bars"),
  comparisons: document.querySelector("#comparison-count"),
  swaps: document.querySelector("#swap-count"),
  status: document.querySelector("#status-text"),
};

let values = createRandomArray(Number(elements.size.value));
let isSorting = false;

function updateStats(step = {}) {
  elements.comparisons.textContent = String(step.comparisons ?? 0);
  elements.swaps.textContent = String(step.swaps ?? 0);
}

function delayFromSpeed() {
  return 220 - Number(elements.speed.value) * 2;
}

function generateArray() {
  if (isSorting) return;
  values = createRandomArray(Number(elements.size.value));
  updateStats();
  elements.status.textContent = "Ready";
  renderBars(elements.bars, values);
}

async function runSort() {
  if (isSorting) return;

  isSorting = true;
  elements.sort.disabled = true;
  elements.generate.disabled = true;
  elements.status.textContent = "Sorting";

  const sortSteps = algorithms[elements.algorithm.value];
  for (const step of sortSteps(values)) {
    values = step.array;
    updateStats(step);
    renderBars(elements.bars, values, step.activeIndices);
    await new Promise((resolve) => setTimeout(resolve, delayFromSpeed()));
  }

  renderBars(elements.bars, values, values.map((_, index) => index), true);
  elements.status.textContent = "Sorted";
  elements.sort.disabled = false;
  elements.generate.disabled = false;
  isSorting = false;
}

elements.generate.addEventListener("click", generateArray);
elements.sort.addEventListener("click", runSort);
elements.size.addEventListener("input", generateArray);

generateArray();

