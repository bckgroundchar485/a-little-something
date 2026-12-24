// WRITE YOUR MESSAGE HERE (between the backticks)
const MESSAGE = `My love,

Merry Christmas! Of everything I could unwrap this year, you're still my favourite gift. 
Thank you for making ordinary days feel special.

Forever yours ❤`;

const sky = document.getElementById('sky');
const random = (min, max) => Math.random() * (max - min) + min;

// Stars and snow
function addDots(className, count, setup) {
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    const size = Math.round(random(2, 5));
    dot.className = className;
    dot.style.width = dot.style.height = size + 'px';
    dot.style.left = random(0, 100) + '%';
    setup(dot);
    sky.appendChild(dot);
  }
}
addDots('star', 90, star => {
  star.style.top = random(0, 90) + '%';
  star.style.animationDelay = random(0, 2) + 's';
});
addDots('snow', 50, flake => {
  flake.style.animationDuration = random(6, 14) + 's';
  flake.style.animationDelay = -random(0, 14) + 's';
});

// Pixel Christmas trees
const TREE = [
  '.....Y.....',
  '....YYY....',
  '.....G.....',
  '....GGG....',
  '...GRGGG...',
  '....GGG....',
  '...GGGBG...',
  '..GGRGGGG..',
  '...GGGGG...',
  '..GBGGGRG..',
  '.GGGGBGGGG.',
  '.....T.....',
  '....TTT....'
];
const COLORS = { Y: '#ffd93b', G: '#1f8a4c', R: '#ff4d5a', B: '#4fc3ff', T: '#7a4a21' };

function addTree(left, width) {
  const canvas = document.createElement('canvas');
  canvas.width = TREE[0].length;
  canvas.height = TREE.length;
  const ctx = canvas.getContext('2d');
  TREE.forEach((row, y) => [...row].forEach((c, x) => {
    if (COLORS[c]) {
      ctx.fillStyle = COLORS[c];
      ctx.fillRect(x, y, 1, 1);
    }
  }));
  canvas.className = 'tree';
  canvas.style.left = left;
  canvas.style.width = width + 'px';
  document.getElementById('ground').appendChild(canvas);
}
addTree('3%', 80);
addTree('16%', 50);
addTree('72%', 50);
addTree('82%', 80);

// Open the letter
document.getElementById('envelope').addEventListener('click', () => {
  document.getElementById('start').hidden = true;
  document.getElementById('letter').hidden = false;

  // Typewriter effect
  const box = document.getElementById('message');
  const typed = document.createTextNode('');
  const rest = document.createElement('span');
  rest.style.visibility = 'hidden';
  box.append(typed, rest);

  const letters = Array.from(MESSAGE);
  let i = 0;
  const timer = setInterval(() => {
    i++;
    typed.textContent = letters.slice(0, i).join('');
    rest.textContent = letters.slice(i).join('');
    if (i >= letters.length) clearInterval(timer);
  }, 45);
});