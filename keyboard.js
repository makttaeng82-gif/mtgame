const keyboardState = {
  running: false,
  locked: false,
  currentKey: "",
  currentMode: "idle",
  scoreA: 0,
  scoreB: 0,
  startedAt: 0,
  durationMs: 60000,
  promptTimer: null,
  frameTimer: null,
  log: [],
};

const keyboardEls = {};
const TEAM_A_KEYS = ["A", "S", "D"];
const TEAM_B_KEYS = ["J", "K", "L"];
const ALL_BATTLE_KEYS = [...TEAM_A_KEYS, ...TEAM_B_KEYS];

function initKeyboardGame() {
  keyboardEls.homeView = document.querySelector("#homeView");
  keyboardEls.views = [
    document.querySelector("#ladderView"),
    document.querySelector("#wheelView"),
    document.querySelector("#timerView"),
    document.querySelector("#idiomView"),
    document.querySelector("#reactionView"),
    document.querySelector("#keyboardView"),
    document.querySelector("#gaugeView"),
    document.querySelector("#blackjackView"),
    document.querySelector("#racingView"),
    document.querySelector("#diceView"),
    document.querySelector("#rouletteView"),
    document.querySelector("#pigView"),
  ];
  keyboardEls.keyboardView = document.querySelector("#keyboardView");
  keyboardEls.open = document.querySelector("#openKeyboard");
  keyboardEls.back = document.querySelector("#backHomeFromKeyboard");
  keyboardEls.start = document.querySelector("#startKeyboard");
  keyboardEls.reset = document.querySelector("#resetKeyboard");
  keyboardEls.resultBox = document.querySelector("#keyboardResultBox");
  keyboardEls.prompt = document.querySelector("#keyboardPrompt");
  keyboardEls.mode = document.querySelector("#keyboardMode");
  keyboardEls.key = document.querySelector("#keyboardKey");
  keyboardEls.hint = document.querySelector("#keyboardHint");
  keyboardEls.scoreA = document.querySelector("#keyboardScoreA");
  keyboardEls.scoreB = document.querySelector("#keyboardScoreB");
  keyboardEls.time = document.querySelector("#keyboardTime");
  keyboardEls.log = document.querySelector("#keyboardLog");

  if (!keyboardEls.open) return;

  keyboardEls.open.addEventListener("click", showKeyboardView);
  keyboardEls.back.addEventListener("click", showKeyboardHome);
  keyboardEls.start.addEventListener("click", startKeyboardBattle);
  keyboardEls.reset.addEventListener("click", resetKeyboardBattle);
  document.addEventListener("keydown", handleKeyboardInput);
  renderKeyboard();
}

function showKeyboardView() {
  keyboardEls.homeView.classList.add("hidden");
  keyboardEls.views.forEach((view) => view?.classList.add("hidden"));
  keyboardEls.keyboardView.classList.remove("hidden");
  renderKeyboard();
}

function showKeyboardHome() {
  stopKeyboardTimers();
  keyboardEls.keyboardView.classList.add("hidden");
  keyboardEls.homeView.classList.remove("hidden");
  keyboardState.running = false;
  keyboardState.locked = false;
  renderKeyboard();
}

function startKeyboardBattle() {
  stopKeyboardTimers();
  keyboardState.running = true;
  keyboardState.locked = false;
  keyboardState.scoreA = 0;
  keyboardState.scoreB = 0;
  keyboardState.log = [];
  keyboardState.startedAt = performance.now();
  setKeyboardMessage("게임 시작", "1분 동안 초록색 키를 먼저 누르세요.");
  nextKeyboardPrompt();
  tickKeyboardClock();
}

function resetKeyboardBattle() {
  stopKeyboardTimers();
  keyboardState.running = false;
  keyboardState.locked = false;
  keyboardState.currentKey = "";
  keyboardState.currentMode = "idle";
  keyboardState.scoreA = 0;
  keyboardState.scoreB = 0;
  keyboardState.log = [];
  keyboardEls.time.textContent = "60";
  setKeyboardMessage("준비 중", "1분 시작을 누르면 키가 랜덤으로 표시됩니다.");
  renderKeyboard();
}

function nextKeyboardPrompt() {
  if (!keyboardState.running) return;

  keyboardState.locked = false;
  keyboardState.currentKey = pickKeyboardKey();
  keyboardState.currentMode = Math.random() < 0.78 ? "green" : "red";
  renderKeyboard();

  const duration = keyboardState.currentMode === "green" ? 1550 : 900;
  keyboardState.promptTimer = window.setTimeout(nextKeyboardPrompt, duration);
}

