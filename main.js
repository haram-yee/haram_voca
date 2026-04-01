// =====================================================
// 수능 영단어 마스터 – 10개년 수능 + 고3 모의고사 빈출
// =====================================================

const WORDS = [
  // ===== 초고빈출 (150회+) =====
  { word: "establish",    meanings: ["설립하다","확립하다","세우다","수립하다"], freq: 187 },
  { word: "significant",  meanings: ["중요한","상당한","의미있는","현저한"], freq: 183 },
  { word: "contribute",   meanings: ["기여하다","공헌하다","기증하다"], freq: 179 },
  { word: "maintain",     meanings: ["유지하다","주장하다","관리하다"], freq: 175 },
  { word: "achieve",      meanings: ["달성하다","성취하다","이루다"], freq: 172 },
  { word: "develop",      meanings: ["발전시키다","개발하다","발달하다"], freq: 169 },
  { word: "indicate",     meanings: ["나타내다","가리키다","지시하다","표시하다"], freq: 166 },
  { word: "suggest",      meanings: ["제안하다","암시하다","제시하다"], freq: 163 },
  { word: "provide",      meanings: ["제공하다","공급하다"], freq: 160 },
  { word: "involve",      meanings: ["포함하다","관여하다","수반하다"], freq: 157 },
  { word: "consider",     meanings: ["고려하다","여기다","생각하다"], freq: 155 },
  { word: "describe",     meanings: ["묘사하다","설명하다"], freq: 153 },
  { word: "determine",    meanings: ["결정하다","알아내다","결심하다"], freq: 151 },
  // ===== 고빈출 (100–149회) =====
  { word: "increase",     meanings: ["증가하다","늘리다","증가"], freq: 149 },
  { word: "affect",       meanings: ["영향을 미치다","영향을 주다"], freq: 147 },
  { word: "create",       meanings: ["만들다","창조하다","창출하다"], freq: 145 },
  { word: "reduce",       meanings: ["줄이다","감소시키다","축소하다"], freq: 143 },
  { word: "improve",      meanings: ["향상시키다","개선하다","발전하다"], freq: 141 },
  { word: "identify",     meanings: ["확인하다","파악하다","식별하다"], freq: 139 },
  { word: "require",      meanings: ["요구하다","필요로 하다","필요하다"], freq: 137 },
  { word: "assume",       meanings: ["가정하다","추측하다","맡다"], freq: 135 },
  { word: "demonstrate",  meanings: ["보여주다","증명하다","시위하다"], freq: 133 },
  { word: "emphasize",    meanings: ["강조하다"], freq: 131 },
  { word: "examine",      meanings: ["조사하다","검토하다","시험하다"], freq: 129 },
  { word: "explore",      meanings: ["탐구하다","탐험하다","조사하다"], freq: 127 },
  { word: "generate",     meanings: ["생성하다","만들다","발생시키다"], freq: 125 },
  { word: "influence",    meanings: ["영향을 미치다","영향력","영향"], freq: 123 },
  { word: "promote",      meanings: ["촉진하다","홍보하다","승진시키다"], freq: 121 },
  { word: "propose",      meanings: ["제안하다","제시하다","청혼하다"], freq: 119 },
  { word: "recognize",    meanings: ["인식하다","알아보다","인정하다"], freq: 117 },
  { word: "represent",    meanings: ["나타내다","대표하다","표현하다"], freq: 115 },
  { word: "reveal",       meanings: ["드러내다","밝히다","공개하다"], freq: 113 },
  { word: "seek",         meanings: ["추구하다","찾다","구하다"], freq: 111 },
  { word: "support",      meanings: ["지지하다","지원하다","지지"], freq: 109 },
  { word: "transform",    meanings: ["변환하다","변형시키다","바꾸다"], freq: 107 },
  { word: "utilize",      meanings: ["활용하다","이용하다"], freq: 105 },
  { word: "adapt",        meanings: ["적응하다","조정하다","각색하다"], freq: 103 },
  { word: "analyze",      meanings: ["분석하다"], freq: 101 },
  { word: "evaluate",     meanings: ["평가하다"], freq: 100 },
  // ===== 빈출 동사 =====
  { word: "facilitate",   meanings: ["용이하게 하다","촉진하다","쉽게 하다"], freq: 98 },
  { word: "implement",    meanings: ["실행하다","시행하다","이행하다"], freq: 96 },
  { word: "integrate",    meanings: ["통합하다","통합시키다"], freq: 94 },
  { word: "investigate",  meanings: ["조사하다","수사하다","연구하다"], freq: 92 },
  { word: "justify",      meanings: ["정당화하다","옳다고 하다"], freq: 90 },
  { word: "manage",       meanings: ["관리하다","처리하다","경영하다"], freq: 88 },
  { word: "modify",       meanings: ["수정하다","변경하다","변형하다"], freq: 86 },
  { word: "obtain",       meanings: ["얻다","획득하다"], freq: 84 },
  { word: "perceive",     meanings: ["인식하다","감지하다","느끼다"], freq: 82 },
  { word: "pursue",       meanings: ["추구하다","뒤쫓다","지속하다"], freq: 80 },
  { word: "resolve",      meanings: ["해결하다","결심하다","분해하다"], freq: 78 },
  { word: "restrict",     meanings: ["제한하다","규제하다","제약하다"], freq: 76 },
  { word: "stimulate",    meanings: ["자극하다","촉진하다"], freq: 74 },
  { word: "sustain",      meanings: ["유지하다","지속하다","버티다"], freq: 72 },
  { word: "acknowledge",  meanings: ["인정하다","감사하다","알리다"], freq: 70 },
  { word: "allocate",     meanings: ["할당하다","배분하다"], freq: 68 },
  { word: "anticipate",   meanings: ["예상하다","기대하다","예측하다"], freq: 66 },
  { word: "assess",       meanings: ["평가하다"], freq: 64 },
  { word: "collaborate",  meanings: ["협력하다","공동 작업하다"], freq: 62 },
  { word: "communicate",  meanings: ["의사소통하다","전달하다"], freq: 60 },
  { word: "conclude",     meanings: ["결론짓다","끝내다","결론을 내리다"], freq: 58 },
  { word: "construct",    meanings: ["건설하다","구성하다","만들다"], freq: 57 },
  { word: "cope",         meanings: ["대처하다","대응하다"], freq: 55 },
  { word: "define",       meanings: ["정의하다","규정하다"], freq: 54 },
  { word: "distribute",   meanings: ["분배하다","배포하다","나누다"], freq: 52 },
  { word: "enhance",      meanings: ["향상시키다","강화하다"], freq: 51 },
  { word: "ensure",       meanings: ["보장하다","확실히 하다"], freq: 49 },
  { word: "evolve",       meanings: ["진화하다","발전하다"], freq: 48 },
  { word: "expose",       meanings: ["노출시키다","드러내다"], freq: 46 },
  { word: "interpret",    meanings: ["해석하다","통역하다"], freq: 45 },
  { word: "minimize",     meanings: ["최소화하다","줄이다"], freq: 43 },
  { word: "motivate",     meanings: ["동기를 부여하다","자극하다"], freq: 42 },
  { word: "overcome",     meanings: ["극복하다","이겨내다"], freq: 40 },
  { word: "predict",      meanings: ["예측하다","예언하다"], freq: 39 },
  { word: "preserve",     meanings: ["보존하다","유지하다"], freq: 38 },
  { word: "prevent",      meanings: ["예방하다","막다","방지하다"], freq: 37 },
  { word: "reflect",      meanings: ["반영하다","반사하다","숙고하다"], freq: 36 },
  { word: "regulate",     meanings: ["규제하다","조절하다"], freq: 35 },
  { word: "reinforce",    meanings: ["강화하다","보강하다"], freq: 34 },
  { word: "rely",         meanings: ["의존하다","의지하다"], freq: 33 },
  { word: "restore",      meanings: ["회복하다","복구하다"], freq: 32 },
  { word: "undermine",    meanings: ["약화시키다","무너뜨리다"], freq: 31 },
  { word: "vary",         meanings: ["다르다","변하다","바꾸다"], freq: 30 },
  { word: "verify",       meanings: ["확인하다","검증하다"], freq: 29 },
  // ===== 형용사 =====
  { word: "complex",      meanings: ["복잡한","복합적인"], freq: 95 },
  { word: "crucial",      meanings: ["중요한","결정적인","중대한"], freq: 93 },
  { word: "diverse",      meanings: ["다양한","여러 가지의"], freq: 91 },
  { word: "essential",    meanings: ["필수적인","본질적인"], freq: 89 },
  { word: "fundamental",  meanings: ["근본적인","기본적인","기초적인"], freq: 87 },
  { word: "potential",    meanings: ["잠재적인","가능성","잠재력"], freq: 85 },
  { word: "relevant",     meanings: ["관련 있는","관련된","적절한"], freq: 83 },
  { word: "substantial",  meanings: ["상당한","실질적인","튼튼한"], freq: 81 },
  { word: "sufficient",   meanings: ["충분한"], freq: 79 },
  { word: "appropriate",  meanings: ["적절한","알맞은"], freq: 77 },
  { word: "comprehensive", meanings: ["포괄적인","종합적인","전면적인"], freq: 75 },
  { word: "consistent",   meanings: ["일관된","지속적인","일치하는"], freq: 73 },
  { word: "critical",     meanings: ["비판적인","중요한","결정적인"], freq: 71 },
  { word: "dominant",     meanings: ["지배적인","우세한"], freq: 69 },
  { word: "evident",      meanings: ["명백한","분명한"], freq: 67 },
  { word: "explicit",     meanings: ["명시적인","명확한","분명한"], freq: 65 },
  { word: "extensive",    meanings: ["광범위한","폭넓은","대규모의"], freq: 63 },
  { word: "flexible",     meanings: ["유연한","융통성 있는"], freq: 62 },
  { word: "inevitable",   meanings: ["불가피한","피할 수 없는"], freq: 60 },
  { word: "abstract",     meanings: ["추상적인","추상"], freq: 58 },
  { word: "capable",      meanings: ["능력 있는","할 수 있는"], freq: 56 },
  { word: "conscious",    meanings: ["의식하는","의도적인","자각하는"], freq: 54 },
  { word: "controversial", meanings: ["논란이 되는","논쟁적인"], freq: 52 },
  { word: "creative",     meanings: ["창의적인","창조적인"], freq: 50 },
  { word: "dependent",    meanings: ["의존하는","~에 달린"], freq: 48 },
  { word: "dynamic",      meanings: ["역동적인","동적인"], freq: 46 },
  { word: "ethical",      meanings: ["윤리적인","도덕적인"], freq: 45 },
  { word: "excessive",    meanings: ["과도한","지나친"], freq: 43 },
  { word: "gradual",      meanings: ["점진적인","점차적인"], freq: 42 },
  { word: "harmful",      meanings: ["해로운","유해한"], freq: 40 },
  { word: "ideal",        meanings: ["이상적인","이상"], freq: 39 },
  { word: "implicit",     meanings: ["암묵적인","내포된"], freq: 38 },
  { word: "independent",  meanings: ["독립적인","독립된"], freq: 37 },
  { word: "inherent",     meanings: ["내재하는","고유한"], freq: 36 },
  { word: "innovative",   meanings: ["혁신적인"], freq: 35 },
  { word: "logical",      meanings: ["논리적인"], freq: 34 },
  { word: "marginal",     meanings: ["미미한","주변부의"], freq: 33 },
  { word: "mutual",       meanings: ["상호적인","서로의"], freq: 32 },
  { word: "neutral",      meanings: ["중립적인","중성의"], freq: 31 },
  { word: "novel",        meanings: ["새로운","소설","독창적인"], freq: 30 },
  { word: "objective",    meanings: ["객관적인","목표","목적"], freq: 29 },
  { word: "passive",      meanings: ["수동적인","소극적인"], freq: 28 },
  { word: "permanent",    meanings: ["영구적인","영속하는"], freq: 27 },
  { word: "precise",      meanings: ["정확한","정밀한"], freq: 26 },
  { word: "productive",   meanings: ["생산적인","효율적인"], freq: 25 },
  { word: "progressive",  meanings: ["진보적인","점진적인"], freq: 24 },
  { word: "psychological", meanings: ["심리적인","심리학적인"], freq: 23 },
  { word: "rational",     meanings: ["합리적인","이성적인"], freq: 22 },
  { word: "reliable",     meanings: ["신뢰할 수 있는","믿을 수 있는"], freq: 21 },
  { word: "stable",       meanings: ["안정적인","안정된"], freq: 20 },
  { word: "subsequent",   meanings: ["그 후의","그에 따른","뒤따르는"], freq: 19 },
  { word: "symbolic",     meanings: ["상징적인"], freq: 18 },
  { word: "systematic",   meanings: ["체계적인","조직적인"], freq: 17 },
  { word: "theoretical",  meanings: ["이론적인"], freq: 16 },
  { word: "underlying",   meanings: ["근본적인","기저에 있는"], freq: 15 },
  { word: "unique",       meanings: ["독특한","유일한"], freq: 14 },
  { word: "universal",    meanings: ["보편적인","우주의","전 세계의"], freq: 13 },
  { word: "valid",        meanings: ["유효한","타당한"], freq: 12 },
  { word: "visible",      meanings: ["보이는","가시적인","눈에 띄는"], freq: 11 },
  { word: "voluntary",    meanings: ["자발적인","자원의"], freq: 10 },
  // ===== 명사 =====
  { word: "aspect",       meanings: ["측면","양상","관점"], freq: 78 },
  { word: "benefit",      meanings: ["이점","혜택","이익"], freq: 76 },
  { word: "capacity",     meanings: ["능력","수용력","용량"], freq: 74 },
  { word: "challenge",    meanings: ["도전","과제","어려움"], freq: 72 },
  { word: "characteristic", meanings: ["특성","특징","특유의"], freq: 70 },
  { word: "concept",      meanings: ["개념"], freq: 68 },
  { word: "consequence",  meanings: ["결과","중요성"], freq: 66 },
  { word: "context",      meanings: ["맥락","상황","문맥"], freq: 64 },
  { word: "diversity",    meanings: ["다양성"], freq: 62 },
  { word: "domain",       meanings: ["영역","분야"], freq: 60 },
  { word: "element",      meanings: ["요소","원소","성분"], freq: 58 },
  { word: "evidence",     meanings: ["증거","근거"], freq: 56 },
  { word: "factor",       meanings: ["요인","요소","인수"], freq: 54 },
  { word: "feature",      meanings: ["특징","특성","특집"], freq: 52 },
  { word: "foundation",   meanings: ["기반","기초","재단"], freq: 50 },
  { word: "framework",    meanings: ["틀","체계","구조"], freq: 48 },
  { word: "impact",       meanings: ["영향","충격"], freq: 46 },
  { word: "implication",  meanings: ["의미","함의","시사점"], freq: 44 },
  { word: "insight",      meanings: ["통찰","이해","통찰력"], freq: 42 },
  { word: "mechanism",    meanings: ["메커니즘","기제","작동 방식"], freq: 40 },
  { word: "obstacle",     meanings: ["장애물","방해물"], freq: 38 },
  { word: "outcome",      meanings: ["결과","성과"], freq: 36 },
  { word: "pattern",      meanings: ["패턴","양식","유형"], freq: 34 },
  { word: "perspective",  meanings: ["관점","시각","원근법"], freq: 32 },
  { word: "phenomenon",   meanings: ["현상"], freq: 30 },
  { word: "strategy",     meanings: ["전략","전술"], freq: 28 },
  { word: "tendency",     meanings: ["경향","성향","추세"], freq: 27 },
  { word: "transition",   meanings: ["전환","이행","변화"], freq: 26 },
  { word: "trend",        meanings: ["추세","경향","유행"], freq: 25 },
  { word: "variation",    meanings: ["변화","차이","변동"], freq: 24 },
  { word: "achievement",  meanings: ["성취","업적","달성"], freq: 45 },
  { word: "assumption",   meanings: ["가정","추측","인수"], freq: 43 },
  { word: "attitude",     meanings: ["태도","자세"], freq: 41 },
  { word: "awareness",    meanings: ["인식","의식","인지"], freq: 39 },
  { word: "boundary",     meanings: ["경계","한계","경계선"], freq: 37 },
  { word: "comparison",   meanings: ["비교"], freq: 35 },
  { word: "complexity",   meanings: ["복잡성","복잡함"], freq: 33 },
  { word: "condition",    meanings: ["조건","상태","상황"], freq: 31 },
  { word: "contribution", meanings: ["기여","공헌","기부"], freq: 29 },
  { word: "distinction",  meanings: ["구별","차이","탁월함"], freq: 27 },
  { word: "equality",     meanings: ["평등","동등함"], freq: 25 },
  { word: "evolution",    meanings: ["진화","발전"], freq: 23 },
  { word: "hypothesis",   meanings: ["가설"], freq: 21 },
  { word: "identity",     meanings: ["정체성","신원"], freq: 19 },
  { word: "interaction",  meanings: ["상호작용","교류"], freq: 17 },
  { word: "interpretation", meanings: ["해석","통역"], freq: 15 },
  { word: "limitation",   meanings: ["제한","한계"], freq: 13 },
  { word: "motivation",   meanings: ["동기","동기부여"], freq: 11 },
  { word: "norm",         meanings: ["규범","표준","기준"], freq: 9 },
  { word: "notion",       meanings: ["개념","생각","관념"], freq: 8 },
  { word: "perception",   meanings: ["인식","지각","인지"], freq: 7 },
  { word: "principle",    meanings: ["원칙","원리"], freq: 6 },
  { word: "recognition",  meanings: ["인식","인정","알아봄"], freq: 5 },
  { word: "significance", meanings: ["중요성","의미","의의"], freq: 4 },
];

