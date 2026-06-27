const diceState = {
  running: false,
  currentTeam: "teamOne",
  roundArrivals: {},
  logs: [],
  chanceChoices: {},
  teams: {
    teamOne: null,
    teamTwo: null,
  },
};

const diceEls = {};
const DICE_GOAL = 50;
const DICE_TEAMS = ["teamOne", "teamTwo"];
const DICE_LABELS = {
  teamOne: "1팀",
  teamTwo: "2팀",
};

function initDiceGame() {
  diceEls.homeView = document.querySelector("#homeView");
  diceEls.views = [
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
  diceEls.diceView = document.querySelector("#diceView");
  diceEls.open = document.querySelector("#openDice");
  diceEls.back = document.querySelector("#backHomeFromDice");
  diceEls.start = document.querySelector("#startDice");
  diceEls.reset = document.querySelector("#resetDice");
  diceEls.resultBox = document.querySelector("#diceResultBox");
  diceEls.phase = document.querySelector("#dicePhase");
  diceEls.turn = document.querySelector("#diceTurn");
  diceEls.hint = document.querySelector("#diceHint");
  diceEls.actions = document.querySelector("#diceActions");
  diceEls.log = document.querySelector("#diceLog");
  diceEls.teamOneLane = document.querySelector("#diceTeamOneLane");
  diceEls.teamTwoLane = document.querySelector("#diceTeamTwoLane");
  diceEls.teamOnePosition = document.querySelector("#diceTeamOnePosition");
  diceEls.teamTwoPosition = document.querySelector("#diceTeamTwoPosition");
  diceEls.teamOneToken = document.querySelector("#diceTeamOneToken");
  diceEls.teamTwoToken = document.querySelector("#diceTeamTwoToken");
  diceEls.teamOneStatus = document.querySelector("#diceTeamOneStatus");
  diceEls.teamTwoStatus = document.querySelector("#diceTeamTwoStatus");

  if (!diceEls.open) return;

  diceEls.open.addEventListener("click", showDiceView);
  diceEls.back.addEventListener("click", showDiceHome);
  diceEls.start.addEventListener("click", startDiceGame);
  diceEls.reset.addEventListener("click", resetDiceGame);
  resetDiceState();
  renderDice();
}

function showDiceView() {
  diceEls.homeView.classList.add("hidden");
  diceEls.views.forEach((view) => view?.classList.add("hidden"));
  diceEls.diceView.classList.remove("hidden");
  renderDice();
}

function showDiceHome() {
  diceState.running = false;
  diceEls.diceView.classList.add("hidden");
  diceEls.homeView.classList.remove("hidden");
  renderDice();
}

function startDiceGame() {
  resetDiceState();
  diceState.running = true;
  prepareDiceTurn();
  setDiceMessage("경기 시작", "1팀부터 주사위 전략을 선택합니다.");
  renderDice();
}

function resetDiceGame() {
  resetDiceState();
  setDiceMessage("준비 중", "새 경기를 누르면 1팀부터 시작합니다.");
  renderDice();
}

function resetDiceState() {
  diceState.running = false;
  diceState.currentTeam = "teamOne";
  diceState.roundArrivals = {};
  diceState.logs = [];
  diceState.chanceChoices = {};
  diceState.teams = {
    teamOne: createDiceTeam(),
    teamTwo: createDiceTeam(),
  };
}

function createDiceTeam() {
  return {
    position: 0,
    restTurns: 0,
    safeOnlyTurns: 0,
    shield: false,
  };
}

function prepareDiceTurn() {
  const team = diceState.teams[diceState.currentTeam];
  const opponent = diceState.teams[getOtherDiceTeam(diceState.currentTeam)];
  diceState.chanceChoices = {
    double: diceState.running && team.restTurns === 0 && Math.random() < 0.2,
    comeback: diceState.running && team.restTurns === 0 && opponent.position - team.position >= 8 && Math.random() < 0.25,
  };
}

function chooseDiceAction(actionKey) {
  if (!diceState.running) return;

  const teamKey = diceState.currentTeam;
  const team = diceState.teams[teamKey];

  if (team.restTurns > 0) {
    team.restTurns -= 1;
    addDiceLog(`${DICE_LABELS[teamKey]} 휴식 중, 남은 휴식 ${team.restTurns}턴`);
    setDiceMessage("휴식", `${DICE_LABELS[teamKey]}은 이번 턴을 쉽니다.`);
    finishDiceTurn();
    return;
  }

  if (team.safeOnlyTurns > 0 && actionKey !== "safe") {
    setDiceMessage("선택 불가", "이번 턴은 안전 굴림만 가능합니다.");
    renderDice();
    return;
  }

  const result = resolveDiceAction(teamKey, actionKey);
  addDiceLog(result.log);
  setDiceMessage(result.label, result.message);
  triggerDiceEventPopup(result.label, result.message, getDiceResultTone(result.label));
  finishDiceTurn();
}

function resolveDiceAction(teamKey, actionKey) {
  if (actionKey === "safe") return resolveSafeRoll(teamKey);
  if (actionKey === "risk") return resolveRiskRoll(teamKey);
  if (actionKey === "allin") return resolveAllInRoll(teamKey);
  if (actionKey === "guard") return resolveGuardRoll(teamKey);
  if (actionKey === "double") return resolveDoubleChance(teamKey);
  if (actionKey === "comeback") return resolveComebackChance(teamKey);
  return resolveSafeRoll(teamKey);
}

function resolveSafeRoll(teamKey) {
  const roll = randomDiceInt(1, 4);
  const team = diceState.teams[teamKey];
  if (team.safeOnlyTurns > 0) team.safeOnlyTurns -= 1;
  moveDiceTeam(teamKey, roll);
  return makeDiceResult("안전 굴림", teamKey, `주사위 ${roll}`, `${roll}칸 이동했습니다.`);
}

function resolveRiskRoll(teamKey) {
  const roll = randomDiceInt(1, 8);
  if (roll <= 2) {
    const penalty = applyDicePenalty(teamKey, { back: 4, safeOnly: 1 });
    return makeDiceResult("위험 실패", teamKey, `주사위 ${roll}`, penalty);
  }

  moveDiceTeam(teamKey, roll);
  return makeDiceResult("위험 굴림", teamKey, `주사위 ${roll}`, `${roll}칸 이동했습니다.`);
}

function resolveAllInRoll(teamKey) {
  const roll = randomDiceInt(1, 12);
  if (roll <= 4) {
    const penalty = applyDicePenalty(teamKey, { back: 6, rest: 1 });
    return makeDiceResult("올인 대실패", teamKey, `주사위 ${roll}`, penalty);
  }

  let move = roll;
  let extra = "";
  if (roll <= 8) {
    const penalty = applyDicePenalty(teamKey, { safeOnly: 1, noBack: true });
    extra = ` ${penalty}`;
  }
  if (roll === 12) {
    move += 5;
    extra = " 12가 나와 보너스 +5칸!";
  }

  moveDiceTeam(teamKey, move);
  return makeDiceResult("올인 굴림", teamKey, `주사위 ${roll}`, `${move}칸 이동했습니다.${extra}`);
}

function resolveGuardRoll(teamKey) {
  const roll = randomDiceInt(1, 3);
  diceState.teams[teamKey].shield = true;
  moveDiceTeam(teamKey, roll);
  return makeDiceResult("방어 굴림", teamKey, `주사위 ${roll}`, `${roll}칸 이동하고 다음 실패 패널티를 완화합니다.`);
}

function resolveDoubleChance(teamKey) {
  const first = randomDiceInt(1, 8);
  const second = randomDiceInt(1, 8);
  if (first === 1 || second === 1) {
    const penalty = applyDicePenalty(teamKey, { back: 4, safeOnly: 1 });
    triggerDiceEventPopup("더블 실패", `${first}, ${second} · ${penalty}`, "bad");
    return makeDiceResult("더블 실패", teamKey, `${first}, ${second}`, penalty);
  }

  const move = Math.max(first, second);
  moveDiceTeam(teamKey, move);
  triggerDiceEventPopup("더블 찬스", `${first}, ${second} · ${move}칸 이동`, "good");
  return makeDiceResult("더블 찬스", teamKey, `${first}, ${second}`, `높은 값 ${move}로 ${move}칸 이동했습니다.`);
}

function resolveComebackChance(teamKey) {
  const roll = randomDiceInt(1, 10);
  if (roll >= 6) {
    moveDiceTeam(teamKey, 10);
    triggerDiceEventPopup("역전 성공", `주사위 ${roll} · 10칸 이동`, "good");
    return makeDiceResult("역전 성공", teamKey, `주사위 ${roll}`, "10칸 이동했습니다.");
  }

  const penalty = applyDicePenalty(teamKey, { safeOnly: 1, noBack: true });
  triggerDiceEventPopup("역전 실패", `주사위 ${roll} · ${penalty}`, "bad");
  return makeDiceResult("역전 실패", teamKey, `주사위 ${roll}`, `이동하지 못했습니다. ${penalty}`);
}

function applyDicePenalty(teamKey, penalty) {
  const team = diceState.teams[teamKey];

  if (team.shield) {
    team.shield = false;
    if (penalty.back) {
      const reducedBack = Math.ceil(penalty.back / 2);
      team.position = Math.max(0, team.position - reducedBack);
      return `방어로 패널티 완화, ${reducedBack}칸 후퇴`;
    }
    return "방어로 패널티 무효";
  }

  const messages = [];
  if (penalty.back && !penalty.noBack) {
    team.position = Math.max(0, team.position - penalty.back);
    messages.push(`${penalty.back}칸 후퇴`);
  }
  if (penalty.rest) {
    team.restTurns = Math.max(team.restTurns, penalty.rest);
    messages.push(`${penalty.rest}턴 휴식`);
  }
  if (penalty.safeOnly) {
    team.safeOnlyTurns = Math.max(team.safeOnlyTurns, penalty.safeOnly);
    messages.push("다음 턴 안전만 가능");
  }

  return messages.join(" + ");
}

function moveDiceTeam(teamKey, amount) {
  const team = diceState.teams[teamKey];
  team.position += amount;
  if (team.position >= DICE_GOAL && !diceState.roundArrivals[teamKey]) {
    diceState.roundArrivals[teamKey] = team.position - DICE_GOAL;
  }
}

function finishDiceTurn() {
  if (diceState.currentTeam === "teamOne") {
    diceState.currentTeam = "teamTwo";
    prepareDiceTurn();
    renderDice();
    return;
  }

  const winner = getDiceWinnerAfterRound();
  if (winner) {
    diceState.running = false;
    setDiceMessage("도착", `${DICE_LABELS[winner]} 승리!`);
    fireDiceFanfare(`${DICE_LABELS[winner]} 승리!!`);
    renderDice();
    return;
  }

  diceState.roundArrivals = {};
  diceState.currentTeam = "teamOne";
  prepareDiceTurn();
  renderDice();
}

function getDiceWinnerAfterRound() {
  const oneArrived = diceState.teams.teamOne.position >= DICE_GOAL;
  const twoArrived = diceState.teams.teamTwo.position >= DICE_GOAL;

  if (oneArrived && twoArrived) {
    const oneOver = diceState.roundArrivals.teamOne ?? diceState.teams.teamOne.position - DICE_GOAL;
    const twoOver = diceState.roundArrivals.teamTwo ?? diceState.teams.teamTwo.position - DICE_GOAL;
    if (oneOver === twoOver) return "teamTwo";
    return oneOver > twoOver ? "teamOne" : "teamTwo";
  }
  if (oneArrived) return "teamOne";
  if (twoArrived) return "teamTwo";
  return null;
}

function renderDice() {
  renderDiceTeam("teamOne");
  renderDiceTeam("teamTwo");
  renderDiceActions();
  renderDiceLog();

  if (!diceState.running) {
    diceEls.phase.textContent = diceState.teams.teamOne.position || diceState.teams.teamTwo.position ? "RESULT" : "READY";
    diceEls.turn.textContent = diceState.teams.teamOne.position || diceState.teams.teamTwo.position ? "경기 종료" : "경기 대기";
    diceEls.hint.textContent = "목적지까지 50칸";
    return;
  }

  diceEls.phase.textContent = "TURN";
  diceEls.turn.textContent = `${DICE_LABELS[diceState.currentTeam]} 차례`;
  diceEls.hint.textContent = getDiceTurnHint(diceState.currentTeam);
}

function renderDiceTeam(teamKey) {
  const team = diceState.teams[teamKey];
  const percent = Math.min(100, (team.position / DICE_GOAL) * 100);
  const prefix = teamKey === "teamOne" ? "teamOne" : "teamTwo";

  diceEls[`${prefix}Position`].textContent = `${Math.min(team.position, DICE_GOAL)} / ${DICE_GOAL}`;
  diceEls[`${prefix}Token`].style.left = `${percent}%`;
  diceEls[`${prefix}Lane`].classList.toggle("active", diceState.running && diceState.currentTeam === teamKey);
  diceEls[`${prefix}Status`].textContent = getDiceTeamStatus(team);
}

function renderDiceActions() {
  diceEls.actions.innerHTML = "";
  const team = diceState.teams[diceState.currentTeam];

  if (diceState.running && team?.restTurns > 0) {
    appendDiceButton("휴식 진행", `남은 휴식 ${team.restTurns}턴`, "wait", false);
    return;
  }

  appendDiceButton("안전 굴림", "1~4칸 · 패널티 없음", "safe", false);
  appendDiceButton("위험 굴림", "1~8 · 1~2면 큰 손해", "risk", team?.safeOnlyTurns > 0);
  appendDiceButton("올인 굴림", "1~12 · 실패 시 후퇴/휴식", "allin", team?.safeOnlyTurns > 0);
  appendDiceButton("방어 굴림", "1~3칸 · 다음 실패 완화", "guard", team?.safeOnlyTurns > 0);

  if (diceState.chanceChoices.double) {
    appendDiceButton("더블 찬스", "2번 굴려 높은 값 · 1 나오면 실패", "double", team?.safeOnlyTurns > 0, true);
  }
  if (diceState.chanceChoices.comeback) {
    appendDiceButton("역전 찬스", "성공 시 10칸 · 실패 시 안전만", "comeback", team?.safeOnlyTurns > 0, true);
  }
}

function appendDiceButton(label, description, actionKey, disabled, special = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `dice-choice${special ? " special" : ""}`;
  button.disabled = !diceState.running || disabled;
  button.innerHTML = `<strong>${label}</strong><span>${description}</span>`;
  button.addEventListener("click", () => chooseDiceAction(actionKey));
  diceEls.actions.append(button);
}

function renderDiceLog() {
  diceEls.log.innerHTML = "";

  if (diceState.logs.length === 0) {
    const empty = document.createElement("b");
    empty.textContent = "아직 굴림 기록 없음";
    diceEls.log.append(empty);
    return;
  }

  diceState.logs.forEach((entry) => {
    const item = document.createElement("b");
    item.textContent = entry;
    diceEls.log.append(item);
  });
}

function getDiceTeamStatus(team) {
  if (team.position >= DICE_GOAL) return "도착";
  if (team.restTurns > 0) return `휴식 ${team.restTurns}턴`;
  if (team.safeOnlyTurns > 0) return "안전만 가능";
  if (team.shield) return "방어 준비";
  return "선택 가능";
}

function getDiceTurnHint(teamKey) {
  const team = diceState.teams[teamKey];
  if (team.restTurns > 0) return "휴식 중입니다. 휴식 진행을 누르면 턴이 넘어갑니다.";
  if (team.safeOnlyTurns > 0) return "이번 턴은 안전 굴림만 가능합니다.";
  if (team.shield) return "방어 효과가 남아 있습니다. 큰 선택을 걸 수 있습니다.";
  return "안전, 위험, 올인, 방어 중 하나를 선택하세요.";
}

function makeDiceResult(label, teamKey, rollText, message) {
  return {
    label,
    message: `${DICE_LABELS[teamKey]} ${message}`,
    log: `${DICE_LABELS[teamKey]} ${label}: ${rollText} · ${message}`,
  };
}

function setDiceMessage(label, message) {
  diceEls.resultBox.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = label;

  const messageEl = document.createElement("strong");
  messageEl.textContent = message;

  diceEls.resultBox.append(labelEl, messageEl);
}

function addDiceLog(text) {
  diceState.logs.unshift(text);
  diceState.logs = diceState.logs.slice(0, 10);
  renderDiceLog();
}

function getOtherDiceTeam(teamKey) {
  return teamKey === "teamOne" ? "teamTwo" : "teamOne";
}

function randomDiceInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function fireDiceFanfare(message) {
  if (typeof triggerFanfare === "function") {
    triggerFanfare(message);
  }
}

function triggerDiceEventPopup(title, message, tone = "event") {
  if (typeof triggerEventPopup === "function") {
    triggerEventPopup(title, message, tone);
  }
}

function getDiceResultTone(label) {
  if (label.includes("실패") || label.includes("대실패")) return "bad";
  if (label.includes("성공") || label.includes("찬스")) return "good";
  return "event";
}

initDiceGame();
