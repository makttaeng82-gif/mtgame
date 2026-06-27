const pigState = {
  running: false,
  currentTeam: "teamOne",
  fullness: 0,
  logs: [],
  lastEvent: "",
};

const pigEls = {};
const PIG_TARGET = 100;
const PIG_EVENT_CHANCE = 0.3;
const PIG_LABELS = {
  teamOne: "1팀",
  teamTwo: "2팀",
};
const PIG_FOODS = [
  { key: "hangjeong", label: "항정살 주기", range: [18, 25], description: "고위험 고보상" },
  { key: "gabeuri", label: "가브리살 주기", range: [14, 20], description: "강한 선택" },
  { key: "anchang", label: "안창살 주기", range: [10, 16], description: "중간 선택" },
  { key: "veggie", label: "야채볶음 주기", range: [5, 10], description: "후반 조절용" },
  { key: "feed", label: "사료 주기", range: [1, 6], description: "마무리용" },
];

function initPigGame() {
  pigEls.homeView = document.querySelector("#homeView");
  pigEls.views = [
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
  pigEls.pigView = document.querySelector("#pigView");
  pigEls.open = document.querySelector("#openPig");
  pigEls.back = document.querySelector("#backHomeFromPig");
  pigEls.start = document.querySelector("#startPig");
  pigEls.reset = document.querySelector("#resetPig");
  pigEls.resultBox = document.querySelector("#pigResultBox");
  pigEls.phase = document.querySelector("#pigPhase");
  pigEls.turn = document.querySelector("#pigTurn");
  pigEls.hint = document.querySelector("#pigHint");
  pigEls.area = document.querySelector("#pigArea");
  pigEls.character = document.querySelector("#pigCharacter");
  pigEls.fullnessText = document.querySelector("#pigFullnessText");
  pigEls.fullnessFill = document.querySelector("#pigFullnessFill");
  pigEls.actions = document.querySelector("#pigActions");
  pigEls.log = document.querySelector("#pigLog");

  if (!pigEls.open) return;

  pigEls.open.addEventListener("click", showPigView);
  pigEls.back.addEventListener("click", showPigHome);
  pigEls.start.addEventListener("click", startPigGame);
  pigEls.reset.addEventListener("click", resetPigGame);
  resetPigState();
  renderPig();
}

function showPigView() {
  pigEls.homeView.classList.add("hidden");
  pigEls.views.forEach((view) => view?.classList.add("hidden"));
  pigEls.pigView.classList.remove("hidden");
  renderPig();
}

function showPigHome() {
  pigState.running = false;
  pigEls.pigView.classList.add("hidden");
  pigEls.homeView.classList.remove("hidden");
  renderPig();
}

function startPigGame() {
  resetPigState();
  pigState.running = true;
  setPigMessage("경기 시작", "1팀부터 돼지에게 음식을 줍니다.");
  renderPig();
}

function resetPigGame() {
  resetPigState();
  setPigMessage("준비 중", "새 경기를 누르면 1팀부터 음식을 줍니다.");
  renderPig();
}

function resetPigState() {
  pigState.running = false;
  pigState.currentTeam = "teamOne";
  pigState.fullness = 0;
  pigState.logs = [];
  pigState.lastEvent = "";
}

function choosePigFood(food) {
  if (!pigState.running) return;

  const team = pigState.currentTeam;
  const baseGain = randomPigInt(food.range[0], food.range[1]);
  const result = applyPigEvent(baseGain);
  const beforeFullness = pigState.fullness;
  pigState.fullness = Math.max(0, pigState.fullness + result.gain + result.fullnessDelta);

  const eventText = result.eventLabel ? ` · ${result.eventLabel}` : "";
  const totalChange = result.gain + result.fullnessDelta;
  addPigLog(`${PIG_LABELS[team]} ${food.label}: +${result.gain}${eventText}`);
  triggerPigEventPopup(food.label, getPigResultPopupMessage(totalChange, result.eventLabel), getPigResultTone(beforeFullness, totalChange));

  if (pigState.fullness === PIG_TARGET) {
    pigState.running = false;
    setPigMessage("정확히 100", `${PIG_LABELS[team]} 승리!`);
    firePigFanfare(`${PIG_LABELS[team]} 승리!!`);
    renderPig();
    return;
  }

  if (pigState.fullness > PIG_TARGET) {
    const winner = getOtherPigTeam(team);
    pigState.running = false;
    setPigMessage("포만도 초과", `${PIG_LABELS[team]}이 초과시켜 ${PIG_LABELS[winner]} 승리!`);
    firePigFanfare(`${PIG_LABELS[winner]} 승리!!`);
    renderPig();
    return;
  }

  setPigMessage(food.label, `포만도 ${pigState.fullness}이 되었습니다.${eventText}`);
  pigState.currentTeam = getOtherPigTeam(team);
  renderPig();
}

function applyPigEvent(baseGain) {
  if (Math.random() >= PIG_EVENT_CHANCE) {
    return { gain: baseGain, fullnessDelta: 0, eventLabel: "" };
  }

  const events = [
    {
      label: "소화 완료",
      apply: () => ({ gain: baseGain, fullnessDelta: -randomPigInt(8, 15) }),
    },
    {
      label: "먹기 싫다며 거부",
      apply: () => ({ gain: 0, fullnessDelta: 0 }),
    },
    {
      label: "맛있다며 더 먹음",
      apply: () => ({ gain: Math.ceil(baseGain * 1.5), fullnessDelta: 0 }),
    },
    {
      label: "폭풍 흡입",
      apply: () => ({ gain: baseGain + 8, fullnessDelta: 0 }),
    },
    {
      label: "천천히 먹음",
      apply: () => ({ gain: Math.ceil(baseGain / 2), fullnessDelta: 0 }),
    },
    {
      label: "간식 발견",
      apply: () => ({ gain: baseGain, fullnessDelta: 5 }),
    },
    {
      label: "물 한 모금",
      apply: () => ({ gain: baseGain, fullnessDelta: -5 }),
    },
  ];
  const event = events[Math.floor(Math.random() * events.length)];
  return { ...event.apply(), eventLabel: event.label };
}

function renderPig() {
  renderPigStatus();
  renderPigActions();
  renderPigLog();
}

function renderPigStatus() {
  const cappedFullness = Math.min(PIG_TARGET, pigState.fullness);
  pigEls.fullnessText.textContent = `${pigState.fullness} / ${PIG_TARGET}`;
  pigEls.fullnessFill.style.width = `${cappedFullness}%`;
  pigEls.area.className = `pig-area ${getPigMoodClass()}`;
  pigEls.character.className = `pig-character ${getPigMoodClass()}`;

  if (!pigState.running) {
    pigEls.phase.textContent = pigState.fullness > 0 ? "RESULT" : "READY";
    pigEls.turn.textContent = pigState.fullness > 0 ? "경기 종료" : "경기 대기";
    pigEls.hint.textContent = "포만도 100을 정확히 맞추세요.";
    return;
  }

  pigEls.phase.textContent = "TURN";
  pigEls.turn.textContent = `${PIG_LABELS[pigState.currentTeam]} 차례`;
  pigEls.hint.textContent = getPigHint();
}

function renderPigActions() {
  pigEls.actions.innerHTML = "";

  PIG_FOODS.forEach((food) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pig-choice";
    button.disabled = !pigState.running;
    button.innerHTML = `<strong>${food.label}</strong><span>+${food.range[0]}~${food.range[1]} · ${food.description}</span>`;
    button.addEventListener("click", () => choosePigFood(food));
    pigEls.actions.append(button);
  });
}