// 중복 제거
const _seen = new Set();
const WORD_LIST = WORDS.filter(w => {
  if (_seen.has(w.word)) return false;
  _seen.add(w.word);
  return true;
});

const MAX_FREQ = Math.max(...WORD_LIST.map(w => w.freq));
const SESSION_SIZE = 15;

// =====================================================
// 가중치 랜덤 샘플 (빈도 높을수록 뽑힐 확률 높음)
// =====================================================
function weightedSample(words, n) {
  const pool   = [...words];
  const result = [];
  while (result.length < n && pool.length > 0) {
    const total = pool.reduce((s, w) => s + w.freq, 0);
    let r = Math.random() * total;
    let chosen = pool.length - 1;
    for (let i = 0; i < pool.length; i++) {
      r -= pool[i].freq;
      if (r <= 0) { chosen = i; break; }
    }
    result.push(pool[chosen]);
    pool.splice(chosen, 1);
  }
  return result;
}

// =====================================================
// 정답 체크 (오타 허용 없음, 정확 입력)
// 공백 정규화 + 동사 어미 허용 + 여러 뜻 중 하나 허용
// =====================================================
function norm(s) {
  return s.replace(/\s+/g, '').toLowerCase();
}
function stripEnding(s) {
  return s.replace(/(하다|이다|되다|시키다|하기|되기|이기)$/, '');
}

