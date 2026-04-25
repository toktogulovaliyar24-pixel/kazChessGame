// ── KAZAKH GRANDMASTERS ─────────────────────────────────────────────────────
const PLAYERS = [
  {
    id: 'saduakassova',
    name: 'Динара Садуакасова',
    title: 'Гроссмейстер',
    rating: 2480,
    emoji: '♛',
    color: '#00AFCA',
    depth: 2,
    quote: 'Шахматы — это искусство анализа.',
    style: 'Агрессивный атакующий стиль с быстрым развитием фигур',
    bio: 'Чемпионка Казахстана, участница Олимпиад',
    openings: ['e4', 'd4'],
    photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Dinara_Saduakassova_2018.jpg/240px-Dinara_Saduakassova_2018.jpg',
  },
  {
    id: 'abdumalik',
    name: 'Жансая Абдумалик',
    title: 'Гроссмейстер',
    rating: 2520,
    emoji: '♞',
    color: '#F0C040',
    depth: 3,
    quote: 'Победа требует концентрации на каждом ходу.',
    style: 'Позиционная игра, глубокий эндшпиль, точный расчёт',
    bio: 'Многократная чемпионка Азии, топ-50 мира',
    openings: ['d4', 'c4'],
    photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Zhansaya_Abdumalik_2019.jpg/240px-Zhansaya_Abdumalik_2019.jpg',
  },
  {
    id: 'badalyan',
    name: 'Рипсиме Бадалян',
    title: 'Международный мастер',
    rating: 2380,
    emoji: '♝',
    color: '#60C080',
    depth: 2,
    quote: 'Каждая партия — это новая история.',
    style: 'Тактические осложнения, жертвы, нестандартные идеи',
    bio: 'Выступала за сборную Казахстана, активная игрок',
    openings: ['e4', 'c4'],
    photo: null,
  },
  {
    id: 'korobov',
    name: 'Антон Коробов',
    title: 'Гроссмейстер',
    rating: 2670,
    emoji: '♜',
    color: '#FF6060',
    depth: 4,
    quote: 'В шахматах нет случайностей — только закономерности.',
    style: 'Универсальный стиль, сильный дебют, точная техника',
    bio: 'Играл за Казахстан на Олимпиадах, экс-чемпион Украины',
    openings: ['e4', 'd4', 'c4'],
    photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Anton_Korobov_2012.jpg/240px-Anton_Korobov_2012.jpg',
  },
];

// ── CHESS CONSTANTS ──────────────────────────────────────────────────────────
const INIT_BOARD = [
  ['r','n','b','q','k','b','n','r'],
  ['p','p','p','p','p','p','p','p'],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  ['P','P','P','P','P','P','P','P'],
  ['R','N','B','Q','K','B','N','R'],
];

const PIECE_SYMBOLS = {
  K:'♔', Q:'♕', R:'♖', B:'♗', N:'♘', P:'♙',
  k:'♚', q:'♛', r:'♜', b:'♝', n:'♞', p:'♟',
};

// ── CHESS HELPERS ────────────────────────────────────────────────────────────
function isWhite(p) { return p && p === p.toUpperCase(); }
function isBlack(p) { return p && p === p.toLowerCase(); }
function inBounds(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }
function opp(color) { return color === 'white' ? 'black' : 'white'; }
function cloneBoard(b) { return b.map(r => [...r]); }

