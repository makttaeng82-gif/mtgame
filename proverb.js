const PROVERB_MIN_DURATION_MS = 60000;
const PROVERB_MAX_DURATION_MS = 180000;
const PROVERB_DURATION_STEP_MS = 30000;

const PROVERBS = [
  { word: "가는 날이 장날", meaning: "어떤 일을 하려는 때에 뜻밖의 일이 생김" },
  { word: "가는 말이 고와야 오는 말이 곱다", meaning: "남에게 좋게 말해야 남도 좋게 말한다는 뜻" },
  { word: "가랑비에 옷 젖는 줄 모른다", meaning: "작은 일이 쌓여 큰 결과가 됨" },
  { word: "가재는 게 편", meaning: "서로 비슷한 처지끼리 편을 든다는 뜻" },
  { word: "간에 기별도 안 간다", meaning: "먹은 양이 너무 적어 배가 차지 않음" },
  { word: "갈수록 태산", meaning: "일이 갈수록 더 어려워짐" },
  { word: "같은 값이면 다홍치마", meaning: "같은 조건이면 보기 좋은 것을 고른다는 뜻" },
  { word: "개구리 올챙이 적 생각 못 한다", meaning: "지난날 어려웠던 처지를 잊는다는 뜻" },
  { word: "개천에서 용 난다", meaning: "어려운 환경에서 훌륭한 인물이 남" },
  { word: "고래 싸움에 새우 등 터진다", meaning: "강한 자들의 싸움에 약한 자가 피해를 봄" },
  { word: "고생 끝에 낙이 온다", meaning: "어려움을 겪은 뒤 좋은 일이 생김" },
  { word: "공든 탑이 무너지랴", meaning: "정성을 들인 일은 쉽게 실패하지 않음" },
  { word: "구슬이 서 말이라도 꿰어야 보배", meaning: "좋은 것도 제대로 써야 가치가 있음" },
  { word: "굼벵이도 구르는 재주가 있다", meaning: "누구에게나 한 가지 재주는 있음" },
  { word: "금강산도 식후경", meaning: "좋은 구경도 먹은 뒤에야 즐길 수 있음" },
  { word: "까마귀 날자 배 떨어진다", meaning: "우연한 일로 의심을 받게 됨" },
  { word: "꿩 대신 닭", meaning: "마땅한 것이 없을 때 비슷한 것으로 대신함" },
  { word: "낫 놓고 기역 자도 모른다", meaning: "아주 무식함" },
  { word: "낮말은 새가 듣고 밤말은 쥐가 듣는다", meaning: "말은 언제나 조심해야 함" },
  { word: "내 코가 석 자", meaning: "자기 일도 감당하기 어려운 처지" },
  { word: "누워서 떡 먹기", meaning: "하기 매우 쉬운 일" },
  { word: "누워서 침 뱉기", meaning: "남을 해치려다 자기에게 해가 됨" },
  { word: "달면 삼키고 쓰면 뱉는다", meaning: "자기에게 이로우면 취하고 불리하면 버림" },
  { word: "닭 잡아먹고 오리발 내민다", meaning: "잘못을 하고도 시치미를 뗌" },
  { word: "도둑이 제 발 저리다", meaning: "잘못한 사람이 스스로 불안해함" },
  { word: "돌다리도 두들겨 보고 건너라", meaning: "확실한 일도 조심하라는 뜻" },
  { word: "되로 주고 말로 받는다", meaning: "조금 주고 큰 손해를 봄" },
  { word: "등잔 밑이 어둡다", meaning: "가까운 곳의 일을 오히려 모름" },
  { word: "땅 짚고 헤엄치기", meaning: "매우 쉬운 일" },
  { word: "뛰는 놈 위에 나는 놈 있다", meaning: "더 뛰어난 사람이 항상 있음" },
  { word: "마른하늘에 날벼락", meaning: "뜻밖의 큰 재난을 당함" },
  { word: "말 한마디에 천 냥 빚도 갚는다", meaning: "말을 잘하면 큰 어려움도 해결할 수 있음" },
  { word: "말이 씨가 된다", meaning: "한 말이 실제 일이 될 수 있음" },
  { word: "매도 먼저 맞는 게 낫다", meaning: "피할 수 없는 일은 빨리 겪는 편이 나음" },
  { word: "모난 돌이 정 맞는다", meaning: "두드러진 사람이 미움을 받기 쉬움" },
  { word: "목구멍이 포도청", meaning: "먹고살기 위해 어쩔 수 없이 함" },
  { word: "물에 빠지면 지푸라기라도 잡는다", meaning: "급하면 작은 도움이라도 의지함" },
  { word: "믿는 도끼에 발등 찍힌다", meaning: "믿던 사람에게 해를 입음" },
  { word: "바늘 도둑이 소도둑 된다", meaning: "작은 잘못이 큰 잘못으로 커짐" },
  { word: "발 없는 말이 천 리 간다", meaning: "소문은 매우 빨리 퍼짐" },
  { word: "배보다 배꼽이 더 크다", meaning: "주된 것보다 부수적인 것이 더 큼" },
  { word: "백지장도 맞들면 낫다", meaning: "쉬운 일도 함께하면 더 쉬움" },
  { word: "병 주고 약 준다", meaning: "해를 끼치고 위하는 척함" },
  { word: "보기 좋은 떡이 먹기도 좋다", meaning: "겉모양이 좋으면 내용도 좋게 느껴짐" },
  { word: "빛 좋은 개살구", meaning: "겉만 그럴듯하고 실속이 없음" },
  { word: "사공이 많으면 배가 산으로 간다", meaning: "간섭하는 사람이 많으면 일이 잘못됨" },
  { word: "사촌이 땅을 사면 배가 아프다", meaning: "남이 잘되는 것을 시기함" },
  { word: "산 넘어 산", meaning: "어려움이 계속됨" },
  { word: "서당 개 삼 년이면 풍월을 읊는다", meaning: "오래 보고 들으면 자연히 알게 됨" },
  { word: "선무당이 사람 잡는다", meaning: "서툰 사람이 일을 망침" },
  { word: "세 살 버릇 여든까지 간다", meaning: "어릴 때 버릇은 오래감" },
  { word: "소 잃고 외양간 고친다", meaning: "일이 잘못된 뒤에야 대비함" },
  { word: "소문난 잔치에 먹을 것 없다", meaning: "기대가 큰 일에 실속이 없음" },
  { word: "손바닥도 마주쳐야 소리가 난다", meaning: "일은 상대가 있어야 이루어짐" },
  { word: "수박 겉 핥기", meaning: "내용을 깊이 알지 못하고 겉만 봄" },
  { word: "시작이 반이다", meaning: "일단 시작하면 절반은 한 것과 같음" },
  { word: "식은 죽 먹기", meaning: "매우 쉬운 일" },
  { word: "아는 길도 물어 가라", meaning: "잘 아는 일도 확인하고 조심하라는 뜻" },
  { word: "아니 땐 굴뚝에 연기 날까", meaning: "소문에는 원인이 있기 마련임" },
  { word: "아랫돌 빼서 윗돌 괴기", meaning: "임시변통으로 문제를 해결하려 함" },
  { word: "앉아서 주고 서서 받는다", meaning: "빌려주기는 쉬워도 돌려받기는 어려움" },
  { word: "약방에 감초", meaning: "어떤 일에 빠지지 않고 끼는 사람이나 물건" },
  { word: "어물전 망신은 꼴뚜기가 시킨다", meaning: "못난 사람이 같은 무리의 체면을 깎음" },
  { word: "열 번 찍어 안 넘어가는 나무 없다", meaning: "계속 노력하면 이루어진다는 뜻" },
  { word: "오르지 못할 나무는 쳐다보지도 마라", meaning: "불가능한 일은 애초에 욕심내지 말라는 뜻" },
  { word: "우물 안 개구리", meaning: "세상 물정을 모르는 좁은 식견" },
  { word: "울며 겨자 먹기", meaning: "싫어도 어쩔 수 없이 함" },
  { word: "원숭이도 나무에서 떨어진다", meaning: "능숙한 사람도 실수할 수 있음" },
  { word: "윗물이 맑아야 아랫물이 맑다", meaning: "윗사람이 바르게 해야 아랫사람도 바름" },
  { word: "입에 쓴 약이 몸에 좋다", meaning: "듣기 싫은 충고가 이로울 수 있음" },
  { word: "자라 보고 놀란 가슴 솥뚜껑 보고 놀란다", meaning: "한번 놀라면 비슷한 것에도 겁을 냄" },
  { word: "작은 고추가 맵다", meaning: "겉보기와 달리 작아도 야무지고 강함" },
  { word: "장님 코끼리 만지기", meaning: "일부만 알고 전체를 판단함" },
  { word: "재주는 곰이 넘고 돈은 주인이 받는다", meaning: "수고한 사람과 이익을 얻는 사람이 다름" },
  { word: "종로에서 뺨 맞고 한강에서 눈 흘긴다", meaning: "당한 곳이 아닌 엉뚱한 곳에 화풀이함" },
  { word: "쥐구멍에도 볕 들 날 있다", meaning: "어려운 사람에게도 좋은 날이 옴" },
  { word: "지렁이도 밟으면 꿈틀한다", meaning: "약한 사람도 지나치게 당하면 반항함" },
  { word: "찬물도 위아래가 있다", meaning: "순서와 예의를 지켜야 함" },
  { word: "천 리 길도 한 걸음부터", meaning: "큰일도 작은 시작에서 비롯됨" },
  { word: "콩 심은 데 콩 나고 팥 심은 데 팥 난다", meaning: "원인에 맞는 결과가 생김" },
  { word: "티끌 모아 태산", meaning: "작은 것도 모이면 커짐" },
  { word: "팔은 안으로 굽는다", meaning: "가까운 사람 편을 들게 됨" },
  { word: "하늘의 별 따기", meaning: "매우 어려운 일" },
  { word: "하룻강아지 범 무서운 줄 모른다", meaning: "철없이 무서운 줄 모르고 덤빔" },
  { word: "호랑이 굴에 가야 호랑이 새끼를 잡는다", meaning: "목표를 이루려면 위험도 감수해야 함" },
  { word: "호랑이도 제 말 하면 온다", meaning: "어떤 사람 이야기를 하면 그 사람이 나타남" },
  { word: "호미로 막을 것을 가래로 막는다", meaning: "작을 때 처리하지 않아 일이 커짐" },
  { word: "가는 정이 있어야 오는 정이 있다", meaning: "내가 정을 베풀어야 상대도 정을 베풂" },
  { word: "고양이 목에 방울 달기", meaning: "필요하지만 실행하기 어려운 일" },
  { word: "구관이 명관", meaning: "경험 있는 옛사람이 더 나을 수 있음" },
  { word: "꿀 먹은 벙어리", meaning: "말해야 할 때 아무 말도 못 함" },
  { word: "남의 떡이 더 커 보인다", meaning: "남의 것이 더 좋아 보임" },
  { word: "눈 가리고 아웅", meaning: "얕은수로 남을 속이려 함" },
  { word: "도토리 키 재기", meaning: "서로 비슷비슷해 견줄 의미가 없음" },
  { word: "번갯불에 콩 볶아 먹겠다", meaning: "성격이나 행동이 매우 급함" },
  { word: "불난 집에 부채질한다", meaning: "어려운 처지를 더 악화시킴" },
  { word: "새 발의 피", meaning: "아주 적은 양" },
  { word: "시루에 물 붓기", meaning: "아무리 해도 보람이 없음" },
  { word: "엎친 데 덮친 격", meaning: "나쁜 일이 겹쳐 일어남" },
  { word: "우는 아이 젖 준다", meaning: "요구해야 얻을 수 있음" },
];

