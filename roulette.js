const rouletteState = {
  running: false,
  spinning: false,
  currentTeam: "teamOne",
  scores: {
    teamOne: 0,
    teamTwo: 0,
  },
  manipulationBlocks: {
    teamOne: 0,
    teamTwo: 0,
  },
  wheel: [],
  tension: 0,
  consecutiveManipulations: 0,
  consecutivePasses: 0,
  rotation: 0,
  logs: [],
};

const rouletteEls = {};
const ROULETTE_GOAL = 20;
const ROULETTE_MIN_SEGMENTS = 6;
const ROULETTE_MAX_SEGMENTS = 12;
const ROULETTE_LABELS = {
  teamOne: "1팀",
  teamTwo: "2팀",
};
const ROULETTE_REWARDS = [
  { label: "+1점", type: "score", value: 1, kind: "reward" },
  { label: "+2점", type: "score", value: 2, kind: "reward" },
  { label: "+3점", type: "score", value: 3, kind: "reward" },
  { label: "보호막", type: "shield", value: 1, kind: "reward" },
];
const ROULETTE_PENALTIES = [
  { label: "-1점", type: "score", value: -1, kind: "penalty" },
  { label: "-2점", type: "score", value: -2, kind: "penalty" },
  { label: "상대 +2", type: "opponentScore", value: 2, kind: "penalty" },
  { label: "조작 불가", type: "blockManipulation", value: 1, kind: "penalty" },
];

