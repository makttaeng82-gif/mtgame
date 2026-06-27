const blackjackState = {
  deck: [],
  hands: {
    dealer: [],
    teamOne: [],
    teamTwo: [],
  },
  statuses: {
    teamOne: "playing",
    teamTwo: "waiting",
  },
  currentTeam: "teamOne",
  running: false,
  dealerRevealed: false,
};

const blackjackEls = {};
const BLACKJACK_TEAMS = ["teamOne", "teamTwo"];
const BLACKJACK_LABELS = {
  teamOne: "1팀",
  teamTwo: "2팀",
  dealer: "딜러",
};

function initBlackjackGame() {
  blackjackEls.homeView = document.querySelector("#homeView");
  blackjackEls.views = [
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
  blackjackEls.blackjackView = document.querySelector("#blackjackView");
  blackjackEls.open = document.querySelector("#openBlackjack");
  blackjackEls.back = document.querySelector("#backHomeFromBlackjack");
  blackjackEls.start = document.querySelector("#startBlackjack");
  blackjackEls.hit = document.querySelector("#hitBlackjack");
  blackjackEls.stand = document.querySelector("#standBlackjack");
  blackjackEls.resultBox = document.querySelector("#blackjackResultBox");
  blackjackEls.phase = document.querySelector("#blackjackPhase");
  blackjackEls.turn = document.querySelector("#blackjackTurn");
  blackjackEls.hint = document.querySelector("#blackjackHint");
  blackjackEls.dealerScore = document.querySelector("#dealerScore");
  blackjackEls.teamOneScore = document.querySelector("#teamOneScore");
  blackjackEls.teamTwoScore = document.querySelector("#teamTwoScore");
  blackjackEls.dealerCards = document.querySelector("#dealerCards");
  blackjackEls.teamOneCards = document.querySelector("#teamOneCards");
  blackjackEls.teamTwoCards = document.querySelector("#teamTwoCards");
  blackjackEls.dealerHand = document.querySelector("#dealerHand");
  blackjackEls.teamOneHand = document.querySelector("#teamOneHand");
  blackjackEls.teamTwoHand = document.querySelector("#teamTwoHand");

  if (!blackjackEls.open) return;

  blackjackEls.open.addEventListener("click", showBlackjackView);
  blackjackEls.back.addEventListener("click", showBlackjackHome);
  blackjackEls.start.addEventListener("click", startBlackjackRound);
  blackjackEls.hit.addEventListener("click", hitBlackjack);
  blackjackEls.stand.addEventListener("click", standBlackjack);
  renderBlackjack();
}

function showBlackjackView() {
  blackjackEls.homeView.classList.add("hidden");
  blackjackEls.views.forEach((view) => view?.classList.add("hidden"));
  blackjackEls.blackjackView.classList.remove("hidden");
  renderBlackjack();
}

function showBlackjackHome() {
  blackjackState.running = false;
  blackjackEls.blackjackView.classList.add("hidden");
  blackjackEls.homeView.classList.remove("hidden");
  renderBlackjack();
}

function startBlackjackRound() {
  blackjackState.deck = createBlackjackDeck();
  blackjackState.hands = {
    dealer: [drawBlackjackCard(), drawBlackjackCard()],
    teamOne: [drawBlackjackCard(), drawBlackjackCard()],
    teamTwo: [drawBlackjackCard(), drawBlackjackCard()],
  };
  blackjackState.statuses = {
    teamOne: "playing",
    teamTwo: "waiting",
  };
  blackjackState.currentTeam = "teamOne";
  blackjackState.running = true;
  blackjackState.dealerRevealed = false;
  setBlackjackMessage("라운드 시작", "1팀 차례입니다. 21을 넘기지 않게 선택하세요.");
  checkBlackjackAutoStand();
  renderBlackjack();
}

function hitBlackjack() {
  if (!blackjackState.running) return;

  const team = blackjackState.currentTeam;
  blackjackState.hands[team].push(drawBlackjackCard());
  const score = getBlackjackScore(blackjackState.hands[team]);

  if (score > 21) {
    blackjackState.statuses[team] = "bust";
    setBlackjackMessage("버스트", `${BLACKJACK_LABELS[team]}이 21을 넘었습니다.`);
    moveToNextBlackjackTeam();
    return;
  }

  if (score === 21) {
    blackjackState.statuses[team] = "stand";
    setBlackjackMessage("21", `${BLACKJACK_LABELS[team]}이 21로 멈춥니다.`);
    moveToNextBlackjackTeam();
    return;
  }

  setBlackjackMessage(`${BLACKJACK_LABELS[team]} 히트`, `현재 점수는 ${score}입니다.`);
  renderBlackjack();
}

function standBlackjack() {
  if (!blackjackState.running) return;

  const team = blackjackState.currentTeam;
  blackjackState.statuses[team] = "stand";
  setBlackjackMessage("스탠드", `${BLACKJACK_LABELS[team]}이 현재 점수로 멈춥니다.`);
  moveToNextBlackjackTeam();
}

function moveToNextBlackjackTeam() {
  const currentIndex = BLACKJACK_TEAMS.indexOf(blackjackState.currentTeam);
  const nextTeam = BLACKJACK_TEAMS.slice(currentIndex + 1).find((team) => blackjackState.statuses[team] === "waiting");

  if (nextTeam) {
    blackjackState.currentTeam = nextTeam;
    blackjackState.statuses[nextTeam] = "playing";
    setBlackjackMessage(`${BLACKJACK_LABELS[nextTeam]} 차례`, "히트 또는 스탠드를 선택하세요.");
    checkBlackjackAutoStand();
    renderBlackjack();
    return;
  }

  finishBlackjackRound();
}

function finishBlackjackRound() {
  blackjackState.dealerRevealed = true;

  while (getBlackjackScore(blackjackState.hands.dealer) < 17) {
    blackjackState.hands.dealer.push(drawBlackjackCard());
  }

  blackjackState.running = false;
  const winners = getBlackjackWinners();
  renderBlackjack();

  if (winners.length === 0) {
    setBlackjackMessage("라운드 결과", "딜러 승리!");
    fireBlackjackFanfare("딜러 승리!!");
    return;
  }

  const winnerText = winners.map((team) => BLACKJACK_LABELS[team]).join(", ");
  setBlackjackMessage("라운드 결과", `${winnerText} 승리!`);
  fireBlackjackFanfare(`${winnerText} 승리!!`);
}

function checkBlackjackAutoStand() {
  const team = blackjackState.currentTeam;
  if (getBlackjackScore(blackjackState.hands[team]) === 21) {
    blackjackState.statuses[team] = "stand";
    moveToNextBlackjackTeam();
  }
}

function getBlackjackWinners() {
  const dealerScore = getBlackjackScore(blackjackState.hands.dealer);
  const dealerBust = dealerScore > 21;

  return BLACKJACK_TEAMS.filter((team) => {
    const score = getBlackjackScore(blackjackState.hands[team]);
    if (score > 21) return false;
    if (dealerBust) return true;
    return score > dealerScore;
  });
}

function createBlackjackDeck() {
  const suits = ["♠", "♥", "♦", "♣"];
  const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const deck = suits.flatMap((suit) => ranks.map((rank) => ({ suit, rank })));

  for (let index = deck.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [deck[index], deck[randomIndex]] = [deck[randomIndex], deck[index]];
  }

  return deck;
}

function drawBlackjackCard() {
  return blackjackState.deck.pop();
}

function getBlackjackScore(hand) {
  let score = 0;
  let aceCount = 0;

  hand.forEach((card) => {
    if (card.rank === "A") {
      score += 11;
      aceCount += 1;
    } else if (["J", "Q", "K"].includes(card.rank)) {
      score += 10;
    } else {
      score += Number(card.rank);
    }
  });

  while (score > 21 && aceCount > 0) {
    score -= 10;
    aceCount -= 1;
  }

  return score;
}

function renderBlackjack() {
  renderBlackjackHand("dealer", blackjackEls.dealerCards, blackjackEls.dealerScore);
  renderBlackjackHand("teamOne", blackjackEls.teamOneCards, blackjackEls.teamOneScore);
  renderBlackjackHand("teamTwo", blackjackEls.teamTwoCards, blackjackEls.teamTwoScore);
  renderBlackjackStatus();
}

function renderBlackjackStatus() {
  blackjackEls.hit.disabled = !blackjackState.running;
  blackjackEls.stand.disabled = !blackjackState.running;
  blackjackEls.teamOneHand.classList.toggle("active", blackjackState.running && blackjackState.currentTeam === "teamOne");
  blackjackEls.teamTwoHand.classList.toggle("active", blackjackState.running && blackjackState.currentTeam === "teamTwo");
  blackjackEls.dealerHand.classList.toggle("active", blackjackState.dealerRevealed && !blackjackState.running);

  if (!blackjackState.running) {
    blackjackEls.phase.textContent = blackjackState.dealerRevealed ? "RESULT" : "READY";
    blackjackEls.turn.textContent = blackjackState.dealerRevealed ? "라운드 종료" : "라운드 대기";
    blackjackEls.hint.textContent = "새 라운드를 누르면 1팀부터 시작합니다.";
    return;
  }

  blackjackEls.phase.textContent = "TURN";
  blackjackEls.turn.textContent = `${BLACKJACK_LABELS[blackjackState.currentTeam]} 차례`;
  blackjackEls.hint.textContent = "히트로 더 받거나 스탠드로 멈추세요.";
}

function renderBlackjackHand(handKey, container, scoreEl) {
  container.innerHTML = "";
  const hand = blackjackState.hands[handKey] || [];
  const shouldHideDealerCard = handKey === "dealer" && !blackjackState.dealerRevealed && hand.length > 0;

  hand.forEach((card, index) => {
    const cardEl = document.createElement("div");
    const hidden = shouldHideDealerCard && index === 1;
    cardEl.className = `blackjack-card${hidden ? " hidden-card" : ""}${isRedBlackjackCard(card) ? " red" : ""}`;
    cardEl.textContent = hidden ? "?" : `${card.rank}${card.suit}`;
    container.append(cardEl);
  });

  if (hand.length === 0) {
    const empty = document.createElement("div");
    empty.className = "blackjack-card empty";
    empty.textContent = "-";
    container.append(empty);
  }

  scoreEl.textContent = shouldHideDealerCard ? "?" : getBlackjackScore(hand);
}

function isRedBlackjackCard(card) {
  return card.suit === "♥" || card.suit === "♦";
}

function setBlackjackMessage(label, message) {
  blackjackEls.resultBox.innerHTML = "";

  const labelEl = document.createElement("span");
  labelEl.textContent = label;

  const messageEl = document.createElement("strong");
  messageEl.textContent = message;

  blackjackEls.resultBox.append(labelEl, messageEl);
}

function fireBlackjackFanfare(message) {
  if (typeof triggerFanfare === "function") {
    triggerFanfare(message);
  }
}

initBlackjackGame();
