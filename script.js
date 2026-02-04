/* ===== SUDOKU PUZZLE SET ===== */
const puzzles = [
  [
    [5,3,"","",7,"","","",""],
    [6,"","",1,9,5,"","",""],
    ["",9,8,"","","","",6,""],
    [8,"","","",6,"","","",3],
    [4,"","",8,"",3,"","",1],
    [7,"","","",2,"","","",6],
    ["",6,"","","","",2,8,""],
    ["","","",4,1,9,"","",5],
    ["","","","",8,"","",7,9]
  ],
  [
    ["",2,"","",9,"","","",1],
    [6,"","",2,"","","",9,""],
    ["","",8,"","","",6,"",""],
    [8,"","",7,"","",1,"",""],
    ["",9,"",5,"","",3,"",8],
    ["","",3,"","",8,"","",6],
    ["","",1,"","","",9,"",""],
    ["",8,"","","",4,"","",2],
    [7,"","","",2,"","",5,""]
  ],
  [
    ["",6,"","",1,"","",8,""],
    ["",1,"","",5,"","",4,""],
    [8,"","","","",2,"","",""],
    ["","",2,"",8,"","",1,""],
    [1,"","","","",6,"","","",7],
    ["",7,"","",3,"",9,"",""],
    ["","","",6,"","","","",4],
    ["",4,"","",7,"","",2,""],
    ["",9,"","","",1,"","",6]
  ]
];

let currentPuzzle;
let seconds = 0;
let timerInterval;

/* ===== TIMER ===== */
function startTimer() {
  clearInterval(timerInterval);
  seconds = 0;
  timerInterval = setInterval(() => {
    seconds++;
    const min = String(Math.floor(seconds / 60)).padStart(2, "0");
    const sec = String(seconds % 60).padStart(2, "0");
    document.getElementById("timer").innerText = `Time: ${min}:${sec}`;
  }, 1000);
}

/* ===== CREATE GRID ===== */
function createGrid() {
  const table = document.getElementById("sudoku");
  table.innerHTML = "";

  /* Pick random puzzle */
  currentPuzzle = JSON.parse(
    JSON.stringify(puzzles[Math.floor(Math.random() * puzzles.length)])
  );

  for (let i = 0; i < 9; i++) {
    const row = table.insertRow();

    for (let j = 0; j < 9; j++) {
      const cell = row.insertCell();

      /* Soft 3x3 shading */
      if ((Math.floor(i / 3) + Math.floor(j / 3)) % 2 === 0) {
        cell.classList.add("box");
      }

      const input = document.createElement("input");
      input.maxLength = 1;

      /* Prefilled cells */
      if (currentPuzzle[i][j] !== "") {
        input.value = currentPuzzle[i][j];
        input.disabled = true;
        input.classList.add("prefilled");
      }

      /* Events */
      input.addEventListener("input", () => validateInput(input));
      input.addEventListener("focus", () => highlight(i, j));
      input.addEventListener("blur", clearHighlight);

      cell.appendChild(input);
    }
  }
}

/* ===== INPUT VALIDATION ===== */
function validateInput(input) {
  const value = input.value;

  /* Allow only numbers 1–9 */
  if (!/^[1-9]$/.test(value)) {
    input.value = "";
    return;
  }

  input.classList.remove("invalid");
}

/* ===== HIGHLIGHT ROW & COLUMN ===== */
function highlight(row, col) {
  const table = document.getElementById("sudoku");

  for (let i = 0; i < 9; i++) {
    table.rows[row].cells[i].firstChild.classList.add("highlight");
    table.rows[i].cells[col].firstChild.classList.add("highlight");
  }
}

function clearHighlight() {
  document.querySelectorAll(".highlight")
    .forEach(cell => cell.classList.remove("highlight"));
}

/* ===== CHECK SOLUTION (FILLED CHECK) ===== */
function checkSolution() {
  const inputs = document.querySelectorAll("input");

  for (let input of inputs) {
    if (input.value === "") {
      const msg = document.getElementById("message");
      msg.innerText = "❌ Fill all cells!";
      msg.style.color = "red";
      msg.classList.remove("success");
      return;
    }
  }

  clearInterval(timerInterval);

  const msg = document.getElementById("message");
  msg.innerText = "🎉 Congratulations! You solved the Sudoku!";
  msg.style.color = "green";
  msg.classList.add("success");
}

/* ===== NEW GAME ===== */
function newGame() {
  document.getElementById("message").innerText = "";
  createGrid();
  startTimer();
}

/* ===== INITIAL LOAD ===== */
createGrid();
startTimer();
