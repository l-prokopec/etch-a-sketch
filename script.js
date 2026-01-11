const grid = document.getElementById("grid");

for(let i = 0; i < 1600; i++) {
    const gridItem = document.createElement("div");
    gridItem.classList.add("gridItem");
    gridItem.addEventListener("mouseenter", () => {
        gridItem.style.backgroundColor = "black";
    });
    grid.appendChild(gridItem);
}