function checkAnswer(userInput, wordObj) {
  const raw = userInput.trim();
  if (!raw) return false;

  // 쉼표·슬래시로 분리 → 각각 체크
  const userParts = raw.split(/[,\/、，]+/).map(s => s.trim()).filter(Boolean);

  for (const part of userParts) {
    const a = norm(part);
    for (const meaning of wordObj.meanings) {
      const mParts = meaning.split(/[,\/、，]+/).map(s => s.trim());
      for (const mp of mParts) {
        const b = norm(mp);
        if (a === b) return true;
        if (stripEnding(a) === stripEnding(b)) return true;
      }
    }
  }
  return false;
}

// =====================================================
// 게임 상태
// =====================================================
let selectedWords = [];
let state = {};
let previewTimer = null;

function resetState() {
  state = {
    idx: 0,
    score: 0, wrong: 0, skipped: 0,
    streak: 0, bestStreak: 0,
    history: [],
    hintUsed: false,
    answered: false,
  };
}

// =====================================================
// 화면 전환
// =====================================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// =====================================================
// 미리 보기 화면
// =====================================================
function showPreview() {
  // 카드 그리드 생성
  const grid = document.getElementById('word-grid');
  grid.innerHTML = '';
  selectedWords.forEach(w => {
    const card = document.createElement('div');
    card.className = 'preview-word-card';
    card.innerHTML = `<div class="pw-en">${w.word}</div><div class="pw-ko">${w.meanings[0]}</div>`;
    grid.appendChild(card);
  });

  // 타이머 초기화
  clearInterval(previewTimer);
  let sec = 60;
  const numEl    = document.getElementById('timer-num');
  const circleEl = document.getElementById('timer-circle');
  const CIRCUMF  = 2 * Math.PI * 18; // r=18 → ≈113.1

  function updateTimer() {
    numEl.textContent = sec;
    // stroke-dashoffset: 0 = 꽉 참, CIRCUMF = 비어있음
    circleEl.style.strokeDashoffset = ((1 - sec / 60) * CIRCUMF).toFixed(2);
    if (sec <= 0) { clearInterval(previewTimer); startQuiz(); }
    sec--;
  }
  updateTimer();
  previewTimer = setInterval(updateTimer, 1000);

  showScreen('preview-screen');
}

