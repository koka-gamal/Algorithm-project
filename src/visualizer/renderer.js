export function renderBars(container, values, activeIndices = [], sorted = false) {
  const activeSet = new Set(activeIndices);
  const maxValue = Math.max(...values, 1);

  container.replaceChildren(
    ...values.map((value, index) => {
      const bar = document.createElement("div");
      bar.className = "bar";
      bar.style.height = `${(value / maxValue) * 100}%`;
      bar.title = String(value);

      if (sorted) bar.classList.add("is-sorted");
      if (activeSet.has(index)) bar.classList.add("is-active");

      return bar;
    }),
  );
}