function initRouletteGame() {
  rouletteEls.homeView = document.querySelector("#homeView");
  rouletteEls.views = [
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
  rouletteEls.rouletteView = document.querySelector("#rouletteView");
  rouletteEls.open = document.querySelector("#openRoulette");
  rouletteEls.back = document.querySelector("#backHomeFromRoulette");
  rouletteEls.start = document.querySelector("#startRoulette");
  rouletteEls.reset = document.querySelector("#resetRoulette");
  rouletteEls.resultBox = document.querySelector("#rouletteResultBox");
  rouletteEls.scoreOne = document.querySelector("#rouletteScoreOne");
  rouletteEls.scoreTwo = document.querySelector("#rouletteScoreTwo");
  rouletteEls.tension = document.querySelector("#rouletteTension");
  rouletteEls.wheel = document.querySelector("#rouletteWheel");
  rouletteEls.phase = document.querySelector("#roulettePhase");
  rouletteEls.turn = document.querySelector("#rouletteTurn");
  rouletteEls.wheelInfo = document.querySelector("#rouletteWheelInfo");
  rouletteEls.limitInfo = document.querySelector("#rouletteLimitInfo");
  rouletteEls.actions = document.querySelector("#rouletteActions");
  rouletteEls.log = document.querySelector("#rouletteLog");

  if (!rouletteEls.open) return;

  rouletteEls.open.addEventListener("click", showRouletteView);
  rouletteEls.back.addEventListener("click", showRouletteHome);
  rouletteEls.start.addEventListener("click", startRouletteGame);
  rouletteEls.reset.addEventListener("click", resetRouletteGame);
  resetRouletteState();
  renderRoulette();
}

function showRouletteView() {
  rouletteEls.homeView.classList.add("hidden");
  rouletteEls.views.forEach((view) => view?.classList.add("hidden"));
  rouletteEls.rouletteView.classList.remove("hidden");
  renderRoulette();
}

function showRouletteHome() {
  rouletteState.running = false;
  rouletteState.spinning = false;
  rouletteEls.rouletteView.classList.add("hidden");
  rouletteEls.homeView.classList.remove("hidden");
  renderRoulette();
}

function startRouletteGame() {
  resetRouletteState();
  rouletteState.running = true;
  setRouletteMessage("경기 시작", "1팀부터 행동을 선택합니다.");
  renderRoulette();
}

function resetRouletteGame() {
  resetRouletteState();
  setRouletteMessage("준비 중", "새 경기를 누르면 1팀부터 협상을 시작합니다.");
  renderRoulette();
}

function resetRouletteState() {
  rouletteState.running = false;
  rouletteState.spinning = false;
  rouletteState.currentTeam = "teamOne";
  rouletteState.scores = { teamOne: 0, teamTwo: 0 };
  rouletteState.manipulationBlocks = { teamOne: 0, teamTwo: 0 };
  rouletteState.wheel = [
    cloneRouletteSegment(ROULETTE_REWARDS[2]),
    cloneRouletteSegment(ROULETTE_REWARDS[1]),
    cloneRouletteSegment(ROULETTE_REWARDS[0]),
    cloneRouletteSegment(ROULETTE_REWARDS[0]),
    cloneRouletteSegment(ROULETTE_PENALTIES[0]),
    cloneRouletteSegment(ROULETTE_PENALTIES[1]),
    cloneRouletteSegment({ label: "턴 넘김", type: "skipNext", value: 1, kind: "penalty" }),
    cloneRouletteSegment(ROULETTE_PENALTIES[2]),
  ];
  rouletteState.tension = 0;
  rouletteState.consecutiveManipulations = 0;
  rouletteState.consecutivePasses = 0;
  rouletteState.rotation = 0;
  rouletteState.logs = [];
}

function chooseRouletteAction(actionKey) {
  if (!rouletteState.running || rouletteState.spinning) return;

  if (actionKey === "self") {
    consumeRouletteManipulationBlock(rouletteState.currentTeam);
    rouletteState.consecutivePasses = 0;
    spinRouletteFor(rouletteState.currentTeam, "직접 돌리기");
    return;
  }
  if (actionKey === "pass") {
    consumeRouletteManipulationBlock(rouletteState.currentTeam);
    const targetTeam = getOtherRouletteTeam(rouletteState.currentTeam);
    rouletteState.consecutivePasses += 1;
    rouletteState.consecutiveManipulations = 0;
    addRouletteTension(15);
    spinRouletteFor(targetTeam, "상대에게 넘기기");
    return;
  }
  if (actionKey === "removeReward") return manipulateRoulette("보상 제거", removeRouletteSegment("reward"), 16);
  if (actionKey === "removePenalty") return manipulateRoulette("벌칙 제거", removeRouletteSegment("penalty"), 12);
  if (actionKey === "addReward") return manipulateRoulette("보상 추가", addRouletteSegment("reward"), 14);
  if (actionKey === "addPenalty") return manipulateRoulette("벌칙 추가", addRouletteSegment("penalty"), 18);
}

function manipulateRoulette(label, result, tensionGain) {
  if (!result.ok) {
    setRouletteMessage("조작 불가", result.message);
    renderRoulette();
    return;
  }

  rouletteState.consecutiveManipulations += 1;
  rouletteState.consecutivePasses = 0;
  addRouletteTension(tensionGain);
  addRouletteLog(`${ROULETTE_LABELS[rouletteState.currentTeam]} ${label}: ${result.message}`);

  if (rouletteState.tension >= 100) {
    rouletteState.tension = 100;
    setRouletteMessage("긴장도 폭발", `${ROULETTE_LABELS[rouletteState.currentTeam]} 강제 룰렛`);
    triggerRouletteEventPopup("긴장도 폭발", `${ROULETTE_LABELS[rouletteState.currentTeam]} 강제 룰렛`, "warning");
    spinRouletteFor(rouletteState.currentTeam, "긴장도 100");
    return;
  }

  setRouletteMessage(label, result.message);
  advanceRouletteTurn();
}

function spinRouletteFor(targetTeam, reason) {
  rouletteState.spinning = true;
  rouletteState.consecutiveManipulations = 0;
  const pickedIndex = Math.floor(Math.random() * rouletteState.wheel.length);
  const segmentAngle = 360 / rouletteState.wheel.length;
  const segmentCenter = pickedIndex * segmentAngle + segmentAngle / 2;
  const targetModulo = normalizeRouletteDegrees(360 - segmentCenter);
  rouletteState.rotation += 1440 + normalizeRouletteDegrees(targetModulo - (rouletteState.rotation % 360));
  renderRoulette();

  window.setTimeout(() => {
    const visualIndex = getRoulettePointedIndex();
    const rawSegment = rouletteState.wheel[visualIndex];
    const segment = resolveRouletteSegment(rawSegment);
    rouletteState.spinning = false;
    rouletteState.tension = Math.max(0, rouletteState.tension - 28);
    applyRouletteSegment(targetTeam, segment);
    addRouletteLog(`${reason}: ${ROULETTE_LABELS[targetTeam]} ${segment.label}`);
    triggerRouletteEventPopup(
      rawSegment.type === "blind" ? `블라인드: ${segment.label}` : segment.label,
      getRouletteEffectMessage(targetTeam, segment),
      getRouletteSegmentTone(segment),
    );

    const winner = getRouletteWinner();
    if (winner) {
      rouletteState.running = false;
      setRouletteMessage("목표 달성", `${ROULETTE_LABELS[winner]} 승리!`);
      fireRouletteFanfare(`${ROULETTE_LABELS[winner]} 승리!!`);
      renderRoulette();
      return;
    }

    setRouletteMessage(segment.label, getRouletteEffectMessage(targetTeam, segment));
    advanceRouletteTurn();
  }, 950);
}

function applyRouletteSegment(teamKey, segment) {
  const otherTeam = getOtherRouletteTeam(teamKey);

  if (segment.type === "score") {
    rouletteState.scores[teamKey] = Math.max(0, rouletteState.scores[teamKey] + segment.value);
    return;
  }
  if (segment.type === "opponentScore") {
    rouletteState.scores[otherTeam] += segment.value;
    return;
  }
  if (segment.type === "shield") {
    addRouletteSegment("reward");
    return;
  }
  if (segment.type === "blockManipulation") {
    rouletteState.manipulationBlocks[teamKey] = Math.max(rouletteState.manipulationBlocks[teamKey], segment.value || 1);
    return;
  }
  if (segment.type === "skipNext") {
    rouletteState.currentTeam = otherTeam;
  }
}

function getRoulettePointedIndex() {
  const segmentAngle = 360 / rouletteState.wheel.length;
  const baseAngleAtPointer = normalizeRouletteDegrees(-rouletteState.rotation);
  return Math.min(rouletteState.wheel.length - 1, Math.floor(baseAngleAtPointer / segmentAngle));
}

function getRouletteEffectMessage(teamKey, segment) {
  const otherTeam = getOtherRouletteTeam(teamKey);

  if (segment.type === "score") {
    const direction = segment.value >= 0 ? "+" : "";
    return `${ROULETTE_LABELS[teamKey]}에게 ${direction}${segment.value}점 적용`;
  }
  if (segment.type === "opponentScore") {
    return `${ROULETTE_LABELS[otherTeam]}에게 +${segment.value}점 적용`;
  }
  if (segment.type === "shield") {
    return `${ROULETTE_LABELS[teamKey]}이 보상 칸을 하나 추가했습니다.`;
  }
  if (segment.type === "blockManipulation") {
    return `${ROULETTE_LABELS[teamKey]}의 다음 조작이 제한됩니다.`;
  }
  if (segment.type === "skipNext") {
    return `${ROULETTE_LABELS[teamKey]}의 턴 흐름이 바뀝니다.`;
  }
  return `${ROULETTE_LABELS[teamKey]}에게 결과가 적용됐습니다.`;
}

function getRouletteSegmentTone(segment) {
  if (segment.kind === "reward") return "good";
  if (segment.type === "score" && segment.value > 0) return "good";
  return "bad";
}

function resolveRouletteSegment(segment) {
  if (segment.type !== "blind") return segment;

  const pool = segment.kind === "reward" ? ROULETTE_REWARDS : ROULETTE_PENALTIES;
  return cloneRouletteSegment(pool[Math.floor(Math.random() * pool.length)]);
}

function advanceRouletteTurn() {
  rouletteState.currentTeam = getOtherRouletteTeam(rouletteState.currentTeam);
  renderRoulette();
}

function consumeRouletteManipulationBlock(teamKey) {
  if (rouletteState.manipulationBlocks[teamKey] > 0) {
    rouletteState.manipulationBlocks[teamKey] -= 1;
  }
}

function addRouletteSegment(kind) {
  if (rouletteState.wheel.length >= ROULETTE_MAX_SEGMENTS) {
    return { ok: false, message: "룰렛 칸이 이미 최대입니다." };
  }

  const pool = kind === "reward" ? ROULETTE_REWARDS : ROULETTE_PENALTIES;
  let segment = cloneRouletteSegment(pool[Math.floor(Math.random() * pool.length)]);
  if (rouletteState.tension >= 60 && Math.random() < 0.28) {
    segment = { label: "?", type: "blind", value: 0, kind };
  }
  rouletteState.wheel.push(segment);
  return { ok: true, message: `${segment.label} 칸 추가` };
}

function removeRouletteSegment(kind) {
  if (rouletteState.wheel.length <= ROULETTE_MIN_SEGMENTS) {
    return { ok: false, message: "룰렛 칸이 이미 최소입니다." };
  }

  const index = rouletteState.wheel.findIndex((segment) => segment.kind === kind);
  if (index < 0) {
    return { ok: false, message: kind === "reward" ? "제거할 보상이 없습니다." : "제거할 벌칙이 없습니다." };
  }

  const [removed] = rouletteState.wheel.splice(index, 1);
  return { ok: true, message: `${removed.label} 칸 제거` };
}

function renderRoulette() {
  renderRouletteWheel();
  renderRouletteStatus();
  renderRouletteActions();
  renderRouletteLog();
}

function renderRouletteWheel() {
  const colors = rouletteState.wheel.map((segment, index) => {
    const start = (index / rouletteState.wheel.length) * 100;
    const end = ((index + 1) / rouletteState.wheel.length) * 100;
    const color = segment.kind === "reward" ? "#50a88a" : "#e85d3f";
    const blindColor = segment.label === "?" ? "#1f2933" : color;
    return `${blindColor} ${start}% ${end}%`;
  });

  rouletteEls.wheel.style.background = `conic-gradient(${colors.join(", ")})`;
  rouletteEls.wheel.style.transform = `rotate(${rouletteState.rotation}deg)`;
  rouletteEls.wheel.innerHTML = "";

  rouletteState.wheel.forEach((segment, index) => {
    const item = document.createElement("span");
    item.textContent = segment.label;
    item.style.transform = `rotate(${(360 / rouletteState.wheel.length) * index + 360 / rouletteState.wheel.length / 2 - 90}deg)`;
    rouletteEls.wheel.append(item);
  });
}

function renderRouletteStatus() {
  const rewardCount = rouletteState.wheel.filter((segment) => segment.kind === "reward").length;
  const penaltyCount = rouletteState.wheel.length - rewardCount;

  rouletteEls.scoreOne.textContent = rouletteState.scores.teamOne;
  rouletteEls.scoreTwo.textContent = rouletteState.scores.teamTwo;
  rouletteEls.tension.textContent = rouletteState.tension;
  rouletteEls.wheelInfo.textContent = `보상 ${rewardCount}칸 / 벌칙 ${penaltyCount}칸 / 전체 ${rouletteState.wheel.length}칸`;
  const blockCount = rouletteState.manipulationBlocks[rouletteState.currentTeam];
  const blockText = blockCount > 0 ? ` / 조작 불가 ${blockCount}턴` : "";
  rouletteEls.limitInfo.textContent = `조작 연속 ${rouletteState.consecutiveManipulations} / 넘기기 연속 ${rouletteState.consecutivePasses}${blockText}`;

  rouletteEls.phase.textContent = rouletteState.running ? (rouletteState.spinning ? "SPIN" : "TURN") : "READY";
  rouletteEls.turn.textContent = rouletteState.running
    ? `${ROULETTE_LABELS[rouletteState.currentTeam]} 차례`
    : "경기 대기";
}

function renderRouletteActions() {
  rouletteEls.actions.innerHTML = "";
  const manipulationBlocked = rouletteState.manipulationBlocks[rouletteState.currentTeam] > 0;
  appendRouletteButton("내가 돌리기", "결과를 현재 팀이 받음", "self", false);
  appendRouletteButton("상대에게 넘기기", "상대 팀이 결과를 받음", "pass", rouletteState.consecutivePasses >= 2);
  appendRouletteButton("보상 제거", "좋은 칸 하나 제거", "removeReward", manipulationBlocked || rouletteState.consecutiveManipulations >= 2);
  appendRouletteButton("벌칙 제거", "나쁜 칸 하나 제거", "removePenalty", manipulationBlocked || rouletteState.consecutiveManipulations >= 2);
  appendRouletteButton("보상 추가", "좋은 칸 하나 추가", "addReward", manipulationBlocked || rouletteState.consecutiveManipulations >= 2);
  appendRouletteButton("벌칙 추가", "나쁜 칸 하나 추가", "addPenalty", manipulationBlocked || rouletteState.consecutiveManipulations >= 2);
}

function appendRouletteButton(label, description, actionKey, blocked) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "roulette-choice";
  button.disabled = !rouletteState.running || rouletteState.spinning || blocked;
  button.innerHTML = `<strong>${label}</strong><span>${description}</span>`;
  button.addEventListener("click", () => chooseRouletteAction(actionKey));
  rouletteEls.actions.append(button);
}

