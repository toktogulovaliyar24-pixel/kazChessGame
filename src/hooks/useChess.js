import { useState, useCallback, useEffect } from 'react';

// ── KAZAKH GRANDMASTERS ─────────────────────────────────────────────────────

export const PLAYERS = [
  {
    id: 'toktogulov',
    name: 'Алияр Токтогулов (это я)',
    title: 'Обучающий режим',
    rating: 0,
    emoji: '🎓',
    color: '#9B59B6',
    depth: 0,
    quote: 'Добро пожаловать в мир шахмат! Я научу тебя играть.',
    style: 'Интерактивное обучение правилам и ходам фигур',
    bio: 'Твой персональный тренер по шахматам',
    openings: [],
    photo: null,
    isTutorial: true,
  },
  {
    id: 'nurman',
    name: 'Алуа Нурман',
    title: 'Гроссмейстер',
    rating: 2450,
    emoji: '♕',
    color: '#E91E63',
    depth: 2,
    quote: 'Каждая партия — это новая возможность.',
    style: 'Атакующий стиль, любит жертвы и тактические удары',
    bio: 'Известна партией против Магнуса Карлсена, чемпионка Казахстана',
    openings: ['e4', 'd4'],
    photo: null,
  },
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
    photo: null, // AI generated avatar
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
    photo: null, // AI generated avatar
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
    photo: null, // AI generated avatar
  },
];

// ── CHESS CONSTANTS ──────────────────────────────────────────────────────────
export const INIT_BOARD = [
  ['r','n','b','q','k','b','n','r'],
  ['p','p','p','p','p','p','p','p'],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  ['P','P','P','P','P','P','P','P'],
  ['R','N','B','Q','K','B','N','R'],
];

export const PIECE_SYMBOLS = {
  K:'♔', Q:'♕', R:'♖', B:'♗', N:'♘', P:'♙',
  k:'♚', q:'♛', r:'♜', b:'♝', n:'♞', p:'♟',
};

// ── CHESS HELPERS ────────────────────────────────────────────────────────────
function isWhite(p) { return p && p === p.toUpperCase(); }
function isBlack(p) { return p && p === p.toLowerCase(); }
function inBounds(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }
function opp(color) { return color === 'white' ? 'black' : 'white'; }
export function cloneBoard(b) { return b.map(r => [...r]); }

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

export function isKingInCheck(board, color) {
  const kp = color === 'white' ? 'K' : 'k';
  let kr = -1, kc = -1;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === kp) { kr = r; kc = c; break; }
    }
    if (kr !== -1) break;
  }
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

export function getLegalMoves(board, r, c, state) {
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
const evaluateBoard = (board, color) => {
  let score = 0;
  const pieceValues = { p:1, n:3, b:3, r:5, q:9, k:100 };
  const isMyPiece = (p) => (p === p.toUpperCase()) === (color === 'white');
  
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      const mult = isMyPiece(p) ? 1 : -1;
      score += mult * pieceValues[p.toLowerCase()];
    }
  }
  
  // Бонус за контроль центра
  const centerSquares = [[3,3], [3,4], [4,3], [4,4]];
  for (const [cr, cc] of centerSquares) {
    const p = board[cr][cc];
    if (p && isMyPiece(p)) score += 0.5;
  }
  
  // Бонус за развитие фигур
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || !isMyPiece(p)) continue;
      
      // Конь и слон на задних линиях - штраф
      if ((p.toLowerCase() === 'n' || p.toLowerCase() === 'b') && 
          ((color === 'white' && r > 5) || (color === 'black' && r < 2))) {
        score -= 0.3;
      }
      
      // Пешки продвинуты - бонус
      if (p.toLowerCase() === 'p') {
        const advance = color === 'white' ? (7 - r) : r;
        if (advance > 2) score += 0.2 * advance;
      }
    }
  }
  
  // Бонус за безопасность короля
  const kingPos = findKing(board, color);
  if (kingPos) {
    const [kr, kc] = kingPos;
    // Король в центре - безопаснее
    if (kr >= 2 && kr <= 5 && kc >= 2 && kc <= 5) score += 0.5;
    
    // Проверяем защищён ли король
    let defenders = 0;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = kr + dr;
        const nc = kc + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const defender = board[nr][nc];
          if (defender && isMyPiece(defender)) defenders++;
        }
      }
    }
    if (defenders >= 2) score += 0.3;
  }
  
  return score;
};

const findKing = (board, color) => {
  const kingPiece = color === 'white' ? 'K' : 'k';
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === kingPiece) return [r, c];
    }
  }
  return null;
};