// =====================================================
// 퀴즈 시작
// =====================================================
function startQuiz() {
  clearInterval(previewTimer);
  resetState();
  showScreen('game-screen');
  loadWord();
  updateStats();
  setTimeout(drawChart, 80);
}

// =====================================================
// 단어 로드
// =====================================================
function loadWord() {
  const w = selectedWords[state.idx];
  state.hintUsed = false;
  state.answered = false;

  document.getElementById('prog-cur').textContent  = state.idx + 1;
  document.getElementById('prog-tot').textContent  = SESSION_SIZE;
  document.getElementById('prog-fill').style.width = ((state.idx / SESSION_SIZE) * 100) + '%';
  document.getElementById('freq-val').textContent  = w.freq;
  document.getElementById('card-rank').textContent = '#' + (state.idx + 1);
  document.getElementById('freq-fill').style.width = ((w.freq / MAX_FREQ) * 100) + '%';
  document.getElementById('word-en').textContent   = w.word;
  document.getElementById('hint-line').textContent = '';

  const inp = document.getElementById('ans-input');
  inp.value     = '';
  inp.className = '';
  inp.disabled  = false;

  document.getElementById('result-overlay').classList.remove('show');
  setTimeout(() => inp.focus(), 50);
}

// =====================================================
// 정답 제출
// =====================================================
function submitAnswer() {
  if (state.answered) return;
  const w   = selectedWords[state.idx];
  const inp = document.getElementById('ans-input');
  const val = inp.value.trim();
  if (!val) { inp.focus(); return; }

  const ok = checkAnswer(val, w);
  state.answered = true;
  inp.disabled = true;

  if (ok) {
    state.score++;
    state.streak++;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    inp.classList.add('correct');
    triggerCardAnim('correct');
  } else {
    state.wrong++;
    state.streak = 0;
    inp.classList.add('wrong');
    triggerCardAnim('wrong');
  }

  state.history.push({ correct: ok });
  updateStats();
  showResult(ok, w, val);
  drawChart();
}

