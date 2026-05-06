# Sorting Algorithm Visualizer

CSCI208 Algorithm Analysis and Design project, Spring 2026.

This project is a browser-based visualizer for classic sorting algorithms. The goal is to implement the algorithms manually, show how each algorithm transforms the array step by step, and compare their theoretical and empirical behavior.

## Selected Project

Project 2: Sorting Algorithm Visualizer

Planned algorithms:

- Bubble Sort
- Selection Sort
- Insertion Sort
- Merge Sort
- Quick Sort

## Deliverables

- Executable program: web visualizer that runs in the browser.
- Source code: algorithm implementations, visualizer logic, UI, tests, and benchmarks.
- Report: explanation of the work, algorithm dynamics, theoretical analysis, empirical results, screenshots, and team roles.
- Presentation: slides for project discussion and live demo.

## Repository Structure

```text
.
├── assets/                 # Screenshots, demo images, and presentation visuals
├── benchmarks/             # Empirical timing/comparison scripts and notes
├── docs/
│   ├── analysis/           # Complexity tables and algorithm notes
│   ├── presentation/       # Slide outline and final deck materials
│   └── report/             # Report outline and final report materials
├── src/
│   ├── algorithms/         # Manual sorting algorithm implementations
│   ├── data/               # Array generation helpers
│   ├── visualizer/         # Rendering and UI control logic
│   ├── main.js             # App entry point
│   └── styles.css          # App styling
├── tests/                  # Algorithm correctness tests
└── index.html              # Browser entry point
```

## How To Run

Open `index.html` in a browser, or serve the folder with a local static server:

```powershell
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

## Team Roles Draft

- Frontend and visualization: UI controls, bar rendering, animation controls.
- Algorithm implementation: sorting algorithms and step-by-step event generation.
- Testing and benchmarking: correctness tests and empirical performance comparison.
- Documentation and presentation: report, slides, screenshots, and demo script.

