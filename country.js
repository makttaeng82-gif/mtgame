const COUNTRY_MIN_DURATION_MS = 60000;
const COUNTRY_MAX_DURATION_MS = 180000;
const COUNTRY_DURATION_STEP_MS = 30000;

const COUNTRIES = [
  { name: "대한민국", code: "kr" },
  { name: "일본", code: "jp" },
  { name: "중국", code: "cn" },
  { name: "미국", code: "us" },
  { name: "캐나다", code: "ca" },
  { name: "멕시코", code: "mx" },
  { name: "브라질", code: "br" },
  { name: "아르헨티나", code: "ar" },
  { name: "칠레", code: "cl" },
  { name: "페루", code: "pe" },
  { name: "콜롬비아", code: "co" },
  { name: "영국", code: "gb" },
  { name: "프랑스", code: "fr" },
  { name: "독일", code: "de" },
  { name: "이탈리아", code: "it" },
  { name: "스페인", code: "es" },
  { name: "포르투갈", code: "pt" },
  { name: "네덜란드", code: "nl" },
  { name: "벨기에", code: "be" },
  { name: "스위스", code: "ch" },
  { name: "오스트리아", code: "at" },
  { name: "스웨덴", code: "se" },
  { name: "노르웨이", code: "no" },
  { name: "덴마크", code: "dk" },
  { name: "핀란드", code: "fi" },
  { name: "폴란드", code: "pl" },
  { name: "체코", code: "cz" },
  { name: "헝가리", code: "hu" },
  { name: "그리스", code: "gr" },
  { name: "튀르키예", code: "tr" },
  { name: "러시아", code: "ru" },
  { name: "우크라이나", code: "ua" },
  { name: "인도", code: "in" },
  { name: "인도네시아", code: "id" },
  { name: "베트남", code: "vn" },
  { name: "태국", code: "th" },
  { name: "캄보디아", code: "kh" },
  { name: "필리핀", code: "ph" },
  { name: "말레이시아", code: "my" },
  { name: "싱가포르", code: "sg" },
  { name: "몽골", code: "mn" },
  { name: "카자흐스탄", code: "kz" },
  { name: "네팔", code: "np" },
  { name: "스리랑카", code: "lk" },
  { name: "파키스탄", code: "pk" },
  { name: "방글라데시", code: "bd" },
  { name: "사우디아라비아", code: "sa" },
  { name: "아랍에미리트", code: "ae" },
  { name: "카타르", code: "qa" },
  { name: "이스라엘", code: "il" },
  { name: "이란", code: "ir" },
  { name: "이집트", code: "eg" },
  { name: "남아프리카공화국", code: "za" },
  { name: "모로코", code: "ma" },
  { name: "케냐", code: "ke" },
  { name: "나이지리아", code: "ng" },
  { name: "가나", code: "gh" },
  { name: "에티오피아", code: "et" },
  { name: "탄자니아", code: "tz" },
  { name: "호주", code: "au" },
  { name: "뉴질랜드", code: "nz" },
  { name: "피지", code: "fj" },
  { name: "파푸아뉴기니", code: "pg" },
  { name: "아일랜드", code: "ie" },
  { name: "아이슬란드", code: "is" },
  { name: "루마니아", code: "ro" },
  { name: "불가리아", code: "bg" },
  { name: "크로아티아", code: "hr" },
  { name: "세르비아", code: "rs" },
  { name: "슬로바키아", code: "sk" },
  { name: "슬로베니아", code: "si" },
  { name: "리투아니아", code: "lt" },
  { name: "라트비아", code: "lv" },
  { name: "에스토니아", code: "ee" },
  { name: "룩셈부르크", code: "lu" },
  { name: "몰타", code: "mt" },
  { name: "키프로스", code: "cy" },
  { name: "조지아", code: "ge" },
  { name: "아르메니아", code: "am" },
  { name: "아제르바이잔", code: "az" },
  { name: "우즈베키스탄", code: "uz" },
  { name: "키르기스스탄", code: "kg" },
  { name: "타지키스탄", code: "tj" },
  { name: "투르크메니스탄", code: "tm" },
  { name: "이라크", code: "iq" },
  { name: "요르단", code: "jo" },
  { name: "레바논", code: "lb" },
  { name: "쿠웨이트", code: "kw" },
  { name: "오만", code: "om" },
  { name: "바레인", code: "bh" },
  { name: "튀니지", code: "tn" },
  { name: "알제리", code: "dz" },
  { name: "우루과이", code: "uy" },
  { name: "파라과이", code: "py" },
  { name: "볼리비아", code: "bo" },
  { name: "에콰도르", code: "ec" },
  { name: "베네수엘라", code: "ve" },
  { name: "쿠바", code: "cu" },
  { name: "자메이카", code: "jm" },
  { name: "도미니카공화국", code: "do" },
];

