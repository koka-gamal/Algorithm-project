# Sorting Algorithm Analysis

| Algorithm | Best Time | Average Time | Worst Time | Space | Stable | In-Place |
| --- | --- | --- | --- | --- | --- | --- |
| Bubble Sort | O(n) | O(n^2) | O(n^2) | O(1) | Yes | Yes |
| Selection Sort | O(n^2) | O(n^2) | O(n^2) | O(1) | No | Yes |
| Insertion Sort | O(n) | O(n^2) | O(n^2) | O(1) | Yes | Yes |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes | No |
| Quick Sort | O(n log n) | O(n log n) | O(n^2) | O(log n) average | No | Yes |

## Notes To Expand

- Bubble Sort repeatedly compares adjacent elements and moves large values toward the end.
- Selection Sort repeatedly selects the smallest remaining value and places it in its final position.
- Insertion Sort grows a sorted prefix one item at a time.
- Merge Sort recursively divides the array and merges sorted halves.
- Quick Sort partitions the array around a pivot, then recursively sorts both sides.

