const gaugeState = {
  running: false,
  value: 0,
  turn: "A",
  lastChoice: null,
  blind: false,
  choices: [],
  timerFrame: null,
  turnStartedAt: 0,
  logs: [],
};

const gaugeEls = {};
const GAUGE_TARGET = 100;
const GAUGE_CHOICES = [1, 2, 3, 4, 5];
const GAUGE_TIMED_START = 90;
const GAUGE_TURN_LIMIT_MS = 7000;

function initGaugeGame() {
  gaugeEls.homeView = document.querySelector("#homeView");
  gaugeEls.views = [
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
  gaugeEls.gaugeView = document.querySelector("#gaugeView");
  gaugeEls.open = document.querySelector("#openGauge");
  gaugeEls.back = document.querySelector("#backHomeFromGauge");
  gaugeEls.start = document.querySelector("#startGauge");
  gaugeEls.reset = document.querySelector("#resetGauge");
  gaugeEls.resultBox = document.querySelector("#gaugeResultBox");
  gaugeEls.teamA = document.querySelector("#gaugeTeamA");
  gaugeEls.teamB = document.querySelector("#gaugeTeamB");
  gaugeEls.value = document.querySelector("#gaugeValue");
  gaugeEls.fill = document.querySelector("#gaugeFill");
  gaugeEls.turnLabel = document.querySelector("#gaugeTurnLabel");
  gaugeEls.turnText = document.querySelector("#gaugeTurnText");
  gaugeEls.timer = document.querySelector("#gaugeTimer");
  gaugeEls.choices = document.querySelector("#gaugeChoices");
  gaugeEls.log = document.querySelector("#gaugeLog");

  if (!gaugeEls.open) return;

  gaugeEls.open.addEventListener("click", showGaugeView);
  gaugeEls.back.addEventListener("click", showGaugeHome);
  gaugeEls.start.addEventListener("click", startGaugeGame);
  gaugeEls.reset.addEventListener("click", resetGaugeGame);
  renderGauge();
}

function showGaugeView() {
  gaugeEls.homeView.classList.add("hidden");
  gaugeEls.views.forEach((view) => view?.classList.add("hidden"));
  gaugeEls.gaugeView.classList.remove("hidden");
  renderGauge();
}

function showGaugeHome() {
  stopGaugeTimer();
  gaugeState.running = false;
  gaugeEls.gaugeView.classList.add("hidden");
  gaugeEls.homeView.classList.remove("hidden");
  renderGauge();
}

function startGaugeGame() {
  stopGaugeTimer();
  gaugeState.running = true;
  gaugeState.value = 0;
  gaugeState.turn = "A";
  gaugeState.lastChoice = null;
  gaugeState.logs = [];
  setGaugeMessage("게임 시작", "A팀부터 선택합니다. 정확히 100을 만드는 팀이 승리합니다.");
  prepareGaugeTurn();
}

function resetGaugeGame() {
  stopGaugeTimer();
  gaugeState.running = false;
  gaugeState.value = 0;
  gaugeState.turn = "A";
  gaugeState.lastChoice = null;
  gaugeState.blind = false;
  gaugeState.choices = [];
  gaugeState.logs = [];
  setGaugeMessage("준비 중", "시작을 누르면 A팀부터 선택합니다.");
  renderGauge();
}

function prepareGaugeTurn() {
  stopGaugeTimer();
  gaugeState.blind = gaugeState.value >= 40 && gaugeState.value < GAUGE_TIMED_START && Math.random() < 0.24;
  if (gaugeState.blind) {
    triggerGaugeEventPopup("블라인드 턴", "선택지가 ?로 표시됩니다.", "warning");
  }
  gaugeState.choices = shuffleGaugeChoices(GAUGE_CHOICES).map((value) => ({
    value,
    locked: value === gaugeState.lastChoice,
  }));
  gaugeState.turnStartedAt = performance.now();
  renderGauge();

  if (gaugeState.value >= GAUGE_TIMED_START) {
    tickGaugeTimer();
  }
}

function chooseGaugeValue(choice) {
  if (!gaugeState.running || choice.locked) return;

  const team = gaugeState.turn;
  const nextValue = gaugeState.value + choice.value;
  const otherTeam = getOtherGaugeTeam(team);

  addGaugeLog(`${team}팀 +${choice.value} → ${nextValue}`);
  triggerGaugeEventPopup(`${team}팀 +${choice.value}`, `현재 게이지 ${nextValue} / 100`, nextValue > GAUGE_TARGET ? "bad" : "event");

  if (nextValue > GAUGE_TARGET) {
    stopGaugeTimer();
    gaugeState.running = false;
    gaugeState.value = nextValue;
    setGaugeMessage("초과 패배", `${team}팀이 100을 넘겨 ${otherTeam}팀 승리!`);
    renderGauge();
    fireGaugeFanfare(`${otherTeam}팀 승리!!`);
    return;
  }

  gaugeState.value = nextValue;
  gaugeState.lastChoice = choice.value;

  if (nextValue === GAUGE_TARGET) {
    stopGaugeTimer();
    gaugeState.running = false;
    setGaugeMessage("정확히 100", `${team}팀 승리!`);
    renderGauge();
    fireGaugeFanfare(`${team}팀 승리!!`);
    return;
  }

  gaugeState.turn = otherTeam;
  setGaugeMessage(`${gaugeState.turn}팀 차례`, "직전에 선택한 숫자는 이번 턴에 잠깁니다.");
  prepareGaugeTurn();
}

function tickGaugeTimer() {
  if (!gaugeState.running || gaugeState.value < GAUGE_TIMED_START) return;

  const elapsed = performance.now() - gaugeState.turnStartedAt;
  const remainingMs = Math.max(0, GAUGE_TURN_LIMIT_MS - elapsed);
  gaugeEls.timer.textContent = `남은 시간 ${Math.ceil(remainingMs / 1000)}초`;

  if (remainingMs <= 0) {
    const loser = gaugeState.turn;
    const winner = getOtherGaugeTeam(loser);
    stopGaugeTimer();
    gaugeState.running = false;
    setGaugeMessage("시간 초과", `${loser}팀 시간 초과, ${winner}팀 승리!`);
    renderGauge();
    fireGaugeFanfare(`${winner}팀 승리!!`);
    return;
  }

  gaugeState.timerFrame = requestAnimationFrame(tickGaugeTimer);
}

function stopGaugeTimer() {
  if (gaugeState.timerFrame) cancelAnimationFrame(gaugeState.timerFrame);
  gaugeState.timerFrame = null;
}

function renderGauge() {
  renderGaugeStatus();
  renderGaugeChoices();
  renderGaugeLog();
}

function renderGaugeStatus() {
  const cappedValue = Math.min(gaugeState.value, GAUGE_TARGET);
  gaugeEls.value.textContent = `${gaugeState.value} / ${GAUGE_TARGET}`;
  gaugeEls.fill.style.width = `${cappedValue}%`;
  gaugeEls.teamA.textContent = gaugeState.turn === "A" && gaugeState.running ? "차례" : "대기";
  gaugeEls.teamB.textContent = gaugeState.turn === "B" && gaugeState.running ? "차례" : "대기";

  if (!gaugeState.running) {
    gaugeEls.turnLabel.textContent = "READY";
    gaugeEls.turnText.textContent = gaugeState.value === 0 ? "게임 시작 대기" : "게임 종료";
    gaugeEls.timer.textContent = "90 이상부터 7초 제한";
    return;
  }

  gaugeEls.turnLabel.textContent = gaugeState.blind ? "BLIND" : "TURN";
  gaugeEls.turnText.textContent = `${gaugeState.turn}팀 차례`;
  gaugeEls.timer.textContent =
    gaugeState.value >= GAUGE_TIMED_START ? gaugeEls.timer.textContent : "90 이상부터 7초 제한";
}

function renderGaugeChoices() {
  gaugeEls.choices.innerHTML = "";
  const choices = gaugeState.choices.length ? gaugeState.choices : GAUGE_CHOICES.map((value) => ({ value, locked: false }));

  choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = `gauge-choice${choice.locked ? " locked" : ""}${gaugeState.blind ? " blind" : ""}`;
    button.type = "button";
    button.disabled = !gaugeState.running || choice.locked;
    button.textContent = choice.locked ? "잠김" : gaugeState.blind ? "?" : `+${choice.value}`;
    button.addEventListener("click", () => chooseGaugeValue(choice));
    gaugeEls.choices.append(button);
  });
}