// ── MOVE GENERATION ──────────────────────────────────────────────────────────
function rawMoves(board, r, c, state) {
  const p = board[r][c];
  if (!p) return [];
  const color = isWhite(p) ? 'white' : 'black';
  const moves = [];

  const slide = (dr, dc) => {
    let nr = r + dr, nc = c + dc;
    while (inBounds(nr, nc)) {
      if (!board[nr][nc]) {
        moves.push([nr, nc]);
      } else {
        if (isWhite(board[nr][nc]) !== isWhite(p)) moves.push([nr, nc]);
        break;
      }
      nr += dr; nc += dc;
    }
  };

  const pp = p.toLowerCase();

  if (pp === 'p') {
    const dir = color === 'white' ? -1 : 1;
    const startRow = color === 'white' ? 6 : 1;
    if (inBounds(r + dir, c) && !board[r + dir][c]) {
      moves.push([r + dir, c]);
      if (r === startRow && !board[r + 2 * dir][c]) moves.push([r + 2 * dir, c]);
    }
    for (const dc of [-1, 1]) {
      const tr = r + dir, tc = c + dc;
      if (inBounds(tr, tc)) {
        if (board[tr][tc] && isWhite(board[tr][tc]) !== isWhite(p)) moves.push([tr, tc]);
        if (state.enPassant && state.enPassant[0] === tr && state.enPassant[1] === tc) moves.push([tr, tc]);
      }
    }
  } else if (pp === 'n') {
    for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
      const nr = r + dr, nc = c + dc;
      if (inBounds(nr, nc) && (!board[nr][nc] || isWhite(board[nr][nc]) !== isWhite(p)))
        moves.push([nr, nc]);
    }
  } else if (pp === 'b') {
    for (const [dr, dc] of [[-1,-1],[-1,1],[1,-1],[1,1]]) slide(dr, dc);
  } else if (pp === 'r') {
    for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) slide(dr, dc);
  } else if (pp === 'q') {
    for (const [dr, dc] of [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]]) slide(dr, dc);
  } else if (pp === 'k') {
    for (const [dr, dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]) {
      const nr = r + dr, nc = c + dc;
      if (inBounds(nr, nc) && (!board[nr][nc] || isWhite(board[nr][nc]) !== isWhite(p)))
        moves.push([nr, nc]);
    }
    // Castling
    if (color === 'white' && r === 7 && c === 4 && state.castling) {
      if (state.castling.wK && !board[7][5] && !board[7][6]) moves.push([7, 6]);
      if (state.castling.wQ && !board[7][3] && !board[7][2] && !board[7][1]) moves.push([7, 2]);
    } else if (color === 'black' && r === 0 && c === 4 && state.castling) {
      if (state.castling.bK && !board[0][5] && !board[0][6]) moves.push([0, 6]);
      if (state.castling.bQ && !board[0][3] && !board[0][2] && !board[0][1]) moves.push([0, 2]);
    }
  }

  return moves;
}

function isKingInCheck(board, color) {
  const kp = color === 'white' ? 'K' : 'k';
  let kr = -1, kc = -1;
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++)
      if (board[r][c] === kp) { kr = r; kc = c; }
  if (kr < 0) return false;
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && (isWhite(p) ? 'white' : 'black') !== color) {
        const ms = rawMoves(board, r, c, { castling: {}, enPassant: null });
        if (ms.some(([mr, mc]) => mr === kr && mc === kc)) return true;
      }
    }
  return false;
}

function getLegalMoves(board, r, c, state) {
  const p = board[r][c];
  if (!p) return [];
  const color = isWhite(p) ? 'white' : 'black';
  return rawMoves(board, r, c, state).filter(([nr, nc]) => {
    const nb = cloneBoard(board);
    nb[nr][nc] = nb[r][c];
    nb[r][c] = null;
    // Castling safety
    if (nb[nr][nc].toLowerCase() === 'k') {
      if (nc === 6 && c === 4) {
        const mid = cloneBoard(board); mid[r][5] = mid[r][4]; mid[r][4] = null;
        if (isKingInCheck(mid, color)) return false;
      }
      if (nc === 2 && c === 4) {
        const mid = cloneBoard(board); mid[r][3] = mid[r][4]; mid[r][4] = null;
        if (isKingInCheck(mid, color)) return false;
      }
    }
    // En passant
    if (nb[nr][nc].toLowerCase() === 'p' && nc !== c && !board[nr][nc]) {
      nb[r][nc] = null;
    }
    return !isKingInCheck(nb, color);
  });
}

