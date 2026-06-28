const MIN_PLAYERS = 2;
const MAX_PLAYERS = 6;
const ROWS = 10;
const TIMER_HIDE_BEFORE_SECONDS = 2;
const IDIOM_MIN_DURATION_MS = 60000;
const IDIOM_MAX_DURATION_MS = 180000;
const IDIOM_DURATION_STEP_MS = 30000;

const DEFAULT_NAMES = ["1번", "2번", "3번", "4번", "5번", "6번"];
const DEFAULT_RESULTS = ["당첨", "꽝", "꽝", "꽝", "꽝", "꽝"];
const WHEEL_COLORS = ["#e85d3f", "#50a88a", "#4a8ecf", "#f2b84b", "#8f63d6", "#2f9a9f"];
const IDIOMS = [
  { word: "일석이조", meaning: "한 가지 일로 두 가지 이익을 얻음" },
  { word: "사면초가", meaning: "주변이 모두 적이거나 도움받기 어려운 상황" },
  { word: "새옹지마", meaning: "좋고 나쁜 일이 어떻게 바뀔지 알 수 없음" },
  { word: "전화위복", meaning: "나쁜 일이 오히려 좋은 결과로 바뀜" },
  { word: "우왕좌왕", meaning: "이리저리 왔다 갔다 하며 갈피를 못 잡음" },
  { word: "금상첨화", meaning: "좋은 것에 더 좋은 것이 더해짐" },
  { word: "설상가상", meaning: "나쁜 일에 또 나쁜 일이 겹침" },
  { word: "작심삼일", meaning: "결심이 오래가지 못함" },
  { word: "자업자득", meaning: "자기가 한 일의 결과를 자기가 받음" },
  { word: "동문서답", meaning: "묻는 말과 전혀 다른 대답을 함" },
  { word: "오리무중", meaning: "상황을 전혀 알 수 없음" },
  { word: "이심전심", meaning: "말하지 않아도 마음이 통함" },
  { word: "고진감래", meaning: "고생 끝에 좋은 일이 옴" },
  { word: "청천벽력", meaning: "갑작스럽고 큰 충격을 주는 일" },
  { word: "십중팔구", meaning: "거의 대부분, 거의 확실함" },
  { word: "유비무환", meaning: "미리 준비하면 걱정할 일이 없음" },
  { word: "진퇴양난", meaning: "앞으로도 뒤로도 가기 어려운 상황" },
  { word: "막상막하", meaning: "실력이 비슷해서 우열을 가리기 어려움" },
  { word: "다다익선", meaning: "많으면 많을수록 좋음" },
  { word: "어부지리", meaning: "둘이 다투는 사이 제삼자가 이익을 얻음" },
  { word: "각골난망", meaning: "은혜를 마음 깊이 새겨 잊지 못함" },
  { word: "감언이설", meaning: "남을 꾀기 위한 달콤한 말" },
  { word: "갑론을박", meaning: "서로 자기주장을 내세우며 논쟁함" },
  { word: "견물생심", meaning: "물건을 보면 갖고 싶은 마음이 생김" },
  { word: "결자해지", meaning: "일을 저지른 사람이 직접 해결해야 함" },
  { word: "고군분투", meaning: "혼자 힘으로 어려움과 맞서 싸움" },
  { word: "고립무원", meaning: "외롭고 도움받을 곳이 없음" },
  { word: "과유불급", meaning: "지나친 것은 부족한 것과 같음" },
  { word: "괄목상대", meaning: "상대가 크게 발전해 새롭게 보임" },
  { word: "구사일생", meaning: "죽을 고비에서 겨우 살아남" },
  { word: "군계일학", meaning: "많은 사람 중 뛰어난 한 사람" },
  { word: "권선징악", meaning: "착한 일을 권하고 악한 일을 벌함" },
  { word: "금시초문", meaning: "지금 처음 듣는 이야기" },
  { word: "기고만장", meaning: "우쭐하여 몹시 거만함" },
  { word: "기상천외", meaning: "생각이 매우 기발하고 엉뚱함" },
  { word: "난형난제", meaning: "누가 더 나은지 가리기 어려움" },
  { word: "내우외환", meaning: "안팎으로 어려움이 겹침" },
  { word: "노심초사", meaning: "몹시 마음을 졸이며 걱정함" },
  { word: "다사다난", meaning: "일도 많고 어려움도 많음" },
  { word: "대기만성", meaning: "큰 인물은 늦게 이루어짐" },
  { word: "동고동락", meaning: "괴로움과 즐거움을 함께함" },
  { word: "마이동풍", meaning: "남의 말을 귀담아듣지 않음" },
  { word: "만사형통", meaning: "모든 일이 뜻대로 잘됨" },
  { word: "명불허전", meaning: "명성이 헛되지 않음" },
  { word: "무용지물", meaning: "쓸모없는 물건이나 사람" },
  { word: "문전성시", meaning: "찾아오는 사람이 매우 많음" },
  { word: "미사여구", meaning: "아름답게 꾸민 말" },
  { word: "박장대소", meaning: "손뼉을 치며 크게 웃음" },
  { word: "반신반의", meaning: "반은 믿고 반은 의심함" },
  { word: "백발백중", meaning: "쏘거나 예상한 것이 모두 맞음" },
  { word: "백전백승", meaning: "싸울 때마다 이김" },
  { word: "부전자전", meaning: "아들의 성격이나 행동이 아버지를 닮음" },
  { word: "불철주야", meaning: "밤낮을 가리지 않음" },
  { word: "비일비재", meaning: "흔하게 자주 있음" },
  { word: "사필귀정", meaning: "모든 일은 결국 바른길로 돌아감" },
  { word: "산전수전", meaning: "세상의 온갖 고생을 겪음" },
  { word: "삼고초려", meaning: "인재를 얻기 위해 정성을 다함" },
  { word: "상부상조", meaning: "서로 돕고 도움" },
  { word: "선견지명", meaning: "앞일을 미리 내다보는 지혜" },
  { word: "속수무책", meaning: "손쓸 방법이 없음" },
  { word: "수수방관", meaning: "간섭하지 않고 보고만 있음" },
  { word: "시기상조", meaning: "아직 때가 이름" },
  { word: "시시비비", meaning: "옳고 그름을 따짐" },
  { word: "심기일전", meaning: "마음을 새롭게 다잡음" },
  { word: "아비규환", meaning: "몹시 혼란스럽고 끔찍한 상황" },
  { word: "안하무인", meaning: "남을 업신여기고 거만함" },
  { word: "약방감초", meaning: "어디에나 빠지지 않고 끼는 사람이나 것" },
  { word: "양자택일", meaning: "둘 중 하나를 선택함" },
  { word: "언중유골", meaning: "말 속에 뼈가 있음" },
  { word: "역지사지", meaning: "상대의 처지에서 생각함" },
  { word: "오매불망", meaning: "자나 깨나 잊지 못함" },
  { word: "오합지졸", meaning: "질서 없이 모인 무리" },
  { word: "와신상담", meaning: "원한을 잊지 않고 고생을 견딤" },
  { word: "외유내강", meaning: "겉은 부드럽지만 속은 강함" },
  { word: "용두사미", meaning: "시작은 거창하지만 끝은 보잘것없음" },
  { word: "우유부단", meaning: "망설이기만 하고 결단력이 없음" },
  { word: "유구무언", meaning: "변명할 말이 없음" },
  { word: "유명무실", meaning: "이름만 있고 실속은 없음" },
  { word: "이구동성", meaning: "여러 사람이 같은 말을 함" },
  { word: "일거양득", meaning: "한 가지 일로 두 가지 이득을 얻음" },
  { word: "일사천리", meaning: "일이 거침없이 빠르게 진행됨" },
  { word: "일취월장", meaning: "날마다 달마다 발전함" },
  { word: "임기응변", meaning: "그때그때 상황에 맞게 대처함" },
  { word: "자승자박", meaning: "자기가 한 말이나 행동에 자기가 얽매임" },
  { word: "장유유서", meaning: "어른과 아이 사이에는 차례와 질서가 있음" },
  { word: "적반하장", meaning: "잘못한 사람이 도리어 큰소리침" },
  { word: "전전긍긍", meaning: "매우 두려워하며 조심함" },
  { word: "절차탁마", meaning: "학문이나 인격을 갈고닦음" },
  { word: "점입가경", meaning: "갈수록 더 재미있거나 심해짐" },
  { word: "조삼모사", meaning: "간사한 꾀로 남을 속임" },
  { word: "좌충우돌", meaning: "이리저리 부딪치며 행동함" },
  { word: "주객전도", meaning: "주인과 손님, 중심과 부차적인 것이 뒤바뀜" },
  { word: "지피지기", meaning: "상대와 자신을 잘 앎" },
  { word: "천고마비", meaning: "하늘은 높고 말이 살찌는 가을" },
  { word: "천신만고", meaning: "온갖 고생을 다 함" },
  { word: "청출어람", meaning: "제자가 스승보다 나음" },
  { word: "초지일관", meaning: "처음 뜻을 끝까지 밀고 나감" },
  { word: "타산지석", meaning: "남의 잘못도 자신의 교훈이 될 수 있음" },
  { word: "토사구팽", meaning: "필요할 때 쓰고 쓸모없어지면 버림" },
  { word: "파란만장", meaning: "삶이나 일이 변화와 어려움이 많음" },
];

