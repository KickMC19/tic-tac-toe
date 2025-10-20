let currentPlayer = 'X';
let gameActive = true;
let board = Array(9).fill('');
let playerScore = 0;
let computerScore = 0;
let tieScore = 0;

const cells = document.querySelectorAll('.cell');
const gameStatus = document.getElementById('game-status');
const resetButton = document.getElementById('reset-button');
const restartButton = document.getElementById('restart-button');

const winningConditions = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function handleCellClick(e){
    const clickedCell = e.target;
    const index = parseInt(clickedCell.dataset.index);
    if(board[index] !== '' || !gameActive) return;
    board[index] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    checkResult();
}

function checkResult(){
    let roundWon = false;
    for(let condition of winningConditions){
        const [a,b,c] = condition;
        if(board[a] && board[a] === board[b] && board[a] === board[c]){
            roundWon = true;
            winningCombo = [a, b, c]
            break;
        }
    }
    if(roundWon){
        highlightWinner(winningCombo)
        gameStatus.textContent = `Player ${currentPlayer} has won!`;
        gameActive = false;
        if(currentPlayer === 'X'){
            playerScore++;
            document.getElementById('player-score').innerText = playerScore;
        } else {
            computerScore++;
            document.getElementById('computer-score').innerText = computerScore;
        }
        return;
    }
    if(!board.includes('')){
        tieScore++;
        document.getElementById('tie-score').innerText = tieScore;
        gameStatus.textContent = "It's a draw!";
        gameActive = false;
        return;
    }
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    gameStatus.textContent = `It's ${currentPlayer}'s turn`;
}

function highlightWinner(combo){
    combo.forEach(i => {
        cells[i].style.backgroundColor = '#90EE90'
    })
}

function resetGame(){
    board.fill('');
    gameActive = true;
    currentPlayer = 'X';
    gameStatus.textContent = `It's ${currentPlayer}'s turn`;
    cells.forEach(cell => {
        cell.textContent = ''
        cell.style.backgroundColor = 'white'
    });
}

function restartGame(){
    playerScore = 0;
    computerScore = 0;
    tieScore = 0;
    document.getElementById('player-score').innerText = playerScore;
    document.getElementById('computer-score').innerText = computerScore;
    document.getElementById('tie-score').innerText = tieScore;
    resetGame();
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetButton.addEventListener('click', resetGame);
restartButton.addEventListener('click', restartGame);