function applyMove(board, state, r, c, nr, nc) {
  const nb = cloneBoard(board);
  const p = nb[r][c];
  const color = isWhite(p) ? 'white' : 'black';
  const newState = { ...state, enPassant: null };
  const newCastling = { ...state.castling };

  // En passant capture
  if (p.toLowerCase() === 'p' && nc !== c && !nb[nr][nc]) {
    nb[r][nc] = null;
  }
  // Pawn double push → set en passant target
  if (p.toLowerCase() === 'p' && Math.abs(nr - r) === 2) {
    newState.enPassant = [(r + nr) / 2, nc];
  }
  // King move → lose castling rights + handle rook
  if (p.toLowerCase() === 'k') {
    if (color === 'white') { newCastling.wK = false; newCastling.wQ = false; }
    else                   { newCastling.bK = false; newCastling.bQ = false; }
    if (nc === 6 && c === 4) { nb[r][5] = nb[r][7]; nb[r][7] = null; } // kingside
    if (nc === 2 && c === 4) { nb[r][3] = nb[r][0]; nb[r][0] = null; } // queenside
  }
  // Rook moves → lose castling right for that side
  if (p === 'R') { if (c === 7) newCastling.wK = false; if (c === 0) newCastling.wQ = false; }
  if (p === 'r') { if (c === 7) newCastling.bK = false; if (c === 0) newCastling.bQ = false; }

  nb[nr][nc] = p;
  nb[r][c] = null;

  // Promotion
  if (p === 'P' && nr === 0) nb[nr][nc] = 'Q';
  if (p === 'p' && nr === 7) nb[nr][nc] = 'q';

  newState.castling = newCastling;
  return { board: nb, state: newState };
}

function toAlgebraic(p, r, c, nr, nc, capture) {
  const files = 'abcdefgh';
  const ranks = '87654321';
  const n = p.toLowerCase();
  let s = '';
  if (n === 'p') {
    if (capture) s += files[c];
    s += files[nc] + ranks[nr];
  } else {
    const sym = { n:'N', b:'B', r:'R', q:'Q', k:'K' }[n] || n.toUpperCase();
    s += sym + (capture ? 'x' : '') + files[nc] + ranks[nr];
  }
  return s;
}

// ── SIMPLE AI (minimax + alpha-beta) ─────────────────────────────────────────
const PIECE_VALUES = { p:100, n:320, b:330, r:500, q:900, k:20000 };

function evalBoard(board) {
  let score = 0;
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      const v = PIECE_VALUES[p.toLowerCase()] || 0;
      score += isWhite(p) ? -v : v;
    }
  return score;
}

function minimax(board, state, depth, alpha, beta, maximizing) {
  if (depth === 0) return evalBoard(board);
  const color = maximizing ? 'black' : 'white';
  let best = maximizing ? -Infinity : Infinity;
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || (isWhite(p) ? 'white' : 'black') !== color) continue;
      for (const [nr, nc] of getLegalMoves(board, r, c, state)) {
        const { board: nb, state: ns } = applyMove(board, state, r, c, nr, nc);
        const score = minimax(nb, ns, depth - 1, alpha, beta, !maximizing);
        if (maximizing) { best = Math.max(best, score); alpha = Math.max(alpha, score); }
        else            { best = Math.min(best, score); beta  = Math.min(beta,  score); }
        if (beta <= alpha) return best;
      }
    }
  return best;
}

function getBestMove(board, state, depth) {
  let best = null, bestScore = -Infinity;
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || !isBlack(p)) continue;
      for (const [nr, nc] of getLegalMoves(board, r, c, state)) {
        const { board: nb, state: ns } = applyMove(board, state, r, c, nr, nc);
        const score = minimax(nb, ns, depth - 1, -Infinity, Infinity, false);
        const jitter = (Math.random() - 0.5) * 15;
        if (score + jitter > bestScore) { bestScore = score + jitter; best = { r, c, nr, nc }; }
      }
    }
  return best;
}

// ── STATE ────────────────────────────────────────────────────────────────────
let opponent = null;
let board = cloneBoard(INIT_BOARD);
let selected = null;
let legalMoves = [];
let turn = 'white';
let gameState = { castling: { wK:true, wQ:true, bK:true, bQ:true }, enPassant: null };
let moveHistory = [];
let lastMove = null;
let gameOver = null;
let aiThinking = false;
let captured = { white: [], black: [] };