const minimax = (board, state, depth, alpha, beta, maximizing) => {
  if (depth === 0) return evaluateBoard(board, maximizing ? 'black' : 'white');
  const color = maximizing ? 'black' : 'white';
  let best = maximizing ? -Infinity : Infinity;
  
  // Сортируем ходы по приоритету: взятия, шахи, центральные ходы
  const moves = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || (isWhite(p) ? 'white' : 'black') !== color) continue;
      for (const [nr, nc] of getLegalMoves(board, r, c, state)) {
        const { board: nb, state: ns } = applyMove(board, state, r, c, nr, nc);
        const moveScore = evaluateMoveAggression(board, r, c, nr, nc, color);
        moves.push({ r, c, nr, nc, board: nb, state: ns, moveScore });
      }
    }
  }
  
  // Сортируем ходы по агрессивности (сначала лучшие)
  moves.sort((a, b) => b.moveScore - a.moveScore);
  
  for (const move of moves) {
    const score = minimax(move.board, move.state, depth - 1, alpha, beta, !maximizing);
    if (maximizing) { 
      best = Math.max(best, score); 
      alpha = Math.max(alpha, score); 
    } else { 
      best = Math.min(best, score); 
      beta = Math.min(beta, score); 
    }
    if (beta <= alpha) break;
  }
  return best;
};

const evaluateMoveAggression = (board, r, c, nr, nc, color) => {
  let score = 0;
  const piece = board[r][c];
  const targetPiece = board[nr][nc];
  const pieceValues = { p:1, n:3, b:3, r:5, q:9, k:100 };
  
  // Взятие - высокий приоритет
  if (targetPiece) {
    score += pieceValues[targetPiece.toLowerCase()] * 20;
  }
  
  // Ход в центр - бонус
  if ((nr >= 3 && nr <= 4) && (nc >= 3 && nc <= 4)) {
    score += 5;
  }
  
  // Проверяем создаёт ли ход шах
  const testBoard = cloneBoard(board);
  testBoard[nr][nc] = testBoard[r][c];
  testBoard[r][c] = null;
  const enemyColor = color === 'white' ? 'black' : 'white';
  if (isKingInCheck(testBoard, enemyColor)) {
    score += 15; // Шах очень ценен
  }
  
  // Развитие фигур
  if ((piece.toLowerCase() === 'n' || piece.toLowerCase() === 'b') && 
      ((color === 'white' && r === 7) || (color === 'black' && r === 0))) {
    score += 3;
  }
  
  // Атака на фигуры противника
  for (let tr = 0; tr < 8; tr++) {
    for (let tc = 0; tc < 8; tc++) {
      const enemyPiece = testBoard[tr][tc];
      if (enemyPiece && (isWhite(enemyPiece) ? 'black' : 'white') === color) {
        // Проверяем атакует ли наша фигура вражескую
        const enemyMoves = getLegalMoves(testBoard, tr, tc, { castling: {}, enPassant: null });
        for (const [er, ec] of enemyMoves) {
          if (er === nr && ec === nc) {
            score += pieceValues[enemyPiece.toLowerCase()] * 2;
          }
        }
      }
    }
  }
  
  return score;
};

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

function getAiMove(board, state, depth) {
  let best = null;
  let bestScore = -Infinity;
  for (let r = 0; r < 8; r++) {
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
  }
  return best;
}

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