const proverbState = {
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

const proverbEls = {};

function initProverbGame() {
  proverbEls.homeView = document.querySelector("#homeView");
  proverbEls.views = [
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
  proverbEls.proverbView = document.querySelector("#proverbView");
  proverbEls.open = document.querySelector("#openProverb");
  proverbEls.back = document.querySelector("#backHomeFromProverb");
  proverbEls.decreaseTime = document.querySelector("#decreaseProverbTime");
  proverbEls.increaseTime = document.querySelector("#increaseProverbTime");
  proverbEls.duration = document.querySelector("#proverbDuration");
  proverbEls.next = document.querySelector("#nextProverb");
  proverbEls.shuffle = document.querySelector("#shuffleProverb");
  proverbEls.pass = document.querySelector("#passProverb");
  proverbEls.skip = document.querySelector("#skipProverb");
  proverbEls.resultBox = document.querySelector("#proverbResultBox");
  proverbEls.count = document.querySelector("#proverbCount");
  proverbEls.word = document.querySelector("#proverbWord");
  proverbEls.meaning = document.querySelector("#proverbMeaning");
  proverbEls.meaningList = document.querySelector("#proverbMeaningList");

  if (!proverbEls.open) return;

  proverbEls.open.addEventListener("click", showProverbView);
  proverbEls.back.addEventListener("click", showProverbHome);
  proverbEls.decreaseTime.addEventListener("click", () => setProverbDuration(proverbState.durationMs - PROVERB_DURATION_STEP_MS));
  proverbEls.increaseTime.addEventListener("click", () => setProverbDuration(proverbState.durationMs + PROVERB_DURATION_STEP_MS));
  proverbEls.next.addEventListener("click", nextProverb);
  proverbEls.shuffle.addEventListener("click", resetProverbDeck);
  proverbEls.pass.addEventListener("click", passProverb);
  proverbEls.skip.addEventListener("click", skipProverb);

  prepareProverbMatch();
  renderProverb();
}

function showProverbView() {
  proverbEls.homeView.classList.add("hidden");
  proverbEls.views.forEach((view) => view?.classList.add("hidden"));
  proverbEls.proverbView.classList.remove("hidden");
  renderProverb();
}

function showProverbHome() {
  stopProverbLoop();
  proverbState.running = false;
  proverbEls.proverbView.classList.add("hidden");
  proverbEls.homeView.classList.remove("hidden");
  renderProverb();
}

function resetProverbDeck() {
  stopProverbLoop();
  prepareProverbMatch();
  renderProverb();
  setProverbMessage("새 대결", "1라운드와 2라운드 문제를 50개씩 나눴습니다.");
}

function prepareProverbMatch() {
  const shuffled = shuffleProverb(PROVERBS);
  proverbState.roundDecks = [shuffled.slice(0, 50), shuffled.slice(50, 100)];
  proverbState.deck = [];
  proverbState.current = null;
  proverbState.currentRound = 1;
  proverbState.shownCount = 0;
  proverbState.passCount = 0;
  proverbState.skipCount = 0;
  proverbState.history = [];
  proverbState.roundHistories = [[], []];
  proverbState.roundScores = [null, null];
  proverbState.endedRound = 0;
  proverbState.running = false;
  proverbState.ended = false;
  proverbState.matchEnded = false;
  proverbState.startedAt = 0;
}

function setProverbDuration(nextDurationMs) {
  if (proverbState.running) return;
  proverbState.durationMs = Math.max(PROVERB_MIN_DURATION_MS, Math.min(PROVERB_MAX_DURATION_MS, nextDurationMs));
  renderProverb();
}

function nextProverb() {
  if (!proverbState.running) {
    startProverbRound();
    return;
  }

  skipProverb();
}

function startProverbRound() {
  stopProverbLoop();
  if (proverbState.matchEnded) prepareProverbMatch();
  if (proverbState.roundDecks[0].length === 0 && proverbState.roundDecks[1].length === 0) prepareProverbMatch();
  proverbState.deck = [...proverbState.roundDecks[proverbState.currentRound - 1]];
  proverbState.current = null;
  proverbState.shownCount = 0;
  proverbState.passCount = 0;
  proverbState.skipCount = 0;
  proverbState.history = [];
  proverbState.running = true;
  proverbState.ended = false;
  proverbState.startedAt = performance.now();
  drawNextProverb();
  tickProverbTimer();
  setProverbMessage(`${proverbState.currentRound}라운드 진행 중`, "뜻은 끝난 뒤에 공개됩니다.");
}

function drawNextProverb() {
  if (proverbState.deck.length === 0) {
    finishProverbRound();
    return;
  }

  proverbState.current = proverbState.deck.pop();
  proverbState.shownCount += 1;
  renderProverb();
}

function passProverb() {
  if (!proverbState.running || !proverbState.current) return;

  proverbState.passCount += 1;
  proverbState.history.push({ ...proverbState.current, result: "통과" });
  proverbState.current = null;
  drawNextProverb();
}

function skipProverb() {
  if (!proverbState.running || !proverbState.current) return;

  proverbState.skipCount += 1;
  proverbState.history.push({ ...proverbState.current, result: "스킵" });
  proverbState.current = null;
  drawNextProverb();
}

function stopProverbLoop() {
  if (proverbState.animationFrame) cancelAnimationFrame(proverbState.animationFrame);
  proverbState.animationFrame = null;
}

function tickProverbTimer() {
  if (!proverbState.running) return;

  const elapsed = performance.now() - proverbState.startedAt;
  const remainingMs = Math.max(0, proverbState.durationMs - elapsed);
  proverbEls.count.textContent = `${proverbState.currentRound}라운드 · ${formatProverbDuration(remainingMs)} · 통과 ${proverbState.passCount} · 스킵 ${proverbState.skipCount}`;

  if (remainingMs <= 0) {
    finishProverbRound();
    return;
  }

  proverbState.animationFrame = requestAnimationFrame(tickProverbTimer);
}

function finishProverbRound() {
  stopProverbLoop();

  if (proverbState.current) {
    proverbState.history.push({ ...proverbState.current, result: "미답" });
  }

  const roundIndex = proverbState.currentRound - 1;
  proverbState.roundHistories[roundIndex] = [...proverbState.history];
  proverbState.roundScores[roundIndex] = proverbState.passCount;
  proverbState.endedRound = proverbState.currentRound;
  proverbState.current = null;
  proverbState.running = false;
  proverbState.ended = true;

  if (proverbState.currentRound === 2) {
    proverbState.matchEnded = true;
  }

  renderProverb();
  if (proverbState.matchEnded) {
    setProverbMessage("최종 결과", getProverbMatchResultText());
    fireProverbFanfare(getProverbWinnerPopupText());
    return;
  }

  setProverbMessage("1라운드 종료", `1라운드 ${proverbState.passCount}개 통과. 다음은 2라운드입니다.`);
  fireProverbFanfare(`1라운드 ${proverbState.passCount}개!`);
}

function renderProverb() {
  const durationText = formatProverbDuration(proverbState.durationMs);
  proverbEls.duration.textContent = durationText;
  proverbEls.decreaseTime.disabled = proverbState.running || proverbState.durationMs <= PROVERB_MIN_DURATION_MS;
  proverbEls.increaseTime.disabled = proverbState.running || proverbState.durationMs >= PROVERB_MAX_DURATION_MS;
  proverbEls.pass.disabled = !proverbState.running || !proverbState.current;
  proverbEls.skip.disabled = !proverbState.running || !proverbState.current;
  proverbEls.meaningList.innerHTML = "";
  proverbEls.meaningList.classList.add("hidden");

  if (proverbState.ended) {
    proverbEls.next.textContent = proverbState.matchEnded ? "새 대결 시작" : "2라운드 시작";
    proverbEls.count.textContent = `${proverbState.endedRound}라운드 종료 · 통과 ${proverbState.passCount} · 스킵 ${proverbState.skipCount}`;
    proverbEls.word.textContent = proverbState.matchEnded ? getProverbMatchResultText() : `${proverbState.passCount}개`;
    proverbEls.meaning.textContent = "아래에서 이번 라운드 제시어의 뜻을 확인하세요.";
    renderProverbMeanings();
    if (!proverbState.matchEnded) proverbState.currentRound = 2;
    return;
  }

  if (!proverbState.current) {
    proverbEls.next.textContent = `${proverbState.currentRound}라운드 시작`;
    proverbEls.count.textContent = `${durationText} · ${proverbState.currentRound}라운드 대기 중`;
    proverbEls.word.textContent = "준비";
    proverbEls.meaning.textContent = "뜻은 라운드가 끝난 뒤에만 공개됩니다.";
    setProverbMessage("제시어", `${proverbState.currentRound}라운드 시작을 눌러 라운드를 시작하세요.`);
    return;
  }

  proverbEls.next.textContent = "다음 문제";
  proverbEls.count.textContent = `${durationText} · ${proverbState.currentRound}라운드`;
  proverbEls.word.textContent = proverbState.current.word;
  proverbEls.meaning.textContent = "뜻은 라운드가 끝난 뒤에만 공개됩니다.";
}

function renderProverbMeanings() {
  proverbEls.meaningList.classList.remove("hidden");

  proverbState.history.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "proverb-meaning-row";

    const title = document.createElement("strong");
    title.textContent = `${index + 1}. ${item.word} · ${item.result}`;

    const meaning = document.createElement("span");
    meaning.textContent = item.meaning;

    row.append(title, meaning);
    proverbEls.meaningList.append(row);
  });
}

function getProverbMatchResultText() {
  const first = proverbState.roundScores[0] ?? 0;
  const second = proverbState.roundScores[1] ?? 0;
  if (first === second) return `무승부! 1라운드 ${first}개, 2라운드 ${second}개`;
  return first > second ? `1라운드 승리! ${first}개 vs ${second}개` : `2라운드 승리! ${second}개 vs ${first}개`;
}

function getProverbWinnerPopupText() {
  const first = proverbState.roundScores[0] ?? 0;
  const second = proverbState.roundScores[1] ?? 0;
  if (first === second) return "무승부!";
  return first > second ? "1라운드 승리!" : "2라운드 승리!";
}

function setProverbMessage(label, message) {
  proverbEls.resultBox.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = label;

  const messageEl = document.createElement("strong");
  messageEl.textContent = message;

  proverbEls.resultBox.append(labelEl, messageEl);
}

function formatProverbDuration(durationMs) {
  const totalSeconds = Math.ceil(durationMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function shuffleProverb(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function fireProverbFanfare(message) {
  if (typeof triggerFanfare === "function") {
    triggerFanfare(message);
  }
}

initProverbGame();