function renderGaugeLog() {
  gaugeEls.log.innerHTML = "";

  if (gaugeState.logs.length === 0) {
    const empty = document.createElement("b");
    empty.textContent = "아직 선택 기록 없음";
    gaugeEls.log.append(empty);
    return;
  }

  gaugeState.logs.forEach((entry) => {
    const item = document.createElement("b");
    item.textContent = entry;
    gaugeEls.log.append(item);
  });
}

function setGaugeMessage(label, message) {
  gaugeEls.resultBox.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = label;

  const messageEl = document.createElement("strong");
  messageEl.textContent = message;

  gaugeEls.resultBox.append(labelEl, messageEl);
}

function addGaugeLog(text) {
  gaugeState.logs.unshift(text);
  gaugeState.logs = gaugeState.logs.slice(0, 10);
  renderGaugeLog();
}

function shuffleGaugeChoices(values) {
  const shuffled = [...values];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function getOtherGaugeTeam(team) {
  return team === "A" ? "B" : "A";
}

function fireGaugeFanfare(message) {
  if (typeof triggerFanfare === "function") {
    triggerFanfare(message);
  }
}

function triggerGaugeEventPopup(title, message, tone = "event") {
  if (typeof triggerEventPopup === "function") {
    triggerEventPopup(title, message, tone);
  }
}

initGaugeGame();
