const timeDisplay = document.getElementById('time-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const lapBtn = document.getElementById('lap-btn');
const resetBtn = document.getElementById('reset-btn');
const lapsList = document.getElementById('laps-list');
const lapCount = document.getElementById('lap-count');

let elapsedMs = 0;
let startTimestamp = 0;
let intervalId = null;
let isRunning = false;
let lapCounter = 0;

function padTwo(num) {
  return String(num).padStart(2, '0');
}

function formatTime(ms) {
  const totalCentiseconds = Math.floor(ms / 10);
  const centiseconds = totalCentiseconds % 100;
  const totalSeconds = Math.floor(totalCentiseconds / 100);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);

  return `${padTwo(minutes)}:${padTwo(seconds)}.${padTwo(centiseconds)}`;
}

function updateDisplay() {
  const currentElapsed = isRunning
    ? elapsedMs + (performance.now() - startTimestamp)
    : elapsedMs;
  timeDisplay.textContent = formatTime(currentElapsed);
}

function updateButtons() {
  startBtn.disabled = isRunning;
  startBtn.textContent = !isRunning && elapsedMs > 0 ? 'Resume' : 'Start';
  pauseBtn.disabled = !isRunning;
  lapBtn.disabled = !isRunning;
  resetBtn.disabled = isRunning || (elapsedMs === 0 && lapCounter === 0);
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  startTimestamp = performance.now();
  intervalId = setInterval(updateDisplay, 10);
  updateButtons();
}

function pauseTimer() {
  if (!isRunning) return;
  elapsedMs += performance.now() - startTimestamp;
  isRunning = false;
  clearInterval(intervalId);
  intervalId = null;
  updateDisplay();
  updateButtons();
}

function recordLap() {
  if (!isRunning) return;
  const currentElapsed = elapsedMs + (performance.now() - startTimestamp);
  lapCounter += 1;

  if (lapCounter === 1) {
    lapsList.innerHTML = '';
  }

  const li = document.createElement('li');
  li.className = 'lap-item';

  const labelSpan = document.createElement('span');
  labelSpan.className = 'lap-label';
  labelSpan.textContent = `Lap ${lapCounter}`;

  const timeSpan = document.createElement('span');
  timeSpan.className = 'lap-time';
  timeSpan.textContent = formatTime(currentElapsed);

  li.append(labelSpan, timeSpan);
  lapsList.prepend(li);

  lapCount.textContent = `${lapCounter} ${lapCounter === 1 ? 'lap' : 'laps'}`;
  updateButtons();
}

function resetTimer() {
  if (isRunning) return;
  elapsedMs = 0;
  lapCounter = 0;
  timeDisplay.textContent = '00:00.00';
  lapCount.textContent = '0 laps';
  lapsList.innerHTML = '<li class="empty-laps">No laps recorded yet. Press <strong>Lap</strong> while running.</li>';
  startBtn.textContent = 'Start';
  updateButtons();
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
lapBtn.addEventListener('click', recordLap);
resetBtn.addEventListener('click', resetTimer);

updateDisplay();
updateButtons();