const ladderState = {
  count: 6,
  names: [...DEFAULT_NAMES],
  results: [...DEFAULT_RESULTS],
  assignedResults: [],
  bars: [],
  endpoints: [],
  revealed: [],
  activeIndex: null,
  animationPath: [],
  animationProgress: 0,
  animationFrame: null,
  gameReady: false,
};

const wheelState = {
  count: 6,
  names: [...DEFAULT_NAMES],
  results: [...DEFAULT_RESULTS],
  selectedIndex: null,
  selectedResult: "",
  rotation: 0,
  animationFrame: null,
  spinning: false,
};

const timerState = {
  count: 2,
  names: DEFAULT_NAMES.slice(0, 2),
  targetSeconds: 5,
  currentIndex: 0,
  records: [],
  running: false,
  startedAt: 0,
  animationFrame: null,
  finished: false,
};

const idiomState = {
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
  startedAt: 0,
  durationMs: 180000,
  animationFrame: null,
};

const homeViewEl = document.querySelector("#homeView");
const homeGameCards = [...document.querySelectorAll(".game-card.active-game")];
const homePaginationEl = document.querySelector("#homePagination");
const prevGamePageEl = document.querySelector("#prevGamePage");
const nextGamePageEl = document.querySelector("#nextGamePage");
const gamePageInfoEl = document.querySelector("#gamePageInfo");
const ladderViewEl = document.querySelector("#ladderView");
const wheelViewEl = document.querySelector("#wheelView");
const timerViewEl = document.querySelector("#timerView");
const idiomViewEl = document.querySelector("#idiomView");
const countryViewEl = document.querySelector("#countryView");
const proverbViewEl = document.querySelector("#proverbView");
const peopleViewEl = document.querySelector("#peopleView");

const playersEl = document.querySelector("#players");
const resultsEl = document.querySelector("#results");
const playerCountEl = document.querySelector("#playerCount");
const resultBoxEl = document.querySelector("#resultBox");
const topSelectorsEl = document.querySelector("#topSelectors");
const bottomResultsEl = document.querySelector("#bottomResults");
const ladderCanvas = document.querySelector("#ladderCanvas");
const ladderCtx = ladderCanvas.getContext("2d");

const wheelPlayersEl = document.querySelector("#wheelPlayers");
const wheelResultsEl = document.querySelector("#wheelResults");
const wheelPlayerCountEl = document.querySelector("#wheelPlayerCount");
const wheelResultBoxEl = document.querySelector("#wheelResultBox");
const wheelCanvas = document.querySelector("#wheelCanvas");
const wheelCtx = wheelCanvas.getContext("2d");

const timerPlayersEl = document.querySelector("#timerPlayers");
const timerPlayerCountEl = document.querySelector("#timerPlayerCount");
const targetTimeEl = document.querySelector("#targetTime");
const timerResultBoxEl = document.querySelector("#timerResultBox");
const timerTurnLabelEl = document.querySelector("#timerTurnLabel");
const timerDisplayEl = document.querySelector("#timerDisplay");
const timerHintEl = document.querySelector("#timerHint");
const timerRecordsEl = document.querySelector("#timerRecords");

const idiomResultBoxEl = document.querySelector("#idiomResultBox");
const idiomDurationEl = document.querySelector("#idiomDuration");
const decreaseIdiomTimeEl = document.querySelector("#decreaseIdiomTime");
const increaseIdiomTimeEl = document.querySelector("#increaseIdiomTime");
const idiomCountEl = document.querySelector("#idiomCount");
const idiomWordEl = document.querySelector("#idiomWord");
const idiomMeaningEl = document.querySelector("#idiomMeaning");
const idiomMeaningListEl = document.querySelector("#idiomMeaningList");
const HOME_PAGE_SIZE = 8;
let homeGamePage = 0;

const fireworksEl = document.createElement("div");
fireworksEl.className = "fireworks";
const fanfarePopupEl = document.createElement("div");
fanfarePopupEl.className = "fanfare-popup";
const eventPopupEl = document.createElement("div");
eventPopupEl.className = "event-popup";
document.body.append(fireworksEl);
document.body.append(fanfarePopupEl);
document.body.append(eventPopupEl);

document.querySelector("#openLadder").addEventListener("click", showLadder);
document.querySelector("#openWheel").addEventListener("click", showWheel);
document.querySelector("#openTimer").addEventListener("click", showTimer);
document.querySelector("#openIdiom").addEventListener("click", showIdiom);
prevGamePageEl.addEventListener("click", () => setHomeGamePage(homeGamePage - 1));
nextGamePageEl.addEventListener("click", () => setHomeGamePage(homeGamePage + 1));
document.querySelector("#backHomeFromLadder").addEventListener("click", showHome);
document.querySelector("#backHomeFromWheel").addEventListener("click", showHome);
document.querySelector("#backHomeFromTimer").addEventListener("click", showHome);
document.querySelector("#backHomeFromIdiom").addEventListener("click", showHome);

document.querySelector("#decreaseCount").addEventListener("click", () => setLadderCount(ladderState.count - 1));
document.querySelector("#increaseCount").addEventListener("click", () => setLadderCount(ladderState.count + 1));
document.querySelector("#startGame").addEventListener("click", startLadder);
document.querySelector("#revealAll").addEventListener("click", revealAllLadder);

