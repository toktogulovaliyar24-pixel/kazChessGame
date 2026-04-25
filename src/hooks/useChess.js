import { useState, useCallback } from 'react';

// ── KAZAKH GRANDMASTERS ─────────────────────────────────────────────────────
export const PLAYERS = [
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
  const [lastMove, setLastMove] = useState(null);
  const [gameOver, setGameOver] = useState(null);
  const [aiThinking, setAiThinking] = useState(false);
  const [captured, setCaptured] = useState({ white: [], black: [] });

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
        setMoveHistory(prev => [...prev, { white: notation }]);
        
        if (over) {
          setGameOver(over);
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

          const over2 = checkGameOver(nb2, 'white', ns2);
          if (over2) {
            setGameOver(over2);
            setAiThinking(false);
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
  }, [board, selected, legalMoves, turn, aiThinking, gameOver, gameState, captured, opponent]);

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
    aiThinking,
    captured,
    startGame,
    handleSquareClick,
  };
}