// ── UI HELPERS ───────────────────────────────────────────────────────────────
function el(id) { return document.getElementById(id); }

function avatarHTML(player, size = 'sm') {
  if (!player) return '';
  const cls = size === 'lg' ? 'opp-avatar-lg' : 'vs-avatar';
  const inner = player.photo
    ? `<img src="${player.photo}" alt="${player.name}" onerror="this.style.display='none';this.parentNode.textContent='${player.emoji}'">`
    : player.emoji;
  return `<div class="${cls}">${inner}</div>`;
}

// ── RENDER FUNCTIONS ─────────────────────────────────────────────────────────
function renderSelect() {
  el('screen-select').style.display = '';
  el('screen-game').style.display = 'none';

  const grid = el('players-grid');
  grid.innerHTML = PLAYERS.map(pl => {
    const diffLevel = pl.depth <= 2 ? 1 : pl.depth <= 3 ? 2 : 3;
    const diffLabel = pl.depth <= 2 ? '★ Средний' : pl.depth <= 3 ? '★★ Сложный' : '★★★ Эксперт';
    const avatarInner = pl.photo
      ? `<img src="${pl.photo}" alt="${pl.name}" onerror="this.style.display='none';this.parentNode.textContent='${pl.emoji}'">`
      : pl.emoji;
    return `
      <div class="player-card" data-id="${pl.id}">
        <div class="player-avatar">${avatarInner}</div>
        <div class="player-title">${pl.title}</div>
        <div class="player-name">${pl.name}</div>
        <div class="player-rating">Рейтинг ELO: ${pl.rating}</div>
        <div class="player-style"><strong>Стиль:</strong> ${pl.style}</div>
        <div class="difficulty-badge diff-${diffLevel}">${diffLabel}</div>
      </div>`;
  }).join('');

  grid.querySelectorAll('.player-card').forEach(card => {
    card.addEventListener('click', () => {
      const pl = PLAYERS.find(p => p.id === card.dataset.id);
      if (pl) startGame(pl);
    });
  });
}

function renderGame() {
  el('screen-select').style.display = 'none';
  el('screen-game').style.display = '';

  // Opponent info
  const ai = opponent;
  el('opp-avatar-wrap').innerHTML = avatarHTML(ai, 'lg');
  el('opp-name').textContent = ai.name;
  el('opp-tag').textContent = `${ai.title} · ELO ${ai.rating}`;
  el('opp-quote').textContent = `«${ai.quote}»`;
  el('opp-style').textContent = ai.style;
  el('opp-bio').textContent = ai.bio;

  // vs-bar
  el('vs-avatar-ai').innerHTML = avatarHTML(ai, 'sm');
  el('vs-name-ai').textContent = ai.name;

  renderBoard();
  renderMoves();
  renderCaptured();
  renderStatus();
}

function renderBoard() {
  const boardEl = el('board');
  boardEl.innerHTML = '';
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const sq = document.createElement('div');
      const light = (r + c) % 2 === 0;
      sq.className = `square ${light ? 'light' : 'dark'}`;

      const isSel = selected && selected[0] === r && selected[1] === c;
      const isLeg = legalMoves.some(([mr, mc]) => mr === r && mc === c);
      const isCap = isLeg && !!board[r][c];
      const isLM  = lastMove && (
        (lastMove[0][0] === r && lastMove[0][1] === c) ||
        (lastMove[1][0] === r && lastMove[1][1] === c)
      );

      if (isSel) sq.classList.add('selected');
      else if (isLM) sq.classList.add('last-move');
      if (isLeg && !isCap) sq.classList.add('valid-move');
      if (isCap) sq.classList.add('valid-capture');

      const piece = board[r][c];
      if (piece) {
        const span = document.createElement('span');
        span.className = `piece ${isWhite(piece) ? 'piece-white' : 'piece-black'}`;
        span.textContent = PIECE_SYMBOLS[piece] || piece;
        sq.appendChild(span);
      }

      sq.dataset.r = r;
      sq.dataset.c = c;
      sq.addEventListener('click', () => handleSquareClick(r, c));
      boardEl.appendChild(sq);
    }
  }
}