document.querySelector("#decreaseWheelCount").addEventListener("click", () => setWheelCount(wheelState.count - 1));
document.querySelector("#increaseWheelCount").addEventListener("click", () => setWheelCount(wheelState.count + 1));
document.querySelector("#spinWheel").addEventListener("click", spinWheel);
document.querySelector("#resetWheel").addEventListener("click", resetWheel);

document.querySelector("#decreaseTimerCount").addEventListener("click", () => setTimerCount(timerState.count - 1));
document.querySelector("#increaseTimerCount").addEventListener("click", () => setTimerCount(timerState.count + 1));
document.querySelector("#decreaseTargetTime").addEventListener("click", () => setTargetTime(timerState.targetSeconds - 1));
document.querySelector("#increaseTargetTime").addEventListener("click", () => setTargetTime(timerState.targetSeconds + 1));
document.querySelector("#startTimerGame").addEventListener("click", startTimerGame);
document.querySelector("#resetTimerGame").addEventListener("click", resetTimerGame);

document.querySelector("#nextIdiom").addEventListener("click", nextIdiom);
document.querySelector("#shuffleIdiom").addEventListener("click", resetIdiomDeck);
document.querySelector("#decreaseIdiomTime").addEventListener("click", () => setIdiomDuration(idiomState.durationMs - IDIOM_DURATION_STEP_MS));
document.querySelector("#increaseIdiomTime").addEventListener("click", () => setIdiomDuration(idiomState.durationMs + IDIOM_DURATION_STEP_MS));
document.querySelector("#passIdiom").addEventListener("click", passIdiom);
document.querySelector("#skipIdiom").addEventListener("click", skipIdiom);

function showHome() {
  stopLadderAnimation();
  stopWheelAnimation();
  stopTimerLoop();
  stopIdiomLoop();
  idiomState.running = false;
  ladderViewEl.classList.add("hidden");
  wheelViewEl.classList.add("hidden");
  timerViewEl.classList.add("hidden");
  idiomViewEl.classList.add("hidden");
  countryViewEl?.classList.add("hidden");
  proverbViewEl?.classList.add("hidden");
  peopleViewEl?.classList.add("hidden");
  homeViewEl.classList.remove("hidden");
  renderHomeGamePage();
}

function showLadder() {
  homeViewEl.classList.add("hidden");
  wheelViewEl.classList.add("hidden");
  timerViewEl.classList.add("hidden");
  idiomViewEl.classList.add("hidden");
  countryViewEl?.classList.add("hidden");
  proverbViewEl?.classList.add("hidden");
  peopleViewEl?.classList.add("hidden");
  ladderViewEl.classList.remove("hidden");
  renderLadder();
}

function showWheel() {
  homeViewEl.classList.add("hidden");
  ladderViewEl.classList.add("hidden");
  timerViewEl.classList.add("hidden");
  idiomViewEl.classList.add("hidden");
  countryViewEl?.classList.add("hidden");
  proverbViewEl?.classList.add("hidden");
  peopleViewEl?.classList.add("hidden");
  wheelViewEl.classList.remove("hidden");
  renderWheel();
}

function showTimer() {
  homeViewEl.classList.add("hidden");
  ladderViewEl.classList.add("hidden");
  wheelViewEl.classList.add("hidden");
  idiomViewEl.classList.add("hidden");
  countryViewEl?.classList.add("hidden");
  proverbViewEl?.classList.add("hidden");
  peopleViewEl?.classList.add("hidden");
  timerViewEl.classList.remove("hidden");
  renderTimer();
}

function showIdiom() {
  homeViewEl.classList.add("hidden");
  ladderViewEl.classList.add("hidden");
  wheelViewEl.classList.add("hidden");
  timerViewEl.classList.add("hidden");
  countryViewEl?.classList.add("hidden");
  proverbViewEl?.classList.add("hidden");
  peopleViewEl?.classList.add("hidden");
  idiomViewEl.classList.remove("hidden");
  renderIdiom();
}

function setHomeGamePage(nextPage) {
  const pageCount = getHomeGamePageCount();
  homeGamePage = Math.min(Math.max(nextPage, 0), pageCount - 1);
  renderHomeGamePage();
}

function getHomeGamePageCount() {
  return Math.max(1, Math.ceil(homeGameCards.length / HOME_PAGE_SIZE));
}

function renderHomeGamePage() {
  const pageCount = getHomeGamePageCount();
  homeGamePage = Math.min(homeGamePage, pageCount - 1);
  const start = homeGamePage * HOME_PAGE_SIZE;
  const end = start + HOME_PAGE_SIZE;

  homeGameCards.forEach((card, index) => {
    card.classList.toggle("hidden", index < start || index >= end);
  });

  homePaginationEl.classList.toggle("hidden", pageCount <= 1);
  gamePageInfoEl.textContent = `${homeGamePage + 1} / ${pageCount}`;
  prevGamePageEl.disabled = homeGamePage === 0;
  nextGamePageEl.disabled = homeGamePage === pageCount - 1;
}

function clampCount(count) {
  return Math.max(MIN_PLAYERS, Math.min(MAX_PLAYERS, count));
}

function resizeList(list, count, fallback) {
  return Array.from({ length: count }, (_, index) => list[index] || fallback(index));
}

function getDisplayName(gameState, index) {
  return (gameState.names[index] || "").trimEnd() || `${index + 1}번`;
}

function isWinningResult(result) {
  return (result || "").trim().includes("당첨");
}

function getHiddenPickIndexes(gameState) {
  return gameState.names
    .map((name, index) => (/ {2}$/.test(name) ? index : -1))
    .filter((index) => index !== -1);
}

function getWeights(gameState) {
  const pickedIndexes = getHiddenPickIndexes(gameState);

  if (pickedIndexes.length === 0 || pickedIndexes.length === gameState.count) {
    return Array.from({ length: gameState.count }, () => 1 / gameState.count);
  }

  const pickedSet = new Set(pickedIndexes);
  const pickedWeight = 0.5 / pickedIndexes.length;
  const regularWeight = 0.5 / (gameState.count - pickedIndexes.length);

  return Array.from({ length: gameState.count }, (_, index) => (pickedSet.has(index) ? pickedWeight : regularWeight));
}

