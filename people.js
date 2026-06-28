const PEOPLE_MIN_DURATION_MS = 60000;
const PEOPLE_MAX_DURATION_MS = 180000;
const PEOPLE_DURATION_STEP_MS = 30000;
const PEOPLE_MISSING_IMAGE = "./assets/people/missing.svg";

const PEOPLE_TEAM_LABELS = ["1팀", "2팀"];

const peopleState = {
  deck: [],
  roundDecks: [[], []],
  current: null,
  currentRound: 1,
  shownCount: 0,
  passCount: 0,
  skipCount: 0,
  history: [],
  roundHistories: [[], []],
  roundScores: [null, null],
  endedRound: 0,
  running: false,
  ended: false,
  matchEnded: false,
  answerVisible: false,
  startedAt: 0,
  durationMs: 180000,
  animationFrame: null,
};

const peopleEls = {};

function initPeopleGame() {
  peopleEls.homeView = document.querySelector("#homeView");
  peopleEls.views = [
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
    document.querySelector("#countryView"),
    document.querySelector("#proverbView"),
    document.querySelector("#peopleView"),
  ];
  peopleEls.peopleView = document.querySelector("#peopleView");
  peopleEls.open = document.querySelector("#openPeople");
  peopleEls.back = document.querySelector("#backHomeFromPeople");
  peopleEls.decreaseTime = document.querySelector("#decreasePeopleTime");
  peopleEls.increaseTime = document.querySelector("#increasePeopleTime");
  peopleEls.duration = document.querySelector("#peopleDuration");
  peopleEls.next = document.querySelector("#nextPeople");
  peopleEls.shuffle = document.querySelector("#shufflePeople");
  peopleEls.reveal = document.querySelector("#revealPeople");
  peopleEls.pass = document.querySelector("#passPeople");
  peopleEls.skip = document.querySelector("#skipPeople");
  peopleEls.resultBox = document.querySelector("#peopleResultBox");
  peopleEls.count = document.querySelector("#peopleCount");
  peopleEls.image = document.querySelector("#peopleImage");
  peopleEls.name = document.querySelector("#peopleName");
  peopleEls.hint = document.querySelector("#peopleHint");
  peopleEls.answerList = document.querySelector("#peopleAnswerList");

  if (!peopleEls.open) return;

  peopleEls.open.addEventListener("click", showPeopleView);
  peopleEls.back.addEventListener("click", showPeopleHome);
  peopleEls.decreaseTime.addEventListener("click", () => setPeopleDuration(peopleState.durationMs - PEOPLE_DURATION_STEP_MS));
  peopleEls.increaseTime.addEventListener("click", () => setPeopleDuration(peopleState.durationMs + PEOPLE_DURATION_STEP_MS));
  peopleEls.next.addEventListener("click", nextPeople);
  peopleEls.shuffle.addEventListener("click", resetPeopleDeck);
  peopleEls.reveal.addEventListener("click", revealPeopleAnswer);
  peopleEls.pass.addEventListener("click", passPeople);
  peopleEls.skip.addEventListener("click", skipPeople);
  peopleEls.image.addEventListener("error", () => {
    if (peopleEls.image.src.endsWith("/missing.svg")) return;
    peopleEls.image.src = PEOPLE_MISSING_IMAGE;
  });

  preparePeopleMatch();
  renderPeople();
}

function showPeopleView() {
  peopleEls.homeView.classList.add("hidden");
  peopleEls.views.forEach((view) => view?.classList.add("hidden"));
  peopleEls.peopleView.classList.remove("hidden");
  renderPeople();
}

function showPeopleHome() {
  stopPeopleLoop();
  peopleState.running = false;
  peopleEls.peopleView.classList.add("hidden");
  peopleEls.homeView.classList.remove("hidden");
  renderPeople();
}

function resetPeopleDeck() {
  stopPeopleLoop();
  preparePeopleMatch();
  renderPeople();
  setPeopleMessage("새 대결", "1팀과 2팀 문제를 150명씩 나눴습니다.");
}

function preparePeopleMatch() {
  const shuffled = shufflePeople(PEOPLE_QUIZ_ITEMS);
  peopleState.roundDecks = [shuffled.slice(0, 150), shuffled.slice(150, 300)];
  peopleState.deck = [];
  peopleState.current = null;
  peopleState.currentRound = 1;
  peopleState.shownCount = 0;
  peopleState.passCount = 0;
  peopleState.skipCount = 0;
  peopleState.history = [];
  peopleState.roundHistories = [[], []];
  peopleState.roundScores = [null, null];
  peopleState.endedRound = 0;
  peopleState.running = false;
  peopleState.ended = false;
  peopleState.matchEnded = false;
  peopleState.answerVisible = false;
  peopleState.startedAt = 0;
}