function renderMoves() {
  const list = el('move-list');
  if (moveHistory.length === 0) {
    list.innerHTML = '<div style="color:var(--kz-muted);font-size:0.8rem;grid-column:span 2">Партия только начинается...</div>';
    return;
  }
  list.innerHTML = moveHistory.map((m, i) => `
    <div class="move-item"><span class="move-num">${i + 1}.</span>${m.white || ''}</div>
    <div class="move-item">${m.black || ''}</div>
  `).join('');
  list.scrollTop = list.scrollHeight;
}

function renderCaptured() {
  el('captured-white').textContent = captured.white.join('') || '—';
  el('captured-black').textContent = captured.black.join('') || '—';
}

function renderStatus() {
  const bar = el('status-bar');
  bar.className = 'status-bar';
  if (gameOver) {
    if (gameOver.type === 'checkmate') {
      bar.innerHTML = gameOver.winner === 'white'
        ? '🎉 Вы выиграли!'
        : `💀 ${opponent.name} победил!`;
    } else {
      bar.innerHTML = '🤝 Ничья — пат';
    }
    el('btn-analyze').style.display = '';
    return;
  }
  el('btn-analyze').style.display = 'none';

  if (aiThinking) {
    bar.classList.add('turn-black');
    bar.innerHTML = `<div class="turn-piece black">♚</div><span>${opponent.name} думает...</span>`;
  } else {
    bar.classList.add('turn-white');
    bar.innerHTML = `<div class="turn-piece white">♔</div><span>Ваш ход — белые</span>`;
  }

  // vs-bar active states
  el('vs-player-ai').classList.toggle('active', turn === 'black' && !gameOver);
  el('vs-player-you').classList.toggle('active', turn === 'white' && !gameOver);
}

// ── GAME LOGIC ───────────────────────────────────────────────────────────────
function checkGameOver(nb, nextTurn, ns) {
  let hasMoves = false;
  outer: for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const p = nb[r][c];
      if (!p || (isWhite(p) ? 'white' : 'black') !== nextTurn) continue;
      if (getLegalMoves(nb, r, c, ns).length > 0) { hasMoves = true; break outer; }
    }
  if (!hasMoves) {
    return isKingInCheck(nb, nextTurn)
      ? { type: 'checkmate', winner: opp(nextTurn) }
      : { type: 'stalemate' };
  }
  return null;
}

function handleSquareClick(r, c) {
  if (turn !== 'white' || aiThinking || gameOver) return;
  const p = board[r][c];

  if (selected) {
    const isLegal = legalMoves.some(([mr, mc]) => mr === r && mc === c);
    if (isLegal) {
      const cap = board[r][c];
      const { board: nb, state: ns } = applyMove(board, gameState, selected[0], selected[1], r, c);
      const notation = toAlgebraic(board[selected[0]][selected[1]], selected[0], selected[1], r, c, !!cap);
      if (cap) captured.white.push(PIECE_SYMBOLS[cap] || cap);

      board = nb; gameState = ns;
      lastMove = [selected, [r, c]];
      selected = null; legalMoves = [];

      const over = checkGameOver(nb, 'black', ns);
      moveHistory.push({ white: notation });
      if (over) { gameOver = over; renderGame(); return; }

      turn = 'black';
      renderGame();
      setTimeout(doAiMove, 600);
      return;
    }
  }

  if (p && isWhite(p)) {
    selected = [r, c];
    legalMoves = getLegalMoves(board, r, c, gameState);
  } else {
    selected = null; legalMoves = [];
  }
  renderBoard();
  renderStatus();
}