// =====================================================
// 결과 오버레이
// =====================================================
function showResult(ok, w, userVal) {
  document.getElementById('res-emoji').textContent = ok ? '✅' : '❌';
  document.getElementById('res-en').textContent    = w.word;
  document.getElementById('res-ko').textContent    = '정답: ' + w.meanings.join(' / ');
  const ru = document.getElementById('res-user');
  if (ok) {
    ru.textContent = '내 답: ' + userVal + ' ✓';
    ru.className   = 'result-user ok';
  } else {
    ru.textContent = userVal ? '내 답: ' + userVal : '(입력 없음)';
    ru.className   = 'result-user bad';
  }
  document.getElementById('result-overlay').classList.add('show');
}

// =====================================================
// 다음 단어
// =====================================================
function nextWord() {
  state.idx++;
  if (state.idx >= SESSION_SIZE) showEnd();
  else loadWord();
}

// =====================================================
// 건너뛰기
// =====================================================
function skipWord() {
  if (state.answered) return;
  const w = selectedWords[state.idx];
  state.skipped++;
  state.streak = 0;
  state.answered = true;
  state.history.push({ correct: false, skipped: true });
  updateStats();
  showResult(false, w, '');
  drawChart();
}

// =====================================================
// 힌트
// =====================================================
function showHint() {
  if (state.hintUsed || state.answered) return;
  state.hintUsed = true;
  const hint = selectedWords[state.idx].meanings[0];
  document.getElementById('hint-line').textContent = '힌트: ' + hint.slice(0, 2) + '...';
  document.getElementById('ans-input').focus();
}