// ── CHESS HOOK ───────────────────────────────────────────────────────────────
export function useChess() {
  const [opponent, setOpponent] = useState(null);
  const [board, setBoard] = useState(cloneBoard(INIT_BOARD));
  const [selected, setSelected] = useState(null);
  const [legalMoves, setLegalMoves] = useState([]);
  const [turn, setTurn] = useState('white');
  const [gameState, setGameState] = useState({ castling: { wK:true, wQ:true, bK:true, bQ:true }, enPassant: null });
  const [moveHistory, setMoveHistory] = useState([]);
  const [moveTimer, setMoveTimer] = useState(0);
  const [lastMove, setLastMove] = useState(null);
  const [gameOver, setGameOver] = useState(null);
  const [aiThinking, setAiThinking] = useState(false);
  const [captured, setCaptured] = useState({ white: [], black: [] });
  const [gameStartTime, setGameStartTime] = useState(null);
  const [moveTimes, setMoveTimes] = useState([]);
  const [savedGames, setSavedGames] = useState(() => {
    const saved = localStorage.getItem('kazchess_saved_games');
    return saved ? JSON.parse(saved) : [];
  });

  // Таймер хода игрока
  useEffect(() => {
    let interval;
    if (turn === 'white' && !gameOver && opponent) {
      interval = setInterval(() => {
        setMoveTimer(prev => prev + 1);
      }, 1000);
    } else {
      setMoveTimer(0);
    }
    return () => clearInterval(interval);
  }, [turn, gameOver, opponent]);

  const startGame = useCallback((opp) => {
    setOpponent(opp);
    setBoard(cloneBoard(INIT_BOARD));
    setSelected(null);
    setLegalMoves([]);
    setTurn('white');
    setGameState({ castling: { wK:true, wQ:true, bK:true, bQ:true }, enPassant: null });
    setMoveHistory([]);
    setLastMove(null);
    setGameOver(null);
    setCaptured({ white: [], black: [] });
    setAiThinking(false);
    setGameStartTime(Date.now());
    setMoveTimes([]);
  }, []);

  const handleSquareClick = useCallback((r, c) => {
    if (turn !== 'white' || aiThinking || gameOver) return;
    const p = board[r][c];

    if (selected) {
      const isLegal = legalMoves.some(([mr, mc]) => mr === r && mc === c);
      if (isLegal) {
        const cap = board[r][c];
        const { board: nb, state: ns } = applyMove(board, gameState, selected[0], selected[1], r, c);
        const notation = toAlgebraic(board[selected[0]][selected[1]], selected[0], selected[1], r, c, !!cap);
        
        const newCaptured = { ...captured };
        if (cap) newCaptured.white.push(PIECE_SYMBOLS[cap] || cap);

        setBoard(nb);
        setGameState(ns);
        setLastMove([selected, [r, c]]);
        setSelected(null);
        setLegalMoves([]);
        setCaptured(newCaptured);

        const over = checkGameOver(nb, 'black', ns);
        const moveTime = Date.now() - (moveTimes[moveTimes.length - 1] || gameStartTime);
        setMoveTimes(prev => [...prev, Date.now()]);
        setMoveHistory(prev => [...prev, { white: notation, time: moveTime }]);
        
        if (over) {
          setGameOver(over);
          saveGame(over);
          return;
        }

        setTurn('black');
        setAiThinking(true);
        
        setTimeout(() => {
          const move = getBestMove(nb, ns, opponent.depth);
          if (!move) {
            setAiThinking(false);
            return;
          }

          const { r: ar, c: ac, nr: anr, nc: anc } = move;
          const cap2 = nb[anr][anc];
          const { board: nb2, state: ns2 } = applyMove(nb, ns, ar, ac, anr, anc);
          const notation2 = toAlgebraic(nb[ar][ac], ar, ac, anr, anc, !!cap2);
          
          const newCaptured2 = { ...newCaptured };
          if (cap2) newCaptured2.black.push(PIECE_SYMBOLS[cap2] || cap2);

          setBoard(nb2);
          setGameState(ns2);
          setLastMove([[ar, ac], [anr, anc]]);
          setCaptured(newCaptured2);

          setMoveHistory(prev => {
            const last = prev[prev.length - 1];
            if (last && !last.black) {
              const updated = [...prev];
              updated[updated.length - 1].black = notation2;
              return updated;
            } else {
              return [...prev, { black: notation2 }];
            }
          });

          const moveTime2 = Date.now() - (moveTimes[moveTimes.length - 1] || gameStartTime);
          setMoveTimes(prev => [...prev, Date.now()]);
          
          setMoveHistory(prev => {
            const last = prev[prev.length - 1];
            if (last && !last.black) {
              const updated = [...prev];
              updated[updated.length - 1] = { ...last, black: notation, blackTime: moveTime2 };
              return updated;
            } else {
              return [...prev, { black: notation, blackTime: moveTime2 }];
            }
          });

          const over2 = checkGameOver(nb2, 'white', ns2);
          if (over2) {
            setGameOver(over2);
            setAiThinking(false);
            saveGame(over2);
            return;
          }

          setTurn('white');
          setAiThinking(false);
        }, 600);
        return;
      }
    }

    if (p && isWhite(p)) {
      setSelected([r, c]);
      setLegalMoves(getLegalMoves(board, r, c, gameState));
    } else {
      setSelected(null);
      setLegalMoves([]);
    }
  }, [board, selected, legalMoves, turn, aiThinking, gameOver, gameState, captured, opponent, gameStartTime, moveTimes]);

  const saveGame = useCallback((result) => {
    if (!opponent || !gameStartTime) return;
    
    const gameData = {
      id: Date.now(),
      opponent: opponent.name,
      opponentId: opponent.id,
      result: result.type === 'checkmate' ? (result.winner === 'white' ? 'win' : 'loss') : 'draw',
      startTime: gameStartTime,
      endTime: Date.now(),
      duration: Date.now() - gameStartTime,
      moves: moveHistory,
      captured: captured,
      date: new Date().toISOString()
    };
    
    const updatedGames = [gameData, ...savedGames].slice(0, 50); // Храним последние 50 игр
    setSavedGames(updatedGames);
    localStorage.setItem('kazchess_saved_games', JSON.stringify(updatedGames));
  }, [opponent, gameStartTime, moveHistory, captured, savedGames]);

  return {
    opponent,
    board,
    selected,
    legalMoves,
    turn,
    gameState,
    moveHistory,
    lastMove,
    gameOver,
    moveTimer,
    aiThinking,
    captured,
    gameStartTime,
    moveTimes,
    savedGames,
    startGame,
    handleSquareClick,
    saveGame,
  };
}