function doAiMove() {
  aiThinking = true;
  renderStatus();

  setTimeout(() => {
    const move = getBestMove(board, gameState, opponent.depth);
    if (!move) { aiThinking = false; renderStatus(); return; }

    const { r, c, nr, nc } = move;
    const cap = board[nr][nc];
    const { board: nb, state: ns } = applyMove(board, gameState, r, c, nr, nc);
    const notation = toAlgebraic(board[r][c], r, c, nr, nc, !!cap);
    if (cap) captured.black.push(PIECE_SYMBOLS[cap] || cap);

    board = nb; gameState = ns;
    lastMove = [[r, c], [nr, nc]];

    const last = moveHistory[moveHistory.length - 1];
    if (last && !last.black) last.black = notation;
    else moveHistory.push({ black: notation });

    const over = checkGameOver(nb, 'white', ns);
    if (over) { gameOver = over; aiThinking = false; renderGame(); return; }

    turn = 'white';
    aiThinking = false;
    renderGame();
  }, 0); // already inside a setTimeout delay from caller
}

function startGame(opp) {
  opponent = opp;
  board = cloneBoard(INIT_BOARD);
  selected = null; legalMoves = [];
  turn = 'white';
  gameState = { castling: { wK:true, wQ:true, bK:true, bQ:true }, enPassant: null };
  moveHistory = []; lastMove = null; gameOver = null;
  captured = { white: [], black: [] };
  aiThinking = false;
  renderGame();
}

// ── ANALYSIS ─────────────────────────────────────────────────────────────────
async function requestAnalysis() {
  const modal = el('modal-analysis');
  modal.style.display = 'flex';
  el('analysis-loading').style.display = 'flex';
  el('analysis-content').style.display = 'none';
  el('analysis-result-banner').style.display = 'none';

  const moves = moveHistory.map((m, i) => `${i+1}. ${m.white||''}${m.black?' '+m.black:''}`).join(' ');
  const resultText = gameOver
    ? gameOver.type === 'checkmate'
      ? (gameOver.winner === 'white' ? 'Белые выиграли (мат)' : 'Чёрные выиграли (мат)')
      : 'Ничья (пат)'
    : 'Партия прервана';

  // result banner
  const banner = el('analysis-result-banner');
  if (gameOver) {
    banner.style.display = '';
    banner.className = 'result-banner ' + (gameOver.winner === 'white' ? 'res-win' : gameOver.type === 'stalemate' ? 'res-draw' : 'res-loss');
    banner.textContent = gameOver.type === 'checkmate'
      ? (gameOver.winner === 'white' ? '🎉 Победа!' : `${opponent.name} победил`)
      : '🤝 Ничья';
  }

  try {
    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 800,
        system: `Ты — ${opponent.name}, ${opponent.title} по шахматам из Казахстана. Стиль игры: ${opponent.style}. 
Проанализируй сыгранную партию от первого лица, как будто ты лично играл против этого человека. 
Укажи 2-3 конкретных ключевых момента. Скажи что игрок сделал хорошо и где ошибся. Дай один совет. 
Пиши на русском, живо и лично, без markdown. 150-200 слов.`,
        messages: [{ role: 'user', content: `Ходы партии: ${moves || '(партия только началась)'}. Результат: ${resultText}. Дай разбор.` }]
      })
    });

    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      throw new Error(err?.error?.message || `Ошибка ${resp.status}`);
    }
    const data = await resp.json();
    el('analysis-content').textContent = data.content?.[0]?.text || 'Анализ недоступен.';
  } catch (e) {
    el('analysis-content').textContent = `Анализ временно недоступен: ${e.message || 'проверьте подключение'}`;
  }

  el('analysis-loading').style.display = 'none';
  el('analysis-content').style.display = '';
}

// ── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Select screen buttons delegated in renderSelect()
  renderSelect();

  el('btn-back').addEventListener('click', renderSelect);
  el('btn-new-game').addEventListener('click', () => { if (opponent) startGame(opponent); });
  el('btn-analyze').addEventListener('click', requestAnalysis);
  el('btn-modal-new').addEventListener('click', () => { el('modal-analysis').style.display = 'none'; if (opponent) startGame(opponent); });
  el('btn-modal-close').addEventListener('click', () => { el('modal-analysis').style.display = 'none'; });
  el('modal-analysis').addEventListener('click', e => { if (e.target === el('modal-analysis')) el('modal-analysis').style.display = 'none'; });
});