function setPeopleDuration(nextDurationMs) {
  if (peopleState.running) return;
  peopleState.durationMs = Math.max(PEOPLE_MIN_DURATION_MS, Math.min(PEOPLE_MAX_DURATION_MS, nextDurationMs));
  renderPeople();
}

function nextPeople() {
  if (!peopleState.running) {
    startPeopleRound();
    return;
  }

  skipPeople();
}

function startPeopleRound() {
  stopPeopleLoop();
  if (peopleState.matchEnded) preparePeopleMatch();
  peopleState.deck = [...peopleState.roundDecks[peopleState.currentRound - 1]];
  peopleState.current = null;
  peopleState.shownCount = 0;
  peopleState.passCount = 0;
  peopleState.skipCount = 0;
  peopleState.history = [];
  peopleState.running = true;
  peopleState.ended = false;
  peopleState.startedAt = performance.now();
  drawNextPeople();
  tickPeopleTimer();
  setPeopleMessage(`${getPeopleTeamLabel()} 진행 중`, "사진을 보고 인물 이름을 맞히세요.");
}

function drawNextPeople() {
  if (peopleState.deck.length === 0) {
    finishPeopleRound();
    return;
  }

  peopleState.current = peopleState.deck.pop();
  peopleState.answerVisible = false;
  peopleState.shownCount += 1;
  renderPeople();
}

function revealPeopleAnswer() {
  if (!peopleState.running || !peopleState.current) return;
  peopleState.answerVisible = true;
  renderPeople();
}

function passPeople() {
  if (!peopleState.running || !peopleState.current) return;

  peopleState.passCount += 1;
  peopleState.history.push({ ...peopleState.current, result: "정답" });
  peopleState.current = null;
  drawNextPeople();
}

function skipPeople() {
  if (!peopleState.running || !peopleState.current) return;

  peopleState.skipCount += 1;
  peopleState.history.push({ ...peopleState.current, result: "스킵" });
  peopleState.current = null;
  drawNextPeople();
}

function stopPeopleLoop() {
  if (peopleState.animationFrame) cancelAnimationFrame(peopleState.animationFrame);
  peopleState.animationFrame = null;
}

function tickPeopleTimer() {
  if (!peopleState.running) return;

  const elapsed = performance.now() - peopleState.startedAt;
  const remainingMs = Math.max(0, peopleState.durationMs - elapsed);
  peopleEls.count.textContent = `${getPeopleTeamLabel()} · ${formatPeopleDuration(remainingMs)} · 정답 ${peopleState.passCount} · 스킵 ${peopleState.skipCount}`;

  if (remainingMs <= 0) {
    finishPeopleRound();
    return;
  }

  peopleState.animationFrame = requestAnimationFrame(tickPeopleTimer);
}

function finishPeopleRound() {
  stopPeopleLoop();

  if (peopleState.current) {
    peopleState.history.push({ ...peopleState.current, result: "미답" });
  }

  const roundIndex = peopleState.currentRound - 1;
  peopleState.roundHistories[roundIndex] = [...peopleState.history];
  peopleState.roundScores[roundIndex] = peopleState.passCount;
  peopleState.endedRound = peopleState.currentRound;
  peopleState.current = null;
  peopleState.running = false;
  peopleState.ended = true;

  if (peopleState.currentRound === 2) {
    peopleState.matchEnded = true;
  }

  renderPeople();
  if (peopleState.matchEnded) {
    setPeopleMessage("최종 결과", getPeopleMatchResultText());
    firePeopleFanfare(getPeopleWinnerPopupText());
    return;
  }

  setPeopleMessage("1팀 종료", `1팀 ${peopleState.passCount}명 정답. 다음은 2팀입니다.`);
  firePeopleFanfare(`1팀 ${peopleState.passCount}명!`);
}

