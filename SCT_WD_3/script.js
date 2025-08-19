
const board = document.getElementById("board");
const winnerText = document.getElementById("winner");
let cells = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

function renderBoard() {
    board.innerHTML = "";
    cells.forEach((cell, index) => {
        const cellElement = document.createElement("div");
        cellElement.classList.add("cell");
        cellElement.innerText = cell;
        cellElement.addEventListener("click", () => makeMove(index));
        board.appendChild(cellElement);
    });
}

function makeMove(index) {
    if (cells[index] !== "" || !gameActive) return;
    cells[index] = currentPlayer;
    renderBoard();
    checkWinner();
    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkWinner() {
    const winningConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
            winnerText.innerText = `Player ${cells[a]} Wins!`;
            gameActive = false;
            return;
        }
    }

    if (!cells.includes("")) {
        winnerText.innerText = "It's a Draw!";
        gameActive = false;
    }
}

function resetGame() {
    cells = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    winnerText.innerText = "";
    renderBoard();
}

renderBoard();