function renderRouletteLog() {
  rouletteEls.log.innerHTML = "";

  if (rouletteState.logs.length === 0) {
    const empty = document.createElement("b");
    empty.textContent = "아직 협상 기록 없음";
    rouletteEls.log.append(empty);
    return;
  }

  rouletteState.logs.forEach((entry) => {
    const item = document.createElement("b");
    item.textContent = entry;
    rouletteEls.log.append(item);
  });
}

function getRouletteWinner() {
  if (rouletteState.scores.teamOne >= ROULETTE_GOAL && rouletteState.scores.teamTwo >= ROULETTE_GOAL) {
    return rouletteState.scores.teamOne >= rouletteState.scores.teamTwo ? "teamOne" : "teamTwo";
  }
  if (rouletteState.scores.teamOne >= ROULETTE_GOAL) return "teamOne";
  if (rouletteState.scores.teamTwo >= ROULETTE_GOAL) return "teamTwo";
  return null;
}

function addRouletteTension(amount) {
  rouletteState.tension = Math.min(100, rouletteState.tension + amount);
}

function cloneRouletteSegment(segment) {
  return { ...segment };
}

function getOtherRouletteTeam(teamKey) {
  return teamKey === "teamOne" ? "teamTwo" : "teamOne";
}

function setRouletteMessage(label, message) {
  rouletteEls.resultBox.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = label;

  const messageEl = document.createElement("strong");
  messageEl.textContent = message;

  rouletteEls.resultBox.append(labelEl, messageEl);
}

function addRouletteLog(text) {
  rouletteState.logs.unshift(text);
  rouletteState.logs = rouletteState.logs.slice(0, 10);
  renderRouletteLog();
}

function randomRouletteInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function normalizeRouletteDegrees(degrees) {
  return ((degrees % 360) + 360) % 360;
}

function fireRouletteFanfare(message) {
  if (typeof triggerFanfare === "function") {
    triggerFanfare(message);
  }
}

function triggerRouletteEventPopup(title, message, tone = "event") {
  if (typeof triggerEventPopup === "function") {
    triggerEventPopup(title, message, tone);
  }
}

initRouletteGame();
