const gameBoard = document.getElementById('game-board');
const levelDisplay = document.getElementById('level');
const turnsDisplay = document.getElementById('turns');

let level = 1;
let turnsLeft = 0;
let cardBack = 'assets/card_back.png'; // your logo image
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matches = 0;

const levels = [
  4, 6, 8, 10, 12 // number of card pairs for each level
];

function startLevel() {
  gameBoard.innerHTML = '';
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  matches = 0;

  const pairCount = levels[level - 1] || 12; // default to last level if beyond defined
  const totalCards = pairCount * 2;
  turnsLeft = totalCards + 6;

  levelDisplay.textContent = level;
  turnsDisplay.textContent = turnsLeft;

  const images = [];
  for (let i = 0; i < pairCount; i++) {
    const img = `https://picsum.photos/100?random=${level}${i}`; // use different images
    images.push(img, img); // push twice to make a pair
  }

  shuffle(images);

  // Set dynamic grid columns
  gameBoard.className = '';
  if (pairCount <= 6) {
    gameBoard.classList.add('grid-4');
  } else {
    gameBoard.classList.add('grid-6');
  }

  images.forEach(src => {
    const img = document.createElement('img');
    img.src = cardBack;
    img.className = 'card';
    img.dataset.src = src;
    img.addEventListener('click', flipCard);
    gameBoard.appendChild(img);
  });
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function flipCard() {
  if (lockBoard || this === firstCard || this.src !== location.origin + '/' + cardBack) return;

  this.src = this.dataset.src;

  if (!firstCard) {
    firstCard = this;
  } else {
    secondCard = this;
    lockBoard = true;
    turnsLeft--;
    turnsDisplay.textContent = turnsLeft;

    if (firstCard.dataset.src === secondCard.dataset.src) {
      matches++;
      firstCard.removeEventListener('click', flipCard);
      secondCard.removeEventListener('click', flipCard);
      resetTurn();

      if (matches === levels[level - 1]) {
        level++;
        if (level > levels.length) {
          alert('🎉 You beat all levels!');
          level = 1;
        }
        setTimeout(startLevel, 1000);
      }
    } else {
      setTimeout(() => {
        firstCard.src = cardBack;
        secondCard.src = cardBack;
        resetTurn();
      }, 1000);
    }

    if (turnsLeft <= 0) {
      alert('❌ You ran out of turns! Restarting from level 1.');
      level = 1;
      setTimeout(startLevel, 1000);
    }
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

// Start the game
startLevel();
