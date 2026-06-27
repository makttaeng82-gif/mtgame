const racingState = {
  running: false,
  currentTeam: "teamOne",
  restStopAvailable: false,
  roundArrivals: {},
  logs: [],
  teams: {
    teamOne: null,
    teamTwo: null,
  },
};

const racingEls = {};
const RACING_TOTAL_DISTANCE = 200;
const RACING_TEAMS = ["teamOne", "teamTwo"];
const RACING_LABELS = {
  teamOne: "1팀",
  teamTwo: "2팀",
};
const RACING_ACTIONS = {
  speed: {
    label: "과속",
    move: [28, 35],
    gauge: [28, 38],
    eventChance: 0.3,
    description: "소변게이지 급증 · 돌발이벤트 30%",
  },
  cruise: {
    label: "유지",
    move: [18, 25],
    gauge: [16, 24],
    eventChance: 0.2,
    description: "소변게이지 증가 · 돌발이벤트 20%",
  },
  slow: {
    label: "저속",
    move: [10, 16],
    gauge: [7, 13],
    eventChance: 0.1,
    description: "소변게이지 약간 증가 · 돌발이벤트 10%",
  },
};

function initRacingGame() {
  racingEls.homeView = document.querySelector("#homeView");
  racingEls.views = [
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
  racingEls.racingView = document.querySelector("#racingView");
  racingEls.open = document.querySelector("#openRacing");
  racingEls.back = document.querySelector("#backHomeFromRacing");
  racingEls.start = document.querySelector("#startRacing");
  racingEls.reset = document.querySelector("#resetRacing");
  racingEls.resultBox = document.querySelector("#racingResultBox");
  racingEls.phase = document.querySelector("#racingPhase");
  racingEls.turn = document.querySelector("#racingTurn");
  racingEls.hint = document.querySelector("#racingHint");
  racingEls.actions = document.querySelector("#racingActions");
  racingEls.log = document.querySelector("#racingLog");
  racingEls.teamOneLane = document.querySelector("#racingTeamOneLane");
  racingEls.teamTwoLane = document.querySelector("#racingTeamTwoLane");
  racingEls.teamOneDistance = document.querySelector("#racingTeamOneDistance");
  racingEls.teamTwoDistance = document.querySelector("#racingTeamTwoDistance");
  racingEls.teamOneCar = document.querySelector("#racingTeamOneCar");
  racingEls.teamTwoCar = document.querySelector("#racingTeamTwoCar");
  racingEls.teamOneGauge = document.querySelector("#racingTeamOneGauge");
  racingEls.teamTwoGauge = document.querySelector("#racingTeamTwoGauge");
  racingEls.teamOneGaugeText = document.querySelector("#racingTeamOneGaugeText");
  racingEls.teamTwoGaugeText = document.querySelector("#racingTeamTwoGaugeText");
  racingEls.teamOneStatus = document.querySelector("#racingTeamOneStatus");
  racingEls.teamTwoStatus = document.querySelector("#racingTeamTwoStatus");

  if (!racingEls.open) return;

  racingEls.open.addEventListener("click", showRacingView);
  racingEls.back.addEventListener("click", showRacingHome);
  racingEls.start.addEventListener("click", startRacingGame);
  racingEls.reset.addEventListener("click", resetRacingGame);
  resetRacingState();
  renderRacing();
}

function showRacingView() {
  racingEls.homeView.classList.add("hidden");
  racingEls.views.forEach((view) => view?.classList.add("hidden"));
  racingEls.racingView.classList.remove("hidden");
  renderRacing();
}

function showRacingHome() {
  racingState.running = false;
  racingEls.racingView.classList.add("hidden");
  racingEls.homeView.classList.remove("hidden");
  renderRacing();
}

function startRacingGame() {
  resetRacingState();
  racingState.running = true;
  prepareRacingTurn();
  setRacingMessage("경기 시작", "1팀 령카부터 선택합니다.");
  renderRacing();
}

function resetRacingGame() {
  resetRacingState();
  setRacingMessage("준비 중", "새 경기를 누르면 1팀부터 출발합니다.");
  renderRacing();
}

function resetRacingState() {
  racingState.running = false;
  racingState.currentTeam = "teamOne";
  racingState.restStopAvailable = false;
  racingState.roundArrivals = {};
  racingState.logs = [];
  racingState.teams = {
    teamOne: createRacingTeam("령카", "돼지"),
    teamTwo: createRacingTeam("쟁카", "난쟁이"),
  };
}

function createRacingTeam(car, driver) {
  return {
    car,
    driver,
    progress: 0,
    gauge: 0,
    restTurns: 0,
    lowOnlyTurns: 0,
    movePenalty: 0,
  };
}

function chooseRacingAction(actionKey) {
  if (!racingState.running) return;

  const teamKey = racingState.currentTeam;
  const team = racingState.teams[teamKey];

  if (team.restTurns > 0) {
    team.restTurns -= 1;
    addRacingLog(`${RACING_LABELS[teamKey]} 휴식 중, 남은 휴식 ${team.restTurns}턴`);
    setRacingMessage("휴식", `${RACING_LABELS[teamKey]}은 아직 움직일 수 없습니다.`);
    finishRacingTurn();
    return;
  }

  if (actionKey === "rest") {
    const restTurns = Math.random() < 0.5 ? 1 : 2;
    team.gauge = 0;
    team.restTurns = restTurns;
    const message = restTurns === 2 ? "휴게소에서 음식을 먹었다!" : "휴게소에서 잠깐 쉬었다!";
    addRacingLog(`${RACING_LABELS[teamKey]} ${message} ${restTurns}턴 휴식`);
    setRacingMessage("휴게소", `${RACING_LABELS[teamKey]} 소변게이지가 0이 되었습니다.`);
    finishRacingTurn();
    return;
  }

  const action = RACING_ACTIONS[actionKey];
  if (!action) return;
  if (team.lowOnlyTurns > 0 && actionKey !== "slow") {
    setRacingMessage("선택 불가", "타이어 공기압 경고로 이번 턴은 저속만 가능합니다.");
    renderRacing();
    return;
  }

  const result = resolveRacingDrive(teamKey, actionKey);
  addRacingLog(result.log);
  setRacingMessage(action.label, result.message);
  finishRacingTurn();
}

function prepareRacingTurn() {
  const team = racingState.teams[racingState.currentTeam];
  racingState.restStopAvailable = racingState.running && team.restTurns === 0 && Math.random() < 0.25;
}

function resolveRacingDrive(teamKey, actionKey) {
  const team = racingState.teams[teamKey];
  const action = RACING_ACTIONS[actionKey];
  let move = randomRacingInt(action.move[0], action.move[1]);
  let gaugeGain = randomRacingInt(action.gauge[0], action.gauge[1]);
  const event = Math.random() < action.eventChance ? getRacingEvent() : null;
  const eventTexts = [];

  if (team.movePenalty > 0) {
    move = Math.max(0, move - team.movePenalty);
    eventTexts.push(`정체 여파 -${team.movePenalty}km`);
    team.movePenalty = 0;
  }

  if (team.lowOnlyTurns > 0) {
    team.lowOnlyTurns -= 1;
  }

  if (event) {
    const eventResult = applyRacingEvent(team, move, gaugeGain, event);
    move = eventResult.move;
    gaugeGain = eventResult.gaugeGain;
    eventTexts.push(event.label);
  }

  team.progress += move;
  team.gauge += gaugeGain;

  if (team.progress >= RACING_TOTAL_DISTANCE && !racingState.roundArrivals[teamKey]) {
    racingState.roundArrivals[teamKey] = team.progress - RACING_TOTAL_DISTANCE;
  }

  if (team.gauge >= 100) {
    team.gauge = 0;
    team.restTurns = Math.max(team.restTurns, 3);
    eventTexts.push("소변게이지 100 도달, 3턴 휴식");
  }

  const eventText = eventTexts.length ? ` · ${eventTexts.join(" · ")}` : "";
  triggerRacingEventPopup(action.label, `${move}km 이동 · 게이지 +${gaugeGain}${eventText}`, eventTexts.length ? "warning" : "good");
  return {
    log: `${RACING_LABELS[teamKey]} ${action.label}: ${move}km 이동, 게이지 +${gaugeGain}${eventText}`,
    message: `${move}km 이동했습니다.${eventText}`,
  };
}

function applyRacingEvent(team, move, gaugeGain, event) {
  if (event.type === "police") {
    return { move: Math.max(0, move - 10), gaugeGain };
  }
  if (event.type === "traffic") {
    team.movePenalty = Math.max(team.movePenalty, 8);
    return { move, gaugeGain };
  }
  if (event.type === "rain") {
    return { move, gaugeGain: gaugeGain + 10 };
  }
  if (event.type === "tire") {
    team.lowOnlyTurns = Math.max(team.lowOnlyTurns, 1);
    return { move, gaugeGain };
  }
  if (event.type === "cutIn") {
    return { move: Math.max(0, move - randomRacingInt(6, 14)), gaugeGain };
  }
  if (event.type === "drowsy") {
    return { move: Math.max(0, move - 5), gaugeGain: gaugeGain + 5 };
  }
  if (event.type === "detour") {
    return { move: Math.max(0, move + randomRacingInt(-8, 10)), gaugeGain };
  }
  return { move, gaugeGain };
}

function getRacingEvent() {
  const events = [
    { type: "police", label: "경찰 단속" },
    { type: "traffic", label: "정체 구간" },
    { type: "rain", label: "비 오는 구간" },
    { type: "tire", label: "타이어 공기압 경고" },
    { type: "cutIn", label: "끼어들기 차량" },
    { type: "drowsy", label: "졸음 구간" },
    { type: "detour", label: "내비 우회" },
  ];
  return events[Math.floor(Math.random() * events.length)];
}

function getRacingEventPopupMessage(event) {
  const messages = {
    police: "이동 거리 -10km",
    traffic: "다음 턴 이동량 감소",
    rain: "소변게이지 +10",
    tire: "다음 턴 저속만 가능",
    cutIn: "이동 거리 일부 감소",
    drowsy: "이동 -5km · 게이지 +5",
    detour: "이동 거리 랜덤 변동",
  };
  return messages[event.type] || "주행 변수가 발생했습니다.";
}

function triggerRacingEventPopup(title, message, tone = "warning") {
  if (typeof triggerEventPopup === "function") {
    triggerEventPopup(title, message, tone);
  }
}

function finishRacingTurn() {
  if (racingState.currentTeam === "teamOne") {
    racingState.currentTeam = "teamTwo";
    prepareRacingTurn();
    renderRacing();
    return;
  }

  const winner = getRacingWinnerAfterRound();
  if (winner) {
    racingState.running = false;
    setRacingMessage("도착", `${RACING_LABELS[winner]} 승리!`);
    fireRacingFanfare(`${RACING_LABELS[winner]} 승리!!`);
    renderRacing();
    return;
  }

  racingState.roundArrivals = {};
  racingState.currentTeam = "teamOne";
  prepareRacingTurn();
  renderRacing();
}

function getRacingWinnerAfterRound() {
  const oneArrived = racingState.teams.teamOne.progress >= RACING_TOTAL_DISTANCE;
  const twoArrived = racingState.teams.teamTwo.progress >= RACING_TOTAL_DISTANCE;

  if (oneArrived && twoArrived) {
    const oneOver = racingState.roundArrivals.teamOne ?? racingState.teams.teamOne.progress - RACING_TOTAL_DISTANCE;
    const twoOver = racingState.roundArrivals.teamTwo ?? racingState.teams.teamTwo.progress - RACING_TOTAL_DISTANCE;
    if (oneOver === twoOver) return "teamTwo";
    return oneOver > twoOver ? "teamOne" : "teamTwo";
  }
  if (oneArrived) return "teamOne";
  if (twoArrived) return "teamTwo";
  return null;
}

function renderRacing() {
  renderRacingTeam("teamOne");
  renderRacingTeam("teamTwo");
  renderRacingActions();
  renderRacingLog();

  if (!racingState.running) {
    racingEls.phase.textContent = racingState.teams.teamOne.progress || racingState.teams.teamTwo.progress ? "RESULT" : "READY";
    racingEls.turn.textContent = racingState.teams.teamOne.progress || racingState.teams.teamTwo.progress ? "경기 종료" : "경기 대기";
    racingEls.hint.textContent = "목적지까지 200km";
    return;
  }

  racingEls.phase.textContent = "TURN";
  racingEls.turn.textContent = `${RACING_LABELS[racingState.currentTeam]} 차례`;
  racingEls.hint.textContent = getRacingTurnHint(racingState.currentTeam);
}

function renderRacingTeam(teamKey) {
  const team = racingState.teams[teamKey];
  const remaining = Math.max(0, RACING_TOTAL_DISTANCE - team.progress);
  const progressPercent = Math.min(100, (team.progress / RACING_TOTAL_DISTANCE) * 100);
  const gaugePercent = Math.min(100, team.gauge);
  const prefix = teamKey === "teamOne" ? "teamOne" : "teamTwo";

  racingEls[`${prefix}Distance`].textContent = `${remaining}km`;
  racingEls[`${prefix}Car`].style.left = `${progressPercent}%`;
  racingEls[`${prefix}Gauge`].style.width = `${gaugePercent}%`;
  racingEls[`${prefix}GaugeText`].textContent = `${team.gauge}`;
  racingEls[`${prefix}Lane`].classList.toggle("active", racingState.running && racingState.currentTeam === teamKey);
  racingEls[`${prefix}Status`].textContent = getRacingTeamStatus(team);
}

function renderRacingActions() {
  racingEls.actions.innerHTML = "";
  const team = racingState.teams[racingState.currentTeam];
  const showRestStop = racingState.restStopAvailable;

  if (racingState.running && team?.restTurns > 0) {
    const waitButton = document.createElement("button");
    waitButton.type = "button";
    waitButton.className = "racing-choice rest";
    waitButton.innerHTML = `<strong>휴식 진행</strong><span>남은 휴식 ${team.restTurns}턴</span>`;
    waitButton.addEventListener("click", () => chooseRacingAction("wait"));
    racingEls.actions.append(waitButton);
    return;
  }

  Object.entries(RACING_ACTIONS).forEach(([key, action]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "racing-choice";
    button.disabled = !racingState.running || (team?.lowOnlyTurns > 0 && key !== "slow") || team?.restTurns > 0;
    button.innerHTML = `<strong>${action.label}</strong><span>${action.description}</span>`;
    button.addEventListener("click", () => chooseRacingAction(key));
    racingEls.actions.append(button);
  });

  if (showRestStop) {
    const restButton = document.createElement("button");
    restButton.type = "button";
    restButton.className = "racing-choice rest";
    restButton.innerHTML = "<strong>휴게소</strong><span>소변게이지 0 · 1~2턴 휴식</span>";
    restButton.addEventListener("click", () => chooseRacingAction("rest"));
    racingEls.actions.append(restButton);
  }
}

function renderRacingLog() {
  racingEls.log.innerHTML = "";

  if (racingState.logs.length === 0) {
    const empty = document.createElement("b");
    empty.textContent = "아직 주행 기록 없음";
    racingEls.log.append(empty);
    return;
  }

  racingState.logs.forEach((entry) => {
    const item = document.createElement("b");
    item.textContent = entry;
    racingEls.log.append(item);
  });
}

function getRacingTeamStatus(team) {
  if (team.progress >= RACING_TOTAL_DISTANCE) return "도착";
  if (team.restTurns > 0) return `휴식 ${team.restTurns}턴`;
  if (team.lowOnlyTurns > 0) return "저속만 가능";
  if (team.movePenalty > 0) return "정체 여파";
  return "주행 가능";
}

function getRacingTurnHint(teamKey) {
  const team = racingState.teams[teamKey];
  if (team.restTurns > 0) return "휴식 중입니다. 아무 선택이나 누르면 턴이 넘어갑니다.";
  if (team.lowOnlyTurns > 0) return "타이어 공기압 경고로 저속만 선택 가능합니다.";
  return "과속, 유지, 저속 중 하나를 선택하세요.";
}

function setRacingMessage(label, message) {
  racingEls.resultBox.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = label;

  const messageEl = document.createElement("strong");
  messageEl.textContent = message;

  racingEls.resultBox.append(labelEl, messageEl);
}

function addRacingLog(text) {
  racingState.logs.unshift(text);
  racingState.logs = racingState.logs.slice(0, 10);
  renderRacingLog();
}

function randomRacingInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function fireRacingFanfare(message) {
  if (typeof triggerFanfare === "function") {
    triggerFanfare(message);
  }
}

initRacingGame();
