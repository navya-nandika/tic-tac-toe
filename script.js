let cells=document.querySelectorAll(".cell");
let statusText=document.getElementById("status");
let restartBtn=document.getElementById("restart");

let currentplayer="X";
let board=["","","","","","","","",""];
let gameActive=true;

const winconditions=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function handleCellClick() {
    const index = this.dataset.index;
    if (board[index] !== "" || !gameActive) return;

    board[index] = currentplayer;
    this.textContent = currentplayer; // Show X or O in the cell
    this.classList.add("pop");
    setTimeout(() => this.classList.remove("pop"), 300);

    if (checkWin()) {
        statusText.textContent = `🥀 Goated ${currentplayer} wins!🥀`;
        gameActive = false;
        // Optional: Add win animation class to winning cells here
    } else if (board.every(cell => cell !== "")) {
        statusText.textContent = `Welp... it's a draw 😔`;
        gameActive = false;
    } else {
        currentplayer = currentplayer === "X" ? "O" : "X";
        statusText.textContent = `Player ${currentplayer}'s turn`;
    }
}

function checkWin() {
    for (let combination of winconditions) {
        const [a, b, c] = combination;
        if (board[a] === currentplayer && board[b] === currentplayer && board[c] === currentplayer) {
            // Highlight winning cells
            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");
            return true;
        }
    }
    return false;
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("winner", "animate");
    });
    currentplayer = "X";
    statusText.textContent = `Player ${currentplayer}'s turn`;
    gameActive = true;
}

cells.forEach(cell=>cell.addEventListener("click",handleCellClick));
restartBtn.addEventListener("click",restartGame);

statusText.textContent=`Player ${currentplayer}'s turn`;