function renderPigLog() {
  pigEls.log.innerHTML = "";

  if (pigState.logs.length === 0) {
    const empty = document.createElement("b");
    empty.textContent = "아직 급식 기록 없음";
    pigEls.log.append(empty);
    return;
  }

  pigState.logs.forEach((entry) => {
    const item = document.createElement("b");
    item.textContent = entry;
    pigEls.log.append(item);
  });
}

function getPigMoodClass() {
  if (pigState.fullness >= 95) return "critical";
  if (pigState.fullness >= 85) return "danger";
  if (pigState.fullness >= 70) return "full";
  if (pigState.fullness >= 40) return "happy";
  return "hungry";
}

function getPigHint() {
  if (pigState.fullness >= 95) return "사료도 위험합니다.";
  if (pigState.fullness >= 85) return "초과 위험 구간입니다.";
  if (pigState.fullness >= 70) return "고기류 선택은 위험합니다.";
  return "음식 하나를 선택하세요.";
}

function setPigMessage(label, message) {
  pigEls.resultBox.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = label;

  const messageEl = document.createElement("strong");
  messageEl.textContent = message;

  pigEls.resultBox.append(labelEl, messageEl);
}

function addPigLog(text) {
  pigState.logs.unshift(text);
  pigState.logs = pigState.logs.slice(0, 10);
  renderPigLog();
}

function getPigResultPopupMessage(totalChange, eventLabel) {
  const changeText =
    totalChange > 0 ? `포만도 ${totalChange} 상승` : totalChange < 0 ? `포만도 ${Math.abs(totalChange)} 감소` : "포만도 변화 없음";
  return eventLabel ? `${changeText} · ${eventLabel}` : changeText;
}

function getPigResultTone(beforeFullness, totalChange) {
  if (beforeFullness + totalChange > PIG_TARGET) return "bad";
  if (totalChange <= 0) return "warning";
  if (beforeFullness + totalChange >= 85) return "bad";
  return "good";
}

function triggerPigEventPopup(title, message, tone = "event") {
  if (typeof triggerEventPopup === "function") {
    triggerEventPopup(title, message, tone);
  }
}

function getOtherPigTeam(team) {
  return team === "teamOne" ? "teamTwo" : "teamOne";
}

function randomPigInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function firePigFanfare(message) {
  if (typeof triggerFanfare === "function") {
    triggerFanfare(message);
  }
}

initPigGame();