const countryState = {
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

const countryEls = {};

function initCountryGame() {
  countryEls.homeView = document.querySelector("#homeView");
  countryEls.views = [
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
  countryEls.countryView = document.querySelector("#countryView");
  countryEls.open = document.querySelector("#openCountry");
  countryEls.back = document.querySelector("#backHomeFromCountry");
  countryEls.decreaseTime = document.querySelector("#decreaseCountryTime");
  countryEls.increaseTime = document.querySelector("#increaseCountryTime");
  countryEls.duration = document.querySelector("#countryDuration");
  countryEls.next = document.querySelector("#nextCountry");
  countryEls.shuffle = document.querySelector("#shuffleCountry");
  countryEls.reveal = document.querySelector("#revealCountry");
  countryEls.pass = document.querySelector("#passCountry");
  countryEls.skip = document.querySelector("#skipCountry");
  countryEls.resultBox = document.querySelector("#countryResultBox");
  countryEls.count = document.querySelector("#countryCount");
  countryEls.flag = document.querySelector("#countryFlag");
  countryEls.name = document.querySelector("#countryName");
  countryEls.hint = document.querySelector("#countryHint");
  countryEls.answerList = document.querySelector("#countryAnswerList");

  if (!countryEls.open) return;

  countryEls.open.addEventListener("click", showCountryView);
  countryEls.back.addEventListener("click", showCountryHome);
  countryEls.decreaseTime.addEventListener("click", () => setCountryDuration(countryState.durationMs - COUNTRY_DURATION_STEP_MS));
  countryEls.increaseTime.addEventListener("click", () => setCountryDuration(countryState.durationMs + COUNTRY_DURATION_STEP_MS));
  countryEls.next.addEventListener("click", nextCountry);
  countryEls.shuffle.addEventListener("click", resetCountryDeck);
  countryEls.reveal.addEventListener("click", revealCountryAnswer);
  countryEls.pass.addEventListener("click", passCountry);
  countryEls.skip.addEventListener("click", skipCountry);

  prepareCountryMatch();
  renderCountry();
}

function showCountryView() {
  countryEls.homeView.classList.add("hidden");
  countryEls.views.forEach((view) => view?.classList.add("hidden"));
  countryEls.countryView.classList.remove("hidden");
  renderCountry();
}

function showCountryHome() {
  stopCountryLoop();
  countryState.running = false;
  countryEls.countryView.classList.add("hidden");
  countryEls.homeView.classList.remove("hidden");
  renderCountry();
}

function resetCountryDeck() {
  stopCountryLoop();
  prepareCountryMatch();
  renderCountry();
  setCountryMessage("새 대결", "1라운드와 2라운드 국가를 50개씩 나눴습니다.");
}

function prepareCountryMatch() {
  const shuffled = shuffleCountry(COUNTRIES);
  countryState.roundDecks = [shuffled.slice(0, 50), shuffled.slice(50, 100)];
  countryState.deck = [];
  countryState.current = null;
  countryState.currentRound = 1;
  countryState.shownCount = 0;
  countryState.passCount = 0;
  countryState.skipCount = 0;
  countryState.history = [];
  countryState.roundHistories = [[], []];
  countryState.roundScores = [null, null];
  countryState.endedRound = 0;
  countryState.running = false;
  countryState.ended = false;
  countryState.matchEnded = false;
  countryState.answerVisible = false;
  countryState.startedAt = 0;
}

function setCountryDuration(nextDurationMs) {
  if (countryState.running) return;
  countryState.durationMs = Math.max(COUNTRY_MIN_DURATION_MS, Math.min(COUNTRY_MAX_DURATION_MS, nextDurationMs));
  renderCountry();
}

function nextCountry() {
  if (!countryState.running) {
    startCountryRound();
    return;
  }

  skipCountry();
}

function startCountryRound() {
  stopCountryLoop();
  if (countryState.matchEnded) prepareCountryMatch();
  if (countryState.roundDecks[0].length === 0 && countryState.roundDecks[1].length === 0) prepareCountryMatch();
  countryState.deck = [...countryState.roundDecks[countryState.currentRound - 1]];
  countryState.current = null;
  countryState.shownCount = 0;
  countryState.passCount = 0;
  countryState.skipCount = 0;
  countryState.history = [];
  countryState.running = true;
  countryState.ended = false;
  countryState.startedAt = performance.now();
  drawNextCountry();
  tickCountryTimer();
  setCountryMessage(`${countryState.currentRound}라운드 진행 중`, "국기를 보고 국가명을 맞히세요.");
}

function drawNextCountry() {
  if (countryState.deck.length === 0) {
    finishCountryRound();
    return;
  }

  countryState.current = countryState.deck.pop();
  countryState.answerVisible = false;
  countryState.shownCount += 1;
  renderCountry();
}

function revealCountryAnswer() {
  if (!countryState.running || !countryState.current) return;
  countryState.answerVisible = true;
  renderCountry();
}

function passCountry() {
  if (!countryState.running || !countryState.current) return;

  countryState.passCount += 1;
  countryState.history.push({ ...countryState.current, result: "정답" });
  countryState.current = null;
  drawNextCountry();
}

function skipCountry() {
  if (!countryState.running || !countryState.current) return;

  countryState.skipCount += 1;
  countryState.history.push({ ...countryState.current, result: "스킵" });
  countryState.current = null;
  drawNextCountry();
}

function stopCountryLoop() {
  if (countryState.animationFrame) cancelAnimationFrame(countryState.animationFrame);
  countryState.animationFrame = null;
}

function tickCountryTimer() {
  if (!countryState.running) return;

  const elapsed = performance.now() - countryState.startedAt;
  const remainingMs = Math.max(0, countryState.durationMs - elapsed);
  countryEls.count.textContent = `${countryState.currentRound}라운드 · ${formatCountryDuration(remainingMs)} · 정답 ${countryState.passCount} · 스킵 ${countryState.skipCount}`;

  if (remainingMs <= 0) {
    finishCountryRound();
    return;
  }

  countryState.animationFrame = requestAnimationFrame(tickCountryTimer);
}

function finishCountryRound() {
  stopCountryLoop();

  if (countryState.current) {
    countryState.history.push({ ...countryState.current, result: "미답" });
  }

  const roundIndex = countryState.currentRound - 1;
  countryState.roundHistories[roundIndex] = [...countryState.history];
  countryState.roundScores[roundIndex] = countryState.passCount;
  countryState.endedRound = countryState.currentRound;
  countryState.current = null;
  countryState.running = false;
  countryState.ended = true;

  if (countryState.currentRound === 2) {
    countryState.matchEnded = true;
  }

  renderCountry();
  if (countryState.matchEnded) {
    setCountryMessage("최종 결과", getCountryMatchResultText());
    fireCountryFanfare(getCountryWinnerPopupText());
    return;
  }

  setCountryMessage("1라운드 종료", `1라운드 ${countryState.passCount}개 정답. 다음은 2라운드입니다.`);
  fireCountryFanfare(`1라운드 ${countryState.passCount}개!`);
}

function renderCountry() {
  const durationText = formatCountryDuration(countryState.durationMs);
  countryEls.duration.textContent = durationText;
  countryEls.decreaseTime.disabled = countryState.running || countryState.durationMs <= COUNTRY_MIN_DURATION_MS;
  countryEls.increaseTime.disabled = countryState.running || countryState.durationMs >= COUNTRY_MAX_DURATION_MS;
  countryEls.reveal.disabled = !countryState.running || !countryState.current || countryState.answerVisible;
  countryEls.pass.disabled = !countryState.running || !countryState.current;
  countryEls.skip.disabled = !countryState.running || !countryState.current;
  countryEls.answerList.innerHTML = "";
  countryEls.answerList.classList.add("hidden");

  if (countryState.ended) {
    countryEls.next.textContent = countryState.matchEnded ? "새 대결 시작" : "2라운드 시작";
    countryEls.count.textContent = `${countryState.endedRound}라운드 종료 · 정답 ${countryState.passCount} · 스킵 ${countryState.skipCount}`;
    countryEls.flag.removeAttribute("src");
    countryEls.flag.alt = "";
    countryEls.name.textContent = countryState.matchEnded ? getCountryMatchResultText() : `${countryState.passCount}개`;
    countryEls.hint.textContent = "아래에서 이번 라운드의 정답을 확인하세요.";
    renderCountryAnswers();
    if (!countryState.matchEnded) countryState.currentRound = 2;
    return;
  }

  if (!countryState.current) {
    countryEls.next.textContent = `${countryState.currentRound}라운드 시작`;
    countryEls.count.textContent = `${durationText} · ${countryState.currentRound}라운드 대기 중`;
    countryEls.flag.removeAttribute("src");
    countryEls.flag.alt = "";
    countryEls.name.textContent = "준비";
    countryEls.hint.textContent = "정답은 라운드가 끝난 뒤에 공개됩니다.";
    setCountryMessage("제시어", `${countryState.currentRound}라운드 시작을 눌러 라운드를 시작하세요.`);
    return;
  }

  countryEls.next.textContent = "다음 문제";
  countryEls.count.textContent = `${durationText} · ${countryState.currentRound}라운드`;
  countryEls.flag.src = getCountryFlagUrl(countryState.current.code);
  countryEls.flag.alt = `${countryState.current.name} 국기`;
  countryEls.name.textContent = countryState.answerVisible ? countryState.current.name : "어느 나라?";
  countryEls.hint.textContent = countryState.answerVisible
    ? "진행자가 정답 여부를 판단하세요."
    : "정답확인을 누르면 국가명이 공개됩니다.";
}

function renderCountryAnswers() {
  countryEls.answerList.classList.remove("hidden");

  countryState.history.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "country-answer-row";

    const flag = document.createElement("img");
    flag.src = getCountryFlagUrl(item.code);
    flag.alt = `${item.name} 국기`;

    const title = document.createElement("strong");
    title.textContent = `${index + 1}. ${item.name} · ${item.result}`;

    row.append(flag, title);
    countryEls.answerList.append(row);
  });
}

function getCountryMatchResultText() {
  const first = countryState.roundScores[0] ?? 0;
  const second = countryState.roundScores[1] ?? 0;
  if (first === second) return `무승부! 1라운드 ${first}개, 2라운드 ${second}개`;
  return first > second ? `1라운드 승리! ${first}개 vs ${second}개` : `2라운드 승리! ${second}개 vs ${first}개`;
}

function getCountryWinnerPopupText() {
  const first = countryState.roundScores[0] ?? 0;
  const second = countryState.roundScores[1] ?? 0;
  if (first === second) return "무승부!";
  return first > second ? "1라운드 승리!" : "2라운드 승리!";
}

function setCountryMessage(label, message) {
  countryEls.resultBox.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = label;

  const messageEl = document.createElement("strong");
  messageEl.textContent = message;

  countryEls.resultBox.append(labelEl, messageEl);
}

function formatCountryDuration(durationMs) {
  const totalSeconds = Math.ceil(durationMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function getCountryFlagUrl(code) {
  return `https://flagcdn.com/w320/${code}.png`;
}

function shuffleCountry(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function fireCountryFanfare(message) {
  if (typeof triggerFanfare === "function") {
    triggerFanfare(message);
  }
}

initCountryGame();