function handleKeyboardInput(event) {
  const activeTag = document.activeElement?.tagName;
  if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;
  if (!keyboardEls.keyboardView || keyboardEls.keyboardView.classList.contains("hidden")) return;
  if (!keyboardState.running || keyboardState.locked) return;

  const key = event.key.toUpperCase();
  if (!ALL_BATTLE_KEYS.includes(key)) return;

  event.preventDefault();
  const team = TEAM_A_KEYS.includes(key) ? "A" : "B";

  if (keyboardState.currentMode === "red") {
    addKeyboardScore(team, -1);
    addKeyboardLog(`${team}팀 -1`);
    setKeyboardMessage("감점", `빨간색에 ${key}를 눌러 ${team}팀 감점`);
    lockKeyboardPrompt("red", "감점");
    return;
  }

  if (key === keyboardState.currentKey) {
    addKeyboardScore(team, 1);
    addKeyboardLog(`${team}팀 +1`);
    setKeyboardMessage("득점", `${team}팀이 ${key}를 먼저 눌렀어요.`);
    lockKeyboardPrompt("green", "득점");
    return;
  }

  addKeyboardScore(team, -1);
  addKeyboardLog(`${team}팀 -1`);
  setKeyboardMessage("오답", `${key}는 현재 키가 아니어서 ${team}팀 감점`);
  lockKeyboardPrompt("red", "오답");
}

function lockKeyboardPrompt(mode, label) {
  keyboardState.locked = true;
  if (keyboardState.promptTimer) window.clearTimeout(keyboardState.promptTimer);
  keyboardEls.prompt.className = `keyboard-prompt locked ${mode}`;
  keyboardEls.mode.textContent = label;
  renderKeyboardScores();
  keyboardState.promptTimer = window.setTimeout(nextKeyboardPrompt, 520);
}

function tickKeyboardClock() {
  if (!keyboardState.running) return;

  const elapsed = performance.now() - keyboardState.startedAt;
  const remainingMs = Math.max(0, keyboardState.durationMs - elapsed);
  keyboardEls.time.textContent = String(Math.ceil(remainingMs / 1000));

  if (remainingMs <= 0) {
    finishKeyboardBattle();
    return;
  }

  keyboardState.frameTimer = requestAnimationFrame(tickKeyboardClock);
}

function finishKeyboardBattle() {
  stopKeyboardTimers();
  keyboardState.running = false;
  keyboardState.locked = false;
  keyboardState.currentMode = "idle";
  keyboardState.currentKey = "";
  renderKeyboard();

  if (keyboardState.scoreA === keyboardState.scoreB) {
    setKeyboardMessage("최종 결과", `무승부! ${keyboardState.scoreA}점 vs ${keyboardState.scoreB}점`);
    if (typeof triggerFanfare === "function") triggerFanfare("무승부!!");
    return;
  }

  const winner = keyboardState.scoreA > keyboardState.scoreB ? "A팀" : "B팀";
  setKeyboardMessage("최종 결과", `${winner} 승리! ${keyboardState.scoreA}점 vs ${keyboardState.scoreB}점`);
  if (typeof triggerFanfare === "function") triggerFanfare(`${winner} 승리!!`);
}

function stopKeyboardTimers() {
  if (keyboardState.promptTimer) window.clearTimeout(keyboardState.promptTimer);
  if (keyboardState.frameTimer) cancelAnimationFrame(keyboardState.frameTimer);
  keyboardState.promptTimer = null;
  keyboardState.frameTimer = null;
}

function pickKeyboardKey() {
  return ALL_BATTLE_KEYS[Math.floor(Math.random() * ALL_BATTLE_KEYS.length)];
}

function addKeyboardScore(team, delta) {
  if (team === "A") keyboardState.scoreA += delta;
  else keyboardState.scoreB += delta;
}

function addKeyboardLog(text) {
  keyboardState.log.unshift(text);
  keyboardState.log = keyboardState.log.slice(0, 8);
  renderKeyboardLog();
}

function renderKeyboard() {
  renderKeyboardScores();
  renderKeyboardLog();

  const mode = keyboardState.currentMode;
  keyboardEls.prompt.className = `keyboard-prompt ${mode}`;
  keyboardEls.key.textContent = keyboardState.currentKey || "?";

  if (!keyboardState.running) {
    keyboardEls.mode.textContent = "READY";
    keyboardEls.hint.textContent = "초록색은 득점, 빨간색은 감점";
    return;
  }

  keyboardEls.mode.textContent = mode === "green" ? "PRESS" : "FAKE";
  keyboardEls.hint.textContent = mode === "green" ? "표시된 키를 먼저 누르세요." : "빨간색입니다. 누르면 감점!";
}

function renderKeyboardScores() {
  keyboardEls.scoreA.textContent = keyboardState.scoreA;
  keyboardEls.scoreB.textContent = keyboardState.scoreB;
}

function renderKeyboardLog() {
  keyboardEls.log.innerHTML = "";

  if (keyboardState.log.length === 0) {
    const empty = document.createElement("b");
    empty.textContent = "아직 기록 없음";
    keyboardEls.log.append(empty);
    return;
  }

  keyboardState.log.forEach((entry) => {
    const item = document.createElement("b");
    item.textContent = entry;
    keyboardEls.log.append(item);
  });
}

function setKeyboardMessage(label, message) {
  keyboardEls.resultBox.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = label;

  const messageEl = document.createElement("strong");
  messageEl.textContent = message;

  keyboardEls.resultBox.append(labelEl, messageEl);
}

initKeyboardGame();
