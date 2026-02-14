const game = document.querySelector('.game');
const messageEl = document.getElementById('message');
const currentPlayerEl = document.getElementById('current-player');
let boxes = [];
let turn = 'X';
let gameActive = true;

const winCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const resetGame = () => {
    turn = 'X';
    gameActive = true;
    messageEl.textContent = '';
    currentPlayerEl.textContent = 'X';
    boxes.forEach(box => {
        box.textContent = '';
        box.classList.remove('filled', 'winner');
    });
};

const highlightWinner = (combo) => {
    combo.forEach(index => {
        boxes[index].classList.add('winner');
    });
};

const checkWin = () => {
    let winningCombo = winCombos.find(combo => {
        return combo.every(index => {
            return boxes[index].textContent === turn;
        });
    });

    if (winningCombo) {
        messageEl.textContent = `🎉 Player ${turn} Wins!`;
        highlightWinner(winningCombo);
        gameActive = false;
        return true;
    } else if (!boxes.some(box => box.textContent === '')) {
        messageEl.textContent = `🤝 It's a Tie!`;
        gameActive = false;
        return true;
    }
    return false;
};

const handleClick = (index) => {
    if (!gameActive) return;
    
    if (boxes[index].textContent === '') {
        boxes[index].textContent = turn;
        boxes[index].classList.add('filled');
        
        if (!checkWin()) {
            turn = turn === 'X' ? 'O' : 'X';
            currentPlayerEl.textContent = turn;
        }
    }
};

const initGame = () => {
    game.innerHTML = '';
    boxes = [];
    for (let i = 0; i < 9; i++) {
        let box = document.createElement('div');
        box.classList.add('box');
        box.addEventListener('click', () => handleClick(i));
        game.appendChild(box);
        boxes.push(box);
    }
};

initGame();
