function trapRainWater(arr) {
  let n = arr.length;
  let water = 0;

  let leftMax = new Array(n);
  let rightMax = new Array(n);

  leftMax[0] = arr[0];
  for (let i = 1; i < n; i++) {
    leftMax[i] = Math.max(leftMax[i - 1], arr[i]);
  }

  rightMax[n - 1] = arr[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    rightMax[i] = Math.max(rightMax[i + 1], arr[i]);
  }

  let waterLevels = [];

  for (let i = 0; i < n; i++) {
    let w = Math.min(leftMax[i], rightMax[i]) - arr[i];
    if (w < 0) w = 0;
    waterLevels.push(w);
    water += w;
  }

  return { water, waterLevels };
}

function draw(arr, waterLevels) {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  const maxHeight = Math.max(...arr);

  grid.style.gridTemplateColumns = `repeat(${arr.length}, 30px)`;
  grid.style.gridTemplateRows = `repeat(${maxHeight}, 30px)`;

  for (let r = maxHeight; r > 0; r--) {
    for (let c = 0; c < arr.length; c++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");

      if (arr[c] >= r) {
        cell.classList.add("block");
      } else if (arr[c] + waterLevels[c] >= r) {
        cell.classList.add("water");
      } else {
        cell.classList.add("empty");
      }

      grid.appendChild(cell);
    }
  }
}
function run() {
  const input = document.getElementById("input").value;

  const arr = input.split(",").map(Number);

  const result = trapRainWater(arr);

  document.getElementById("result").innerText =
    "Water Stored: " + result.water + " units";

  draw(arr, result.waterLevels);
}