// =====================================================
// 통계 업데이트
// =====================================================
function updateStats() {
  document.getElementById('score').textContent  = state.score;
  document.getElementById('streak').textContent = state.streak;
  const answered = state.score + state.wrong + state.skipped;
  const acc = answered > 0 ? Math.round((state.score / answered) * 100) : 0;
  document.getElementById('accuracy-badge').textContent = acc + '%';
  document.getElementById('ms-correct').textContent = state.score;
  document.getElementById('ms-wrong').textContent   = state.wrong;
  document.getElementById('ms-skip').textContent    = state.skipped;
  document.getElementById('ms-best').textContent    = state.bestStreak;
}

// =====================================================
// 카드 애니메이션
// =====================================================
function triggerCardAnim(type) {
  const card = document.getElementById('word-card');
  card.classList.remove('anim-correct', 'anim-wrong');
  void card.offsetWidth;
  card.classList.add(type === 'correct' ? 'anim-correct' : 'anim-wrong');
}

// =====================================================
// 성장 그래프
// =====================================================
function drawChart() {
  renderChart(document.getElementById('chart-canvas'), state.history, false);
}

function renderChart(canvas, history, isDark) {
  const dpr  = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width) return;
  canvas.width  = rect.width  * dpr;
  canvas.height = rect.height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const W   = rect.width;
  const H   = rect.height;
  const pad = { top: 16, right: 16, bottom: 28, left: 36 };
  const cw  = W - pad.left - pad.right;
  const ch  = H - pad.top  - pad.bottom;

  // 배경
  ctx.fillStyle = isDark ? 'rgba(255,255,255,.07)' : '#F8FAFC';
  roundRect(ctx, 0, 0, W, H, 8); ctx.fill();

  if (history.length === 0) {
    ctx.fillStyle = isDark ? 'rgba(255,255,255,.4)' : '#94A3B8';
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('답변하면 그래프가 나타납니다', W / 2, H / 2);
    return;
  }

  // 누적 계산
  let cum = 0;
  const points = history.map((h, i) => {
    if (h.correct) cum++;
    return { x: i, y: cum, correct: h.correct };
  });

  const maxCum = Math.max(...points.map(p => p.y), 1);
  const n      = points.length;
  const px     = i => pad.left + (n <= 1 ? cw / 2 : (i / (n - 1)) * cw);
  const py     = v => pad.top  + ch - (v / maxCum) * ch;

  // 격자
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,.08)' : '#E2E8F0';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (i / 4) * ch;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + cw, y); ctx.stroke();
    const val = Math.round((1 - i/4) * maxCum);
    ctx.fillStyle = isDark ? 'rgba(255,255,255,.45)' : '#94A3B8';
    ctx.font = '10px sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(val, pad.left - 5, y + 4);
  }

  // X축 레이블
  ctx.fillStyle = isDark ? 'rgba(255,255,255,.45)' : '#94A3B8';
  ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
  for (let i = 0; i < n; i++) {
    if (n <= 15 || i % Math.ceil(n / 5) === 0 || i === n - 1) {
      ctx.fillText(i + 1, px(i), pad.top + ch + 18);
    }
  }

  // 축선
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,.2)' : '#CBD5E1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top); ctx.lineTo(pad.left, pad.top + ch);
  ctx.lineTo(pad.left + cw, pad.top + ch); ctx.stroke();

  if (points.length >= 1) {
    // 채우기 영역
    ctx.beginPath();
    ctx.moveTo(px(0), pad.top + ch);
    points.forEach((p, i) => ctx.lineTo(px(i), py(p.y)));
    ctx.lineTo(px(n - 1), pad.top + ch);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + ch);
    grad.addColorStop(0, isDark ? 'rgba(139,92,246,.45)' : 'rgba(79,70,229,.25)');
    grad.addColorStop(1, isDark ? 'rgba(139,92,246,.02)' : 'rgba(79,70,229,.02)');
    ctx.fillStyle = grad; ctx.fill();

    // 선
    if (points.length > 1) {
      ctx.beginPath();
      ctx.moveTo(px(0), py(points[0].y));
      for (let i = 1; i < points.length; i++) {
        const mx = (px(i - 1) + px(i)) / 2;
        ctx.bezierCurveTo(mx, py(points[i-1].y), mx, py(points[i].y), px(i), py(points[i].y));
      }
      ctx.strokeStyle = isDark ? '#A78BFA' : '#4F46E5';
      ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.stroke();
    }

    // 점
    points.forEach((p, i) => {
      ctx.beginPath(); ctx.arc(px(i), py(p.y), 4.5, 0, Math.PI * 2);
      ctx.fillStyle   = p.correct ? '#10B981' : '#EF4444';
      ctx.fill();
      ctx.strokeStyle = isDark ? '#1E293B' : '#fff';
      ctx.lineWidth = 2; ctx.stroke();
    });
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// =====================================================
// 종료 화면
// =====================================================
function showEnd() {
  const total    = state.history.length;
  const accuracy = total > 0 ? Math.round((state.score / total) * 100) : 0;

  document.getElementById('f-total').textContent   = total;
  document.getElementById('f-correct').textContent = state.score;
  document.getElementById('f-acc').textContent     = accuracy + '%';
  document.getElementById('f-streak').textContent  = state.bestStreak;

  let emoji = '😊', msg = '포기하지 마세요! 반복이 답입니다.';
  if      (accuracy >= 90) { emoji = '🏆'; msg = '완벽합니다! 수능 준비 완료!'; }
  else if (accuracy >= 70) { emoji = '🌟'; msg = '훌륭합니다! 조금만 더 연습하면 완벽!'; }
  else if (accuracy >= 50) { emoji = '📖'; msg = '잘 하셨어요! 계속 연습하면 더 좋아질 거예요.'; }

  document.getElementById('end-emoji').textContent = emoji;
  document.getElementById('end-msg').textContent   = msg;
  showScreen('end-screen');

  setTimeout(() => renderChart(document.getElementById('final-canvas'), state.history, true), 100);
}

// =====================================================
// 게임 초기화 (새 단어 뽑기)
// =====================================================
function initGame() {
  selectedWords = weightedSample(WORD_LIST, SESSION_SIZE);
  showPreview();
}

// 같은 단어로 다시
function replayGame() {
  showPreview();
}

// =====================================================
// 이벤트 리스너
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('start-btn').addEventListener('click', initGame);
  document.getElementById('start-quiz-btn').addEventListener('click', startQuiz);
  document.getElementById('restart-btn').addEventListener('click', initGame);
  document.getElementById('replay-btn').addEventListener('click', replayGame);

  document.getElementById('submit-btn').addEventListener('click', submitAnswer);
  document.getElementById('hint-btn').addEventListener('click', showHint);
  document.getElementById('skip-btn').addEventListener('click', skipWord);
  document.getElementById('next-btn').addEventListener('click', nextWord);

  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const gameActive = document.getElementById('game-screen').classList.contains('active');
    if (!gameActive) return;
    e.preventDefault();
    if (state.answered) nextWord();
    else submitAnswer();
  });

  window.addEventListener('resize', () => {
    if (state.history && state.history.length > 0) drawChart();
  });
});