function pickWeightedIndex(gameState) {
  const weights = getWeights(gameState);
  const random = Math.random();
  let cursor = 0;

  for (let index = 0; index < weights.length; index += 1) {
    cursor += weights[index];
    if (random <= cursor) return index;
  }

  return weights.length - 1;
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function createInputRow(index, value, placeholder, onInput) {
  const row = document.createElement("div");
  row.className = "input-row";

  const slot = document.createElement("div");
  slot.className = "slot";
  slot.textContent = index + 1;

  const input = document.createElement("input");
  input.value = value;
  input.placeholder = placeholder;
  input.maxLength = 18;
  input.addEventListener("input", (event) => onInput(event.target.value));

  row.append(slot, input);
  return row;
}

function setMessage(target, label, message) {
  target.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = label;

  const messageEl = document.createElement("strong");
  messageEl.textContent = message;

  target.append(labelEl, messageEl);
}

function triggerFanfare(message) {
  fireworksEl.innerHTML = "";
  fanfarePopupEl.textContent = message;
  fanfarePopupEl.classList.remove("show");
  void fanfarePopupEl.offsetWidth;
  fanfarePopupEl.classList.add("show");
  const colors = ["#e85d3f", "#50a88a", "#4a8ecf", "#f2b84b", "#f7f0dc"];

  for (let index = 0; index < 42; index += 1) {
    const piece = document.createElement("i");
    const angle = Math.random() * Math.PI * 2;
    const distance = 90 + Math.random() * 190;
    piece.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
    piece.style.setProperty("--r", `${Math.random() * 540}deg`);
    piece.style.background = colors[index % colors.length];
    piece.style.left = `${38 + Math.random() * 24}%`;
    piece.style.top = `${28 + Math.random() * 24}%`;
    fireworksEl.append(piece);
  }

  window.setTimeout(() => {
    fireworksEl.innerHTML = "";
    fanfarePopupEl.classList.remove("show");
  }, 1200);
}

function triggerEventPopup(title, message = "", tone = "event") {
  eventPopupEl.innerHTML = "";
  eventPopupEl.className = `event-popup ${tone}`;

  const titleEl = document.createElement("strong");
  titleEl.textContent = title;
  eventPopupEl.append(titleEl);

  if (message) {
    const messageEl = document.createElement("span");
    messageEl.textContent = message;
    eventPopupEl.append(messageEl);
  }

  eventPopupEl.classList.remove("show");
  void eventPopupEl.offsetWidth;
  eventPopupEl.classList.add("show");

  window.setTimeout(() => {
    eventPopupEl.classList.remove("show");
  }, 1300);
}

function setLadderCount(nextCount) {
  const count = clampCount(nextCount);
  if (count === ladderState.count) return;

  ladderState.count = count;
  ladderState.names = resizeList(ladderState.names, count, (index) => `${index + 1}번`);
  ladderState.results = resizeList(ladderState.results, count, (index) => (index === 0 ? "당첨" : "꽝"));
  resetLadder();
  renderLadder();
}

function resetLadder() {
  stopLadderAnimation();
  ladderState.assignedResults = [];
  ladderState.bars = [];
  ladderState.endpoints = [];
  ladderState.revealed = Array.from({ length: ladderState.count }, () => false);
  ladderState.activeIndex = null;
  ladderState.animationPath = [];
  ladderState.animationProgress = 0;
  ladderState.gameReady = false;
}

function getLadderResultName(index) {
  return (ladderState.assignedResults[index] || ladderState.results[index] || "").trim() || `${index + 1}번 결과`;
}

function generateBars() {
  const bars = [];

  for (let row = 0; row < ROWS; row += 1) {
    const blocked = new Set();
    for (let col = 0; col < ladderState.count - 1; col += 1) {
      if (blocked.has(col) || blocked.has(col + 1)) continue;
      if (Math.random() < 0.45) {
        bars.push({ row, col });
        blocked.add(col);
        blocked.add(col + 1);
      }
    }
  }

  return bars;
}

function getEndpoint(startIndex, bars = ladderState.bars) {
  let col = startIndex;

  for (let row = 0; row < ROWS; row += 1) {
    const rightBar = bars.find((bar) => bar.row === row && bar.col === col);
    const leftBar = bars.find((bar) => bar.row === row && bar.col === col - 1);
    if (rightBar) col += 1;
    else if (leftBar) col -= 1;
  }

  return col;
}

function getEndpoints(bars = ladderState.bars) {
  return Array.from({ length: ladderState.count }, (_, index) => getEndpoint(index, bars));
}

function assignLadderResults(winnerStartIndex) {
  const sourceResults = ladderState.results.map((result) => result.trim() || "결과");
  const winLabels = sourceResults.filter(isWinningResult);
  const loseLabels = sourceResults.filter((result) => !isWinningResult(result));
  const pickedIndexes = getHiddenPickIndexes(ladderState);

  if (pickedIndexes.length === 0 || winLabels.length === 0 || pickedIndexes.length === ladderState.count) {
    ladderState.endpoints = getEndpoints();
    ladderState.assignedResults = shuffle(sourceResults);
    return;
  }

  const pickedSet = new Set(pickedIndexes);
  const endpoints = getEndpoints();
  const assigned = Array.from({ length: ladderState.count }, () => null);
  const winningStarts = [winnerStartIndex];
  const otherStarts = Array.from({ length: ladderState.count }, (_, index) => index).filter((index) => index !== winnerStartIndex);
  const regularStarts = shuffle(otherStarts.filter((index) => !pickedSet.has(index)));
  const fallbackStarts = shuffle(otherStarts.filter((index) => pickedSet.has(index)));

  while (winningStarts.length < winLabels.length && regularStarts.length > 0) winningStarts.push(regularStarts.shift());
  while (winningStarts.length < winLabels.length && fallbackStarts.length > 0) winningStarts.push(fallbackStarts.shift());

  shuffle(winLabels).forEach((label, index) => {
    assigned[endpoints[winningStarts[index]]] = label;
  });

  shuffle(loseLabels).forEach((label) => {
    const emptyIndex = assigned.findIndex((result) => result === null);
    if (emptyIndex !== -1) assigned[emptyIndex] = label;
  });

  ladderState.assignedResults = assigned.map((result) => result || "결과");
  ladderState.endpoints = endpoints;
}

function startLadder() {
  stopLadderAnimation();
  ladderState.bars = generateBars();
  ladderState.revealed = Array.from({ length: ladderState.count }, () => false);
  ladderState.activeIndex = null;
  ladderState.animationPath = [];
  ladderState.animationProgress = 0;
  ladderState.gameReady = true;

  const winnerStartIndex = pickWeightedIndex(ladderState);
  assignLadderResults(winnerStartIndex);
  renderLadder();
  setMessage(resultBoxEl, "준비 완료", "위쪽 순서를 누르면 하나씩 결과를 확인할 수 있어요.");
}

function revealAllLadder() {
  if (!ladderState.gameReady) startLadder();
  stopLadderAnimation();
  ladderState.revealed = Array.from({ length: ladderState.count }, () => true);
  ladderState.activeIndex = null;
  ladderState.animationPath = [];
  ladderState.animationProgress = 0;
  renderLadder();
  setAllLadderResultsMessage();
}

function revealOne(index) {
  if (!ladderState.gameReady) startLadder();

  stopLadderAnimation();
  ladderState.activeIndex = index;
  ladderState.animationPath = buildPath(index);
  ladderState.animationProgress = 0;
  animatePath(index);
}

function animatePath(index) {
  const startedAt = performance.now();
  const duration = 1300;

  function tick(now) {
    ladderState.animationProgress = Math.min(1, (now - startedAt) / duration);
    drawLadder();

    if (ladderState.animationProgress < 1) {
      ladderState.animationFrame = requestAnimationFrame(tick);
      return;
    }

    ladderState.revealed[index] = true;
    ladderState.animationFrame = null;
    renderLadder();
    const resultName = getLadderResultName(ladderState.endpoints[index]);
    setMessage(resultBoxEl, getDisplayName(ladderState, index), `${resultName} 결과가 나왔어요.`);
    if (isWinningResult(resultName)) triggerFanfare(`${index + 1}번 당첨!!`);
  }

  ladderState.animationFrame = requestAnimationFrame(tick);
}

function stopLadderAnimation() {
  if (ladderState.animationFrame) cancelAnimationFrame(ladderState.animationFrame);
  ladderState.animationFrame = null;
}

function setAllLadderResultsMessage() {
  resultBoxEl.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = "전체 결과";

  const list = document.createElement("div");
  list.className = "summary-list";

  for (let index = 0; index < ladderState.count; index += 1) {
    const item = document.createElement("b");
    item.textContent = `${getDisplayName(ladderState, index)}: ${getLadderResultName(ladderState.endpoints[index])}`;
    list.append(item);
  }

  resultBoxEl.append(labelEl, list);

  const winningNumbers = ladderState.endpoints
    .map((endIndex, startIndex) => (isWinningResult(getLadderResultName(endIndex)) ? `${startIndex + 1}번` : ""))
    .filter(Boolean);

  if (winningNumbers.length > 0) triggerFanfare(`${winningNumbers.join(", ")} 당첨!!`);
}

function buildPath(startIndex) {
  const geometry = getLadderGeometry();
  const points = [];
  let col = startIndex;

  points.push({ x: geometry.xAt(col), y: geometry.top });

  for (let row = 0; row < ROWS; row += 1) {
    const y = geometry.yAt(row);
    points.push({ x: geometry.xAt(col), y });

    const rightBar = ladderState.bars.find((bar) => bar.row === row && bar.col === col);
    const leftBar = ladderState.bars.find((bar) => bar.row === row && bar.col === col - 1);

    if (rightBar) col += 1;
    else if (leftBar) col -= 1;

    points.push({ x: geometry.xAt(col), y });
  }

  points.push({ x: geometry.xAt(col), y: geometry.bottom });
  return points;
}

function renderLadderInputs() {
  playersEl.innerHTML = "";
  resultsEl.innerHTML = "";
  playerCountEl.textContent = ladderState.count;

  for (let index = 0; index < ladderState.count; index += 1) {
    playersEl.append(createInputRow(index, ladderState.names[index], `${index + 1}번 이름`, (value) => {
      ladderState.names[index] = value;
      resetLadder();
      renderLadderShell();
      setMessage(resultBoxEl, "준비 중", "사다리를 만들면 순서별로 확인할 수 있어요.");
    }));

    resultsEl.append(createInputRow(index, ladderState.results[index], `${index + 1}번 결과`, (value) => {
      ladderState.results[index] = value;
      resetLadder();
      renderLadderShell();
      setMessage(resultBoxEl, "준비 중", "사다리를 만들면 순서별로 확인할 수 있어요.");
    }));
  }
}

function renderLadderShell() {
  topSelectorsEl.style.setProperty("--count", ladderState.count);
  bottomResultsEl.style.setProperty("--count", ladderState.count);
  topSelectorsEl.innerHTML = "";
  bottomResultsEl.innerHTML = "";

  for (let index = 0; index < ladderState.count; index += 1) {
    const topButton = document.createElement("button");
    topButton.type = "button";
    topButton.className = [
      "top-button",
      ladderState.activeIndex === index ? "active" : "",
      ladderState.revealed[index] ? "revealed" : "",
    ]
      .filter(Boolean)
      .join(" ");
    topButton.textContent = `${index + 1}. ${getDisplayName(ladderState, index)}`;
    topButton.addEventListener("click", () => revealOne(index));
    topSelectorsEl.append(topButton);

    const revealedStart = ladderState.endpoints.findIndex((endIndex, startIndex) => {
      return endIndex === index && ladderState.revealed[startIndex];
    });
    const shouldReveal = revealedStart !== -1;
    const bottomChip = document.createElement("div");
    bottomChip.className = `bottom-chip${shouldReveal ? " revealed" : ""}`;
    bottomChip.textContent = shouldReveal ? getLadderResultName(index) : "?";
    bottomResultsEl.append(bottomChip);
  }

  drawLadder();
}

function resizeLadderCanvas() {
  const rect = ladderCanvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  ladderCanvas.width = Math.max(520, Math.floor(rect.width * ratio));
  ladderCanvas.height = Math.max(360, Math.floor(rect.height * ratio));
  ladderCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function getLadderGeometry() {
  const width = ladderCanvas.width / (window.devicePixelRatio || 1);
  const height = ladderCanvas.height / (window.devicePixelRatio || 1);
  const top = 28;
  const bottom = height - 28;
  const left = 36;
  const right = width - 36;
  const gap = ladderState.count > 1 ? (right - left) / (ladderState.count - 1) : 0;
  const rowGap = (bottom - top) / ROWS;

  return {
    width,
    height,
    top,
    bottom,
    xAt: (col) => left + gap * col,
    yAt: (row) => top + rowGap * (row + 0.72),
  };
}

function drawLadder() {
  resizeLadderCanvas();
  const geometry = getLadderGeometry();

  ladderCtx.clearRect(0, 0, geometry.width, geometry.height);
  ladderCtx.lineCap = "round";

  for (let index = 0; index < ladderState.count; index += 1) {
    const x = geometry.xAt(index);
    ladderCtx.strokeStyle = "#253342";
    ladderCtx.lineWidth = 4;
    ladderCtx.beginPath();
    ladderCtx.moveTo(x, geometry.top);
    ladderCtx.lineTo(x, geometry.bottom);
    ladderCtx.stroke();
  }

  const bars = ladderState.gameReady ? ladderState.bars : generatePreviewBars();
  bars.forEach(({ row, col }) => {
    const y = geometry.yAt(row);
    ladderCtx.strokeStyle = "#4a8ecf";
    ladderCtx.lineWidth = 5;
    ladderCtx.beginPath();
    ladderCtx.moveTo(geometry.xAt(col), y);
    ladderCtx.lineTo(geometry.xAt(col + 1), y);
    ladderCtx.stroke();
  });

  if (ladderState.animationPath.length > 1) drawProgressPath(ladderState.animationPath, ladderState.animationProgress);
}

function drawProgressPath(points, progress) {
  const segmentLengths = [];
  let totalLength = 0;

  for (let index = 1; index < points.length; index += 1) {
    const length = Math.hypot(points[index].x - points[index - 1].x, points[index].y - points[index - 1].y);
    segmentLengths.push(length);
    totalLength += length;
  }

  let remaining = totalLength * progress;
  ladderCtx.strokeStyle = "#e85d3f";
  ladderCtx.lineWidth = 7;
  ladderCtx.beginPath();
  ladderCtx.moveTo(points[0].x, points[0].y);

  for (let index = 1; index < points.length; index += 1) {
    const from = points[index - 1];
    const to = points[index];
    const length = segmentLengths[index - 1];

    if (remaining >= length) {
      ladderCtx.lineTo(to.x, to.y);
      remaining -= length;
      continue;
    }

    const ratio = length === 0 ? 0 : remaining / length;
    ladderCtx.lineTo(from.x + (to.x - from.x) * ratio, from.y + (to.y - from.y) * ratio);
    break;
  }

  ladderCtx.stroke();
}

function generatePreviewBars() {
  const bars = [];

  for (let row = 0; row < ROWS; row += 2) {
    for (let col = row % 4 === 0 ? 0 : 1; col < ladderState.count - 1; col += 3) {
      bars.push({ row, col });
    }
  }

  return bars;
}

function renderLadder() {
  renderLadderInputs();
  renderLadderShell();

  if (!ladderState.gameReady) {
    setMessage(resultBoxEl, "준비 중", "사다리를 만들면 순서별로 확인할 수 있어요.");
  }
}

function setWheelCount(nextCount) {
  const count = clampCount(nextCount);
  if (count === wheelState.count) return;

  wheelState.count = count;
  wheelState.names = resizeList(wheelState.names, count, (index) => `${index + 1}번`);
  wheelState.results = resizeList(wheelState.results, count, (index) => (index === 0 ? "당첨" : "꽝"));
  resetWheel();
}

function resetWheel() {
  stopWheelAnimation();
  wheelState.selectedIndex = null;
  wheelState.selectedResult = "";
  wheelState.rotation = 0;
  wheelState.spinning = false;
  renderWheel();
  setMessage(wheelResultBoxEl, "준비 중", "원판을 돌리면 결과가 나와요.");
}

function getWheelResultForSelection() {
  const winningResult = wheelState.results.map((result) => result.trim()).find(isWinningResult);
  return winningResult || "당첨";
}

function spinWheel() {
  if (wheelState.spinning) return;

  stopWheelAnimation();
  wheelState.spinning = true;
  wheelState.selectedIndex = pickWeightedIndex(wheelState);
  wheelState.selectedResult = getWheelResultForSelection();

  const slice = (Math.PI * 2) / wheelState.count;
  const selectedCenter = getWheelSliceCenterAngle(wheelState.selectedIndex);
  const pointerAngle = getWheelPointerAngle();
  const fullTurns = Math.PI * 2 * (8 + Math.floor(Math.random() * 3));
  const targetRotation = fullTurns + normalizeWheelAngle(pointerAngle - selectedCenter);
  const startRotation = wheelState.rotation;
  const startedAt = performance.now();
  const duration = 4200;

  function tick(now) {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = 1 - (1 - progress) ** 3;
    wheelState.rotation = startRotation + (targetRotation - startRotation) * eased;
    drawWheel();

    if (progress < 1) {
      wheelState.animationFrame = requestAnimationFrame(tick);
      return;
    }

    wheelState.rotation = targetRotation % (Math.PI * 2);
    wheelState.spinning = false;
    wheelState.animationFrame = null;
    renderWheel();
    setMessage(wheelResultBoxEl, getDisplayName(wheelState, wheelState.selectedIndex), `${wheelState.selectedResult} 결과가 나왔어요.`);
    if (isWinningResult(wheelState.selectedResult)) triggerFanfare(`${wheelState.selectedIndex + 1}번 당첨!!`);
  }

  wheelState.animationFrame = requestAnimationFrame(tick);
}

function getWheelPointerAngle() {
  return -Math.PI / 2;
}

function getWheelSliceCenterAngle(index) {
  const slice = (Math.PI * 2) / wheelState.count;
  return index * slice - Math.PI / 2 + slice / 2;
}

function normalizeWheelAngle(angle) {
  const fullCircle = Math.PI * 2;
  return ((angle % fullCircle) + fullCircle) % fullCircle;
}

function stopWheelAnimation() {
  if (wheelState.animationFrame) cancelAnimationFrame(wheelState.animationFrame);
  wheelState.animationFrame = null;
  wheelState.spinning = false;
}

function renderWheelInputs() {
  wheelPlayersEl.innerHTML = "";
  wheelResultsEl.innerHTML = "";
  wheelPlayerCountEl.textContent = wheelState.count;

  for (let index = 0; index < wheelState.count; index += 1) {
    wheelPlayersEl.append(createInputRow(index, wheelState.names[index], `${index + 1}번 이름`, (value) => {
      wheelState.names[index] = value;
      wheelState.selectedIndex = null;
      wheelState.selectedResult = "";
      drawWheel();
      setMessage(wheelResultBoxEl, "준비 중", "원판을 돌리면 결과가 나와요.");
    }));

    wheelResultsEl.append(createInputRow(index, wheelState.results[index], `${index + 1}번 결과`, (value) => {
      wheelState.results[index] = value;
      wheelState.selectedIndex = null;
      wheelState.selectedResult = "";
      setMessage(wheelResultBoxEl, "준비 중", "원판을 돌리면 결과가 나와요.");
    }));
  }
}

function resizeWheelCanvas() {
  const rect = wheelCanvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  wheelCanvas.width = Math.max(420, Math.floor(rect.width * ratio));
  wheelCanvas.height = Math.max(420, Math.floor(rect.height * ratio));
  wheelCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawWheel() {
  resizeWheelCanvas();
  const width = wheelCanvas.width / (window.devicePixelRatio || 1);
  const height = wheelCanvas.height / (window.devicePixelRatio || 1);
  const size = Math.min(width, height);
  const radius = size / 2 - 22;
  const centerX = width / 2;
  const centerY = height / 2;
  const slice = (Math.PI * 2) / wheelState.count;

  wheelCtx.clearRect(0, 0, width, height);
  wheelCtx.save();
  wheelCtx.translate(centerX, centerY);
  wheelCtx.rotate(wheelState.rotation);

  function drawSlice(index) {
    const start = index * slice - Math.PI / 2;
    const end = start + slice;
    const isSelected = wheelState.selectedIndex === index && !wheelState.spinning;
    const sliceRadius = isSelected ? radius + 18 : radius;

    wheelCtx.fillStyle = WHEEL_COLORS[index % WHEEL_COLORS.length];
    wheelCtx.beginPath();
    wheelCtx.moveTo(0, 0);
    wheelCtx.arc(0, 0, sliceRadius, start, end);
    wheelCtx.closePath();
    wheelCtx.fill();

    wheelCtx.strokeStyle = "rgba(255, 250, 240, 0.9)";
    wheelCtx.lineWidth = isSelected ? 7 : 3;
    wheelCtx.stroke();

    if (isSelected) {
      wheelCtx.strokeStyle = "#1f2933";
      wheelCtx.lineWidth = 4;
      wheelCtx.stroke();
    }

    wheelCtx.save();
    wheelCtx.rotate(start + slice / 2);
    wheelCtx.fillStyle = "#fffaf0";
    wheelCtx.font = "900 16px Inter, Pretendard, sans-serif";
    wheelCtx.textAlign = "center";
    wheelCtx.textBaseline = "middle";
    wheelCtx.fillText(`${index + 1}. ${getDisplayName(wheelState, index)}`.slice(0, 14), radius * 0.58, 0, radius * 0.72);
    wheelCtx.restore();
  }

  for (let index = 0; index < wheelState.count; index += 1) {
    if (wheelState.selectedIndex !== index || wheelState.spinning) drawSlice(index);
  }

  if (wheelState.selectedIndex !== null && !wheelState.spinning) {
    wheelCtx.save();
    wheelCtx.shadowColor = "rgba(31, 41, 51, 0.35)";
    wheelCtx.shadowBlur = 22;
    wheelCtx.shadowOffsetY = 8;
    drawSlice(wheelState.selectedIndex);
    wheelCtx.restore();
  }

  wheelCtx.restore();
  drawWheelPointer(centerX, centerY, radius);
  wheelCtx.fillStyle = "#1f2933";
  wheelCtx.beginPath();
  wheelCtx.arc(centerX, centerY, 28, 0, Math.PI * 2);
  wheelCtx.fill();
  wheelCtx.fillStyle = "#fffaf0";
  wheelCtx.font = "900 13px Inter, Pretendard, sans-serif";
  wheelCtx.textAlign = "center";
  wheelCtx.textBaseline = "middle";
  wheelCtx.fillText("START", centerX, centerY);
}

function drawWheelPointer(centerX, centerY, radius) {
  wheelCtx.save();
  wheelCtx.fillStyle = "#1f2933";
  wheelCtx.strokeStyle = "#fffaf0";
  wheelCtx.lineWidth = 3;
  wheelCtx.beginPath();
  wheelCtx.moveTo(centerX, centerY - radius - 12);
  wheelCtx.lineTo(centerX - 14, centerY - radius - 40);
  wheelCtx.lineTo(centerX + 14, centerY - radius - 40);
  wheelCtx.closePath();
  wheelCtx.fill();
  wheelCtx.stroke();
  wheelCtx.restore();
}

function renderWheel() {
  renderWheelInputs();
  drawWheel();
}

function setTimerCount(nextCount) {
  const count = clampCount(nextCount);
  if (count === timerState.count) return;

  timerState.count = count;
  timerState.names = resizeList(timerState.names, count, (index) => `${index + 1}번`);
  resetTimerGame();
}

function setTargetTime(nextTime) {
  timerState.targetSeconds = Math.max(5, Math.min(10, nextTime));
  resetTimerGame();
}

function resetTimerGame() {
  stopTimerLoop();
  clearTimerProgress();
  renderTimer();
  setMessage(timerResultBoxEl, "준비 중", "목표 시간을 정하고 게임을 시작하세요.");
}

function clearTimerProgress() {
  timerState.currentIndex = 0;
  timerState.records = [];
  timerState.running = false;
  timerState.startedAt = 0;
  timerState.finished = false;
}

function startTimerGame() {
  if (timerState.running) return;

  if (timerState.finished || timerState.records.length >= timerState.count) {
    timerState.currentIndex = 0;
    timerState.records = [];
    timerState.finished = false;
  }

  timerState.running = true;
  timerState.startedAt = performance.now();
  setMessage(timerResultBoxEl, getDisplayName(timerState, timerState.currentIndex), "스페이스바를 눌러 기록하세요.");
  tickTimer();
  renderTimerRecords();
}

function recordTimerAttempt() {
  if (!timerState.running) return;

  const elapsed = (performance.now() - timerState.startedAt) / 1000;
  const diff = Math.abs(elapsed - timerState.targetSeconds);

  stopTimerLoop();
  timerState.running = false;
  setTimerDisplayHidden(false);
  timerDisplayEl.textContent = elapsed.toFixed(2);
  timerState.records[timerState.currentIndex] = {
    elapsed,
    diff,
  };

  if (timerState.currentIndex < timerState.count - 1) {
    timerState.currentIndex += 1;
    renderTimer();
    setMessage(timerResultBoxEl, getDisplayName(timerState, timerState.currentIndex), "다음 참가자 차례입니다. 게임 시작을 누르세요.");
    return;
  }

  timerState.finished = true;
  renderTimer();
  showTimerWinner();
}

function showTimerWinner() {
  const winnerIndex = timerState.records.reduce((bestIndex, record, index) => {
    if (!record) return bestIndex;
    if (bestIndex === -1) return index;
    return record.diff < timerState.records[bestIndex].diff ? index : bestIndex;
  }, -1);

  if (winnerIndex === -1) {
    setMessage(timerResultBoxEl, "기록 없음", "아직 기록된 시간이 없어요.");
    return;
  }

  const winner = timerState.records[winnerIndex];
  setMessage(
    timerResultBoxEl,
    "최종 결과",
    `${winnerIndex + 1}번 ${getDisplayName(timerState, winnerIndex)} 승리! ${winner.elapsed.toFixed(2)}초`,
  );
  triggerFanfare(`${winnerIndex + 1}번 승리!!`);
}

function stopTimerLoop() {
  if (timerState.animationFrame) cancelAnimationFrame(timerState.animationFrame);
  timerState.animationFrame = null;
  timerState.running = false;
}

function tickTimer() {
  const elapsed = (performance.now() - timerState.startedAt) / 1000;
  timerDisplayEl.textContent = elapsed.toFixed(2);
  setTimerDisplayHidden(elapsed >= timerState.targetSeconds - TIMER_HIDE_BEFORE_SECONDS);
  timerState.animationFrame = requestAnimationFrame(tickTimer);
}

function setTimerDisplayHidden(isHidden) {
  timerDisplayEl.classList.toggle("timer-display-hidden", isHidden);
}

function renderTimerInputs() {
  timerPlayersEl.innerHTML = "";
  timerPlayerCountEl.textContent = timerState.count;
  targetTimeEl.textContent = timerState.targetSeconds;

  for (let index = 0; index < timerState.count; index += 1) {
    timerPlayersEl.append(createInputRow(index, timerState.names[index], `${index + 1}번 이름`, (value) => {
      timerState.names[index] = value;
      stopTimerLoop();
      clearTimerProgress();
      renderTimerRecords();
      timerTurnLabelEl.textContent = `${timerState.currentIndex + 1}번 ${getDisplayName(timerState, timerState.currentIndex)}`;
      timerDisplayEl.textContent = "0.00";
      setMessage(timerResultBoxEl, "준비 중", "목표 시간을 정하고 게임을 시작하세요.");
    }));
  }
}

function renderTimerRecords() {
  timerRecordsEl.innerHTML = "";

  for (let index = 0; index < timerState.count; index += 1) {
    const record = timerState.records[index];
    const item = document.createElement("div");
    item.className = [
      "timer-record",
      timerState.currentIndex === index && timerState.running ? "active" : "",
      record ? "done" : "",
    ]
      .filter(Boolean)
      .join(" ");

    const name = document.createElement("strong");
    name.textContent = `${index + 1}. ${getDisplayName(timerState, index)}`;

    const value = document.createElement("span");
    value.textContent = record ? `${record.elapsed.toFixed(2)}초 / 차이 ${record.diff.toFixed(2)}초` : "대기";

    item.append(name, value);
    timerRecordsEl.append(item);
  }
}

function renderTimer() {
  renderTimerInputs();
  renderTimerRecords();

  timerTurnLabelEl.textContent = timerState.finished
    ? "완료"
    : `${timerState.currentIndex + 1}번 ${getDisplayName(timerState, timerState.currentIndex)}`;
  if (!timerState.running) setTimerDisplayHidden(false);
  timerDisplayEl.textContent = timerState.running ? timerDisplayEl.textContent : "0.00";
  timerHintEl.textContent = `목표 ${timerState.targetSeconds}초에 가장 가까운 사람이 승리`;
}

function resetIdiomDeck() {
  stopIdiomLoop();
  prepareIdiomMatch();
  renderIdiom();
  setMessage(idiomResultBoxEl, "새 대결", "1라운드와 2라운드 문제를 50개씩 나눴어요.");
}

function setIdiomDuration(nextDurationMs) {
  if (idiomState.running) return;
  idiomState.durationMs = Math.max(IDIOM_MIN_DURATION_MS, Math.min(IDIOM_MAX_DURATION_MS, nextDurationMs));
  renderIdiom();
}

function formatIdiomDuration(durationMs) {
  const totalSeconds = Math.ceil(durationMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function prepareIdiomMatch() {
  const shuffled = shuffle(IDIOMS);
  idiomState.roundDecks = [shuffled.slice(0, 50), shuffled.slice(50, 100)];
  idiomState.deck = [];
  idiomState.current = null;
  idiomState.currentRound = 1;
  idiomState.shownCount = 0;
  idiomState.passCount = 0;
  idiomState.skipCount = 0;
  idiomState.history = [];
  idiomState.roundHistories = [[], []];
  idiomState.roundScores = [null, null];
  idiomState.endedRound = 0;
  idiomState.running = false;
  idiomState.ended = false;
  idiomState.matchEnded = false;
  idiomState.startedAt = 0;
}

function nextIdiom() {
  if (!idiomState.running) {
    startIdiomRound();
    return;
  }

  skipIdiom();
}

function startIdiomRound() {
  stopIdiomLoop();
  if (idiomState.matchEnded) prepareIdiomMatch();
  if (idiomState.roundDecks[0].length === 0 && idiomState.roundDecks[1].length === 0) prepareIdiomMatch();
  idiomState.deck = [...idiomState.roundDecks[idiomState.currentRound - 1]];
  idiomState.current = null;
  idiomState.shownCount = 0;
  idiomState.passCount = 0;
  idiomState.skipCount = 0;
  idiomState.history = [];
  idiomState.running = true;
  idiomState.ended = false;
  idiomState.startedAt = performance.now();
  drawNextIdiom();
  tickIdiomTimer();
  setMessage(idiomResultBoxEl, `${idiomState.currentRound}라운드 진행 중`, "뜻은 끝난 뒤에 공개됩니다.");
}

function drawNextIdiom() {
  if (idiomState.deck.length === 0) {
    finishIdiomRound();
    return;
  }

  idiomState.current = idiomState.deck.pop();
  idiomState.shownCount += 1;
  renderIdiom();
}

function passIdiom() {
  if (!idiomState.running || !idiomState.current) return;

  idiomState.passCount += 1;
  idiomState.history.push({ ...idiomState.current, result: "통과" });
  idiomState.current = null;
  drawNextIdiom();
}

function skipIdiom() {
  if (!idiomState.running || !idiomState.current) return;

  idiomState.skipCount += 1;
  idiomState.history.push({ ...idiomState.current, result: "스킵" });
  idiomState.current = null;
  drawNextIdiom();
}

function stopIdiomLoop() {
  if (idiomState.animationFrame) cancelAnimationFrame(idiomState.animationFrame);
  idiomState.animationFrame = null;
}

function tickIdiomTimer() {
  if (!idiomState.running) return;

  const elapsed = performance.now() - idiomState.startedAt;
  const remainingMs = Math.max(0, idiomState.durationMs - elapsed);
  idiomCountEl.textContent = `${idiomState.currentRound}라운드 · ${formatIdiomDuration(remainingMs)} · 통과 ${idiomState.passCount} · 스킵 ${idiomState.skipCount}`;

  if (remainingMs <= 0) {
    finishIdiomRound();
    return;
  }

  idiomState.animationFrame = requestAnimationFrame(tickIdiomTimer);
}

function finishIdiomRound() {
  stopIdiomLoop();

  if (idiomState.current) {
    idiomState.history.push({ ...idiomState.current, result: "미답" });
  }

  const roundIndex = idiomState.currentRound - 1;
  idiomState.roundHistories[roundIndex] = [...idiomState.history];
  idiomState.roundScores[roundIndex] = idiomState.passCount;
  idiomState.endedRound = idiomState.currentRound;
  idiomState.current = null;
  idiomState.running = false;
  idiomState.ended = true;

  if (idiomState.currentRound === 2) {
    idiomState.matchEnded = true;
  }

  renderIdiom();
  if (idiomState.matchEnded) {
    setMessage(idiomResultBoxEl, "최종 결과", getIdiomMatchResultText());
    triggerFanfare(getIdiomWinnerPopupText());
    return;
  }

  setMessage(idiomResultBoxEl, "1라운드 종료", `1라운드 ${idiomState.passCount}개 통과. 다음은 2라운드입니다.`);
  triggerFanfare(`1라운드 ${idiomState.passCount}개!!`);
}

function getIdiomMatchResultText() {
  const first = idiomState.roundScores[0] ?? 0;
  const second = idiomState.roundScores[1] ?? 0;
  if (first === second) return `무승부! 1라운드 ${first}개, 2라운드 ${second}개`;
  return first > second
    ? `1라운드 승리! ${first}개 vs ${second}개`
    : `2라운드 승리! ${second}개 vs ${first}개`;
}

function getIdiomWinnerPopupText() {
  const first = idiomState.roundScores[0] ?? 0;
  const second = idiomState.roundScores[1] ?? 0;
  if (first === second) return "무승부!!";
  return first > second ? "1라운드 승리!!" : "2라운드 승리!!";
}

function renderIdiom() {
  const nextButton = document.querySelector("#nextIdiom");
  const durationText = formatIdiomDuration(idiomState.durationMs);
  idiomDurationEl.textContent = durationText;
  decreaseIdiomTimeEl.disabled = idiomState.running || idiomState.durationMs <= IDIOM_MIN_DURATION_MS;
  increaseIdiomTimeEl.disabled = idiomState.running || idiomState.durationMs >= IDIOM_MAX_DURATION_MS;
  idiomMeaningListEl.innerHTML = "";
  idiomMeaningListEl.classList.add("hidden");

  if (idiomState.ended) {
    nextButton.textContent = idiomState.matchEnded ? "새 대결 시작" : "2라운드 시작";
    idiomCountEl.textContent = `${idiomState.endedRound}라운드 종료 · 통과 ${idiomState.passCount} · 스킵 ${idiomState.skipCount}`;
    idiomWordEl.textContent = idiomState.matchEnded ? getIdiomMatchResultText() : `${idiomState.passCount}개`;
    idiomMeaningEl.textContent = "아래에서 이번 라운드 제시어의 뜻을 확인하세요.";
    renderIdiomMeanings();
    if (!idiomState.matchEnded) idiomState.currentRound = 2;
    return;
  }

  if (!idiomState.current) {
    nextButton.textContent = `${idiomState.currentRound}라운드 시작`;
    idiomCountEl.textContent = `${durationText} · ${idiomState.currentRound}라운드 대기 중`;
    idiomWordEl.textContent = "準備";
    idiomMeaningEl.textContent = "뜻은 라운드가 끝난 뒤에만 공개됩니다.";
    setMessage(idiomResultBoxEl, "제시어", `${idiomState.currentRound}라운드 시작을 눌러 라운드를 시작하세요.`);
    return;
  }

  nextButton.textContent = "다음 문제";
  idiomCountEl.textContent = `${durationText} · ${idiomState.currentRound}라운드`;
  idiomWordEl.textContent = idiomState.current.word;
  idiomMeaningEl.textContent = "뜻은 라운드가 끝난 뒤에만 공개됩니다.";
}

function renderIdiomMeanings() {
  idiomMeaningListEl.classList.remove("hidden");

  idiomState.history.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "idiom-meaning-row";

    const title = document.createElement("strong");
    title.textContent = `${index + 1}. ${item.word} · ${item.result}`;

    const meaning = document.createElement("span");
    meaning.textContent = item.meaning;

    row.append(title, meaning);
    idiomMeaningListEl.append(row);
  });
}

document.addEventListener("keydown", (event) => {
  const activeTag = document.activeElement?.tagName;
  if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;
  if (timerViewEl.classList.contains("hidden")) return;
  if (event.code !== "Space") return;

  event.preventDefault();
  recordTimerAttempt();
});

window.addEventListener("resize", () => {
  if (!ladderViewEl.classList.contains("hidden")) drawLadder();
  if (!wheelViewEl.classList.contains("hidden")) drawWheel();
});

renderHomeGamePage();
renderLadder();
renderWheel();
renderTimer();
renderIdiom();
