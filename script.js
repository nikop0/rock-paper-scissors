let computerChoice = null;
let humanChoice = null;
let humanScore = 0;
let computerScore = 0;
let humanScoreEl = document.getElementById('human-score');
let computerScoreEl = document.getElementById('computer-score');
let message = document.querySelector('#message');
const btns = document.querySelectorAll('.choice-btn');

btns.forEach(btn => {
    btn.addEventListener('click', e => {
        humanChoice = btn.id.split('-')[0];
        computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    });
});

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        //console.log(`${humanChoice} = ${computerChoice} -> draw`);
        message.innerText = 'Draw!'
    } else if (humanChoice === 'rock' && computerChoice === 'scissors'
        || humanChoice === 'paper' && computerChoice === 'rock'
        || humanChoice === 'scissors' && computerChoice === 'paper') {
        //console.log(`${humanChoice} > ${computerChoice} -> Human won!`);
        humanScore++;
        humanScoreEl.innerText = humanScore;
        message.innerText = 'You Won!'
    } else {
        //console.log(`${humanChoice} < ${computerChoice} -> Computer won!`);
        computerScore++;
        computerScoreEl.innerText = computerScore;
        message.innerText = 'You Lost!'
    }

    if (humanScore == 5) {
        restart();
        message.innerText = 'Player Won!';
    } else if (computerScore == 5) {
        restart();
        message.innerText = 'Computer Won!';
    }
}

function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    switch (choice) {
        case 0: return 'rock'; break;
        case 1: return 'paper'; break;
        case 2: return 'scissors'; break;
    }
}

function restart() {
    humanScore = 0;
    computerScore = 0;
    humanScoreEl.innerText = humanScore;
    computerScoreEl.innerText = computerScore;
    message.innerText = '';
}