const grid = document.querySelector('.grid');

const cards = [
  'beth',
  'brain',
  'jerry',
  'jessica',
  'meeseeks',
  'morty',
  'rick',
  'scroopy',
  'summer',
  'pickle-rick'
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;

const createElement = (tag, className) => {
  const element = document.createElement(tag);
  element.className = className;
  return element;
};

const checkEndGame = () => {
  const disabledCards = document.querySelectorAll('.disabled-card');
  if (disabledCards.length === cards.length * 2) {
    setTimeout(() => alert('🎉 Parabéns, você venceu!'), 500);
  }
};

const checkCards = () => {
  const firstCharacter = firstCard.getAttribute('data-character');
  const secondCharacter = secondCard.getAttribute('data-character');

  if (firstCharacter === secondCharacter) {
    firstCard.firstChild.classList.add('disabled-card');
    secondCard.firstChild.classList.add('disabled-card');

    firstCard = null;
    secondCard = null;

    checkEndGame();
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove('reveal-card');
      secondCard.classList.remove('reveal-card');
      firstCard = null;
      secondCard = null;
      lockBoard = false;
    }, 1000);
  }
};

const revealCard = ({ target }) => {
  if (lockBoard) return;

  const card = target.parentNode;

  if (card.classList.contains('reveal-card')) return;

  card.classList.add('reveal-card');

  if (!firstCard) {
    firstCard = card;
  } else if (!secondCard) {
    secondCard = card;
    checkCards();
  }
};

const createCard = (character) => {
  const card = createElement('div', 'card');
  const front = createElement('div', 'face front');
  const back = createElement('div', 'face back');

  front.style.backgroundImage = `url('./image/${character}.png')`;

  card.appendChild(front);
  card.appendChild(back);

  card.setAttribute('data-character', character);

  card.addEventListener('click', revealCard);

  return card;
};

const loadGame = () => {
  const duplicateCards = [...cards, ...cards];
  const shuffledArray = duplicateCards.sort(() => Math.random() - 0.5);

  shuffledArray.forEach((character) => {
    const card = createCard(character);
    grid.appendChild(card);
  });
};

loadGame();
