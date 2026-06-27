const reactionState = {
  phase: "idle",
  records: [],
  greenAt: 0,
  greenTimer: null,
  fakeTimer: null,
  fakeEndTimer: null,
};

const reactionEls = {};

function initReactionGame() {
  reactionEls.homeView = document.querySelector("#homeView");
  reactionEls.views = [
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
  reactionEls.reactionView = document.querySelector("#reactionView");
  reactionEls.open = document.querySelector("#openReaction");
  reactionEls.back = document.querySelector("#backHomeFromReaction");
  reactionEls.start = document.querySelector("#startReaction");
  reactionEls.reset = document.querySelector("#resetReaction");
  reactionEls.resultBox = document.querySelector("#reactionResultBox");
  reactionEls.target = document.querySelector("#reactionTarget");
  reactionEls.status = document.querySelector("#reactionStatus");
  reactionEls.display = document.querySelector("#reactionDisplay");
  reactionEls.hint = document.querySelector("#reactionHint");
  reactionEls.records = document.querySelector("#reactionRecords");

  if (!reactionEls.open) return;

  reactionEls.open.addEventListener("click", showReactionView);
  reactionEls.back.addEventListener("click", showReactionHome);
  reactionEls.start.addEventListener("click", startReactionRound);
  reactionEls.reset.addEventListener("click", resetReactionRecords);
  document.addEventListener("keydown", handleReactionKeydown);
  renderReactionRecords();
}

function showReactionView() {
  reactionEls.homeView.classList.add("hidden");
  reactionEls.views.forEach((view) => view?.classList.add("hidden"));
  reactionEls.reactionView.classList.remove("hidden");
  setReactionIdle();
}

function showReactionHome() {
  clearReactionTimers();
  reactionEls.reactionView.classList.add("hidden");
  reactionEls.homeView.classList.remove("hidden");
  setReactionIdle();
}

function startReactionRound() {
  clearReactionTimers();
  reactionState.phase = "waiting";
  reactionState.greenAt = 0;
  setReactionTarget("waiting", "WAIT", "0 ms", "초록색이 될 때까지 기다리세요.");
  setReactionMessage("대기 중", "노란색은 페이크입니다. 초록색일 때만 누르세요.");

  const greenDelay = 1200 + Math.random() * 8800;
  const shouldFake = Math.random() < 0.55 && greenDelay > 2600;

  if (shouldFake) {
    const fakeDelay = 600 + Math.random() * Math.max(600, greenDelay - 1900);
    reactionState.fakeTimer = window.setTimeout(showReactionFake, fakeDelay);
  }

  reactionState.greenTimer = window.setTimeout(showReactionGreen, greenDelay);
}

function showReactionFake() {
  if (reactionState.phase !== "waiting") return;

  reactionState.phase = "fake";
  setReactionTarget("fake", "FAKE", "노랑", "아직 누르면 안 됩니다.");
  reactionState.fakeEndTimer = window.setTimeout(() => {
    if (reactionState.phase !== "fake") return;
    reactionState.phase = "waiting";
    setReactionTarget("waiting", "WAIT", "0 ms", "초록색이 될 때까지 기다리세요.");
  }, 420 + Math.random() * 760);
}

function showReactionGreen() {
  if (reactionState.phase !== "waiting" && reactionState.phase !== "fake") return;

  reactionState.phase = "ready";
  reactionState.greenAt = performance.now();
  setReactionTarget("ready", "GO", "NOW", "스페이스바를 누르세요!");
  setReactionMessage("지금!", "초록색입니다. 최대한 빠르게 누르세요.");
}

function handleReactionKeydown(event) {
  const activeTag = document.activeElement?.tagName;
  if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;
  if (!reactionEls.reactionView || reactionEls.reactionView.classList.contains("hidden")) return;
  if (event.code !== "Space") return;

  event.preventDefault();
  recordReaction();
}

function recordReaction() {
  if (reactionState.phase === "ready") {
    const result = Math.round(performance.now() - reactionState.greenAt);
    clearReactionTimers();
    reactionState.phase = "done";
    reactionState.records.unshift(result);
    reactionState.records = reactionState.records.slice(0, 6);
    setReactionTarget("done", "RESULT", `${result} ms`, "시작을 누르면 다시 도전합니다.");
    setReactionMessage("기록 완료", `${result}ms를 기록했어요.`);
    renderReactionRecords();
    return;
  }

  if (reactionState.phase === "waiting" || reactionState.phase === "fake") {
    clearReactionTimers();
    reactionState.phase = "fail";
    setReactionTarget("fail", "TOO SOON", "실패", "초록색이 되기 전에 눌렀어요.");
    setReactionMessage("실패", "초록색이 될 때까지 기다려야 합니다.");
  }
}

function resetReactionRecords() {
  clearReactionTimers();
  reactionState.records = [];
  setReactionIdle();
  renderReactionRecords();
}

function setReactionIdle() {
  if (reactionState.phase === "waiting" || reactionState.phase === "fake" || reactionState.phase === "ready") return;
  reactionState.phase = "idle";
  setReactionTarget("", "READY", "0 ms", "시작 버튼을 누르세요.");
  setReactionMessage("준비 중", "시작 버튼을 누르고 초록색을 기다리세요.");
  renderReactionRecords();
}

function clearReactionTimers() {
  [reactionState.greenTimer, reactionState.fakeTimer, reactionState.fakeEndTimer].forEach((timer) => {
    if (timer) window.clearTimeout(timer);
  });
  reactionState.greenTimer = null;
  reactionState.fakeTimer = null;
  reactionState.fakeEndTimer = null;
}

function setReactionTarget(mode, status, display, hint) {
  reactionEls.target.className = `reaction-target${mode ? ` ${mode}` : ""}`;
  reactionEls.status.textContent = status;
  reactionEls.display.textContent = display;
  reactionEls.hint.textContent = hint;
}

function setReactionMessage(label, message) {
  reactionEls.resultBox.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = label;

  const messageEl = document.createElement("strong");
  messageEl.textContent = message;

  reactionEls.resultBox.append(labelEl, messageEl);
}

function renderReactionRecords() {
  if (!reactionEls.records) return;

  reactionEls.records.innerHTML = "";
  const best = reactionState.records.length ? Math.min(...reactionState.records) : null;

  if (reactionState.records.length === 0) {
    const empty = document.createElement("div");
    empty.className = "reaction-record";
    empty.innerHTML = "<strong>기록 없음</strong><span>최대 6게임 저장</span>";
    reactionEls.records.append(empty);
    return;
  }

  reactionState.records.forEach((record, index) => {
    const item = document.createElement("div");
    item.className = `reaction-record${record === best ? " best" : ""}`;

    const title = document.createElement("strong");
    title.textContent = `${index + 1}게임`;

    const value = document.createElement("span");
    value.textContent = `${record} ms${record === best ? " · 최고" : ""}`;

    item.append(title, value);
    reactionEls.records.append(item);
  });
}

initReactionGame();
