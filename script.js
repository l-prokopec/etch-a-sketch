const grid = document.getElementById("grid");
const button = document.getElementById("resetButton");

function buildGrid(countPerSide) {
  // delete old grid
  grid.innerHTML = "";

  // set cell size according to the cell count per side
  const cellSize = 640 / countPerSide;

  for (let i = 0; i < countPerSide * countPerSide; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.style.width = `${cellSize}px`;
    cell.style.height = `${cellSize}px`;
    cell.addEventListener("mouseenter", () => {
      cell.style.backgroundColor = "black";
    });
    grid.appendChild(cell);
  }
}

button.addEventListener("click", () => {
  let countPerSide = null;

  while (true) {
    const input = window.prompt("Specify grid size (1-100)");
    if (input === null) {
      // user presses cancel
      return;
    }

    countPerSide = Number(input);

    if (
      Number.isInteger(countPerSide) &&
      countPerSide >= 1 &&
      countPerSide <= 100
    ) {
      break;
    }

    window.alert("Invalid value.");
  }

  buildGrid(countPerSide);
});
