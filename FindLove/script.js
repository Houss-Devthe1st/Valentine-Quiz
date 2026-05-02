// Valentine icons to hide (only 5 now)
const valentineIcons = ['❤️', '💕', '🌹', '💖', '💗'];

// Unmute audio on first user interaction (browser autoplay policy workaround)
const backgroundAudio = document.getElementById('background-audio');
let audioUnmuted = false;

document.addEventListener('click', () => {
  if (!audioUnmuted && backgroundAudio) {
    backgroundAudio.muted = false;
    audioUnmuted = true;
  }
}, { once: true });

// Questions for each icon
const questions = [
  {
    question: "[BLANK] declared 14th February an official holiday in England in 1537 – and it’s stuck ever since",
    options: ["King Henry VIII", "Houssam Saidi", "The Catholic Church, 3rd-century Rome"],
    correct: 0
  },
  {
    question: "You wanna?",
    options: ["Yes", "No", "Maybe"],
    correct: 0
  },
  {
    question: "What's the most popular Valentine gift?",
    options: ["Candy", "Flowers", "Jewlery"],
    correct: 2
  },
  {
    question: "Did you know...?",
    options: ["Argentinians celebrate Valentine for a week", "Valentine's Day is the most celebrated Holiday in the world", "Athletes get the most Valentine's Day cards"],
    correct: 0
  },
  {
    question: "In Medieval times, girls ate unusual foods on Valentine’s Day to make them dream of their future husband",
    options: ["True", "False"],
    correct: 0
  }
];

// Track game state
let revealedIcons = new Set();
let answeredCorrectly = new Set();
let currentQuestionIndex = -1;
let points = 0;
let isQuestionActive = false;
const totalIcons = valentineIcons.length;
const cursor = document.getElementById('cursor');
const iconsContainer = document.getElementById('icons-container');
const foundCount = document.getElementById('found-count');
const pointsCount = document.getElementById('points-count');
const victoryScreen = document.getElementById('victory-screen');
const gameContainer = document.querySelector('.game-container');
const questionModal = document.getElementById('question-modal');
const questionText = document.getElementById('question-text');
const answerOptions = document.getElementById('answer-options');
const cursorSize = 200;

// Create audio context for sound
function playSound() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = 800;
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.2);
}

// Generate random position within screen bounds
function getRandomPosition() {
  const maxX = Math.max(window.innerWidth - 80, 0);
  const maxY = Math.max(window.innerHeight - 80, 0);
  
  return {
    x: Math.random() * maxX,
    y: Math.random() * maxY
  };
}

// Initialize game
function initializeGame() {
  iconsContainer.innerHTML = '';
  revealedIcons.clear();
  answeredCorrectly.clear();
  points = 0;
  currentQuestionIndex = -1;
  foundCount.textContent = '0';
  pointsCount.textContent = '0';
  victoryScreen.classList.remove('active');
  gameContainer.classList.remove('hidden');
  questionModal.classList.remove('active');
  
  // Create icon elements scattered randomly
  valentineIcons.forEach((icon, index) => {
    const iconEl = document.createElement('div');
    iconEl.className = 'hidden-icon';
    iconEl.dataset.index = index;
    iconEl.dataset.icon = icon;
    iconEl.innerHTML = icon;
    
    const pos = getRandomPosition();
    iconEl.style.left = pos.x + 'px';
    iconEl.style.top = pos.y + 'px';
    
    iconsContainer.appendChild(iconEl);
  });
}

// Check if cursor overlaps with icon
function checkIconReveal(cursorX, cursorY) {
  // Pause detection if a question is active
  if (isQuestionActive) return;
  
  const icons = document.querySelectorAll('.hidden-icon');
  icons.forEach(icon => {
    if (revealedIcons.has(icon.dataset.index)) return;
    
    const rect = icon.getBoundingClientRect();
    const iconCenterX = rect.left + rect.width / 2;
    const iconCenterY = rect.top + rect.height / 2;
    
    const distance = Math.sqrt(
      Math.pow(cursorX - iconCenterX, 2) + 
      Math.pow(cursorY - iconCenterY, 2)
    );
    
    if (distance < cursorSize / 2) {
      revealIcon(icon);
    }
  });
}

// Reveal an icon and show question
function revealIcon(iconEl) {
  const index = iconEl.dataset.index;
  if (revealedIcons.has(index)) return;
  
  revealedIcons.add(index);
  iconEl.classList.add('revealed');
  foundCount.textContent = revealedIcons.size;
  
  // Play sound effect
  playSound();
  
  // Show question
  currentQuestionIndex = index;
  showQuestion(index);
}

// Show question modal
function showQuestion(iconIndex) {
  if (answeredCorrectly.has(iconIndex)) return;
  
  const q = questions[iconIndex];
  questionText.textContent = q.question;
  answerOptions.innerHTML = '';
  
  q.options.forEach((option, optionIndex) => {
    const button = document.createElement('button');
    button.className = 'answer-btn';
    button.textContent = option;
    button.addEventListener('click', () => checkAnswer(iconIndex, optionIndex));
    answerOptions.appendChild(button);
  });
  
  isQuestionActive = true;
  questionModal.classList.add('active');
}

// Check answer
function checkAnswer(iconIndex, selectedOption) {
  const q = questions[iconIndex];
  const isCorrect = selectedOption === q.correct;
  
  const buttons = document.querySelectorAll('.answer-btn');
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correct) {
      btn.classList.add('correct');
    } else if (idx === selectedOption && !isCorrect) {
      btn.classList.add('incorrect');
    }
  });
  
  if (isCorrect) {
    points++;
    pointsCount.textContent = points;
    answeredCorrectly.add(iconIndex);
    
    // Play success sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 1000;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  }
  
  // Close modal after delay
  setTimeout(() => {
    questionModal.classList.remove('active');
    isQuestionActive = false;
    currentQuestionIndex = -1;
    
    // Check if all icons found and all questions answered
    if (revealedIcons.size === totalIcons && answeredCorrectly.size === totalIcons) {
      showVictory();
    }
  }, 1500);
}

// Show victory screen
function showVictory() {
  gameContainer.classList.add('hidden');
  victoryScreen.classList.add('active');
}

// Mouse movement
window.addEventListener('mousemove', function(e) {
  cursor.style.left = (e.x - cursorSize / 2) + 'px';
  cursor.style.top = (e.y - cursorSize / 2) + 'px';
  checkIconReveal(e.x, e.y);
});

// Initialize on load
window.addEventListener('DOMContentLoaded', initializeGame);