function renderPeople() {
  const durationText = formatPeopleDuration(peopleState.durationMs);
  peopleEls.duration.textContent = durationText;
  peopleEls.decreaseTime.disabled = peopleState.running || peopleState.durationMs <= PEOPLE_MIN_DURATION_MS;
  peopleEls.increaseTime.disabled = peopleState.running || peopleState.durationMs >= PEOPLE_MAX_DURATION_MS;
  peopleEls.reveal.disabled = !peopleState.running || !peopleState.current || peopleState.answerVisible;
  peopleEls.pass.disabled = !peopleState.running || !peopleState.current;
  peopleEls.skip.disabled = !peopleState.running || !peopleState.current;
  peopleEls.answerList.innerHTML = "";
  peopleEls.answerList.classList.add("hidden");

  if (peopleState.ended) {
    peopleEls.next.textContent = peopleState.matchEnded ? "새 대결 시작" : "2팀 시작";
    peopleEls.count.textContent = `${PEOPLE_TEAM_LABELS[peopleState.endedRound - 1]} 종료 · 정답 ${peopleState.passCount} · 스킵 ${peopleState.skipCount}`;
    peopleEls.image.src = PEOPLE_MISSING_IMAGE;
    peopleEls.name.textContent = peopleState.matchEnded ? getPeopleMatchResultText() : `${peopleState.passCount}명`;
    peopleEls.hint.textContent = "아래에서 이번 팀의 정답을 확인하세요.";
    renderPeopleAnswers();
    if (!peopleState.matchEnded) peopleState.currentRound = 2;
    return;
  }

  if (!peopleState.current) {
    peopleEls.next.textContent = `${getPeopleTeamLabel()} 시작`;
    peopleEls.count.textContent = `${durationText} · ${getPeopleTeamLabel()} 대기 중`;
    peopleEls.image.src = PEOPLE_MISSING_IMAGE;
    peopleEls.name.textContent = "준비";
    peopleEls.hint.textContent = "사진 파일이 없으면 대체 이미지가 표시됩니다.";
    setPeopleMessage("제시어", `${getPeopleTeamLabel()} 시작을 눌러 라운드를 시작하세요.`);
    return;
  }

  peopleEls.next.textContent = "다음 문제";
  peopleEls.count.textContent = `${durationText} · ${getPeopleTeamLabel()}`;
  peopleEls.image.src = peopleState.current.image;
  peopleEls.image.alt = peopleState.current.name;
  peopleEls.name.textContent = peopleState.answerVisible ? peopleState.current.name : "누구?";
  peopleEls.hint.textContent = peopleState.answerVisible
    ? `${getPeopleCategoryLabel(peopleState.current.category)} · 진행자가 정답 여부를 판단하세요.`
    : "정답확인을 누르면 인물 이름이 공개됩니다.";
}

function renderPeopleAnswers() {
  peopleEls.answerList.classList.remove("hidden");

  peopleState.history.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "people-answer-row";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;
    image.addEventListener("error", () => {
      image.src = PEOPLE_MISSING_IMAGE;
    });

    const title = document.createElement("strong");
    title.textContent = `${index + 1}. ${item.name} · ${getPeopleCategoryLabel(item.category)} · ${item.result}`;

    row.append(image, title);
    peopleEls.answerList.append(row);
  });
}

function getPeopleTeamLabel() {
  return PEOPLE_TEAM_LABELS[peopleState.currentRound - 1];
}

function getPeopleCategoryLabel(category) {
  return {
    scientist: "과학자",
    politician: "한국 정치인",
    character: "애니 캐릭터",
    celebrity: "한국 연예인",
  }[category];
}

function getPeopleMatchResultText() {
  const first = peopleState.roundScores[0] ?? 0;
  const second = peopleState.roundScores[1] ?? 0;
  if (first === second) return `무승부! 1팀 ${first}명, 2팀 ${second}명`;
  return first > second ? `1팀 승리! ${first}명 vs ${second}명` : `2팀 승리! ${second}명 vs ${first}명`;
}

function getPeopleWinnerPopupText() {
  const first = peopleState.roundScores[0] ?? 0;
  const second = peopleState.roundScores[1] ?? 0;
  if (first === second) return "무승부!";
  return first > second ? "1팀 승리!" : "2팀 승리!";
}

function setPeopleMessage(label, message) {
  peopleEls.resultBox.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = label;

  const messageEl = document.createElement("strong");
  messageEl.textContent = message;

  peopleEls.resultBox.append(labelEl, messageEl);
}

function formatPeopleDuration(durationMs) {
  const totalSeconds = Math.ceil(durationMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function shufflePeople(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function firePeopleFanfare(message) {
  if (typeof triggerFanfare === "function") {
    triggerFanfare(message);
  }
}

initPeopleGame();
