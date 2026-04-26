import React, { useState, useEffect } from 'react';
import { getLegalMoves, isKingInCheck, cloneBoard } from '../hooks/useChess';

function HintSystem({ board, turn, gameState, selected, onHintUsed }) {
  const [availableHints, setAvailableHints] = useState(3);
  const [currentHint, setCurrentHint] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    // Сброс подсказок при начале новой игры
    if (turn === 'white' && board[0][0] === 'r' && !gameStarted) {
      setAvailableHints(3);
      setCurrentHint(null);
      setShowHint(false);
      setGameStarted(true);
    }
    // Сброс при выборе нового соперника
    if (!board[0][0]) {
      setGameStarted(false);
      setAvailableHints(3);
      setCurrentHint(null);
      setShowHint(false);
    }
  }, [board, turn, gameStarted]);

  const generateHint = () => {
    if (availableHints === 0 || turn !== 'white') return;

    let bestHint = null;
    let bestScore = -Infinity;

    // Анализ всех возможных ходов белых
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = board[r][c];
        if (!piece || piece !== piece.toUpperCase()) continue; // Только белые фигуры

        const moves = getLegalMoves(board, r, c, gameState);
        for (const [nr, nc] of moves) {
          const score = evaluateMove(board, r, c, nr, nc);
          if (score > bestScore) {
            bestScore = score;
            bestHint = {
              from: [r, c],
              to: [nr, nc],
              piece: piece,
              type: getHintType(score),
              explanation: getHintExplanation(score, piece, r, c, nr, nc)
            };
          }
        }
      }
    }

    if (bestHint) {
      setCurrentHint(bestHint);
      setShowHint(true);
      setAvailableHints(prev => prev - 1);
      onHintUsed && onHintUsed();
      
      // Автоматически скрыть подсказку через 5 секунд
      setTimeout(() => {
        setShowHint(false);
      }, 5000);
    }
  };

  const evaluateMove = (board, r, c, nr, nc) => {
    let score = 0;
    const piece = board[r][c];
    const targetPiece = board[nr][nc];
    const pieceValues = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
    
    // 1. Проверка безопасности хода - самая важная!
    const testBoard = cloneBoard(board);
    testBoard[nr][nc] = testBoard[r][c];
    testBoard[r][c] = null;
    
    // 2. Взятие фигуры - высокий приоритет
    if (targetPiece) {
      score += pieceValues[targetPiece.toLowerCase()] * 20;
    }
    
    // 3. Проверяем не теряем ли мы фигуру после хода
    if (wouldBeCaptured(testBoard, nr, nc)) {
      score -= 50; // Штраф за потерю фигуры
    }
    
    // 4. Центральная позиция
    const centerDistance = Math.abs(3.5 - nr) + Math.abs(3.5 - nc);
    score += (7 - centerDistance) * 2;
    
    // 5. Развитие лёгких фигур
    if ((piece.toLowerCase() === 'n' || piece.toLowerCase() === 'b')) {
      const startRow = 7; // Белые фигуры
      if (r === startRow && nr < r) {
        score += 10; // Бонус за развитие
      }
    }
    
    // 6. Пешки в центре и продвинутые
    if (piece.toLowerCase() === 'p') {
      if (nc === 3 || nc === 4) {
        score += 3; // Центральные пешки
      }
      if (nr < r) { // Движение вперёд
        score += 2;
      }
    }
    
    // 7. Защита короля
    if (piece.toLowerCase() === 'k') {
      if (nr === 7) {
        score += 8; // Король на задней линии
      }
    }
    
    return score;
  };

  // Проверяем не будет ли наша фигура взята после хода
  const wouldBeCaptured = (board, r, c) => {
    // Проверяем атакует ли вражеские фигуры нашу позицию
    for (let tr = 0; tr < 8; tr++) {
      for (let tc = 0; tc < 8; tc++) {
        const enemyPiece = board[tr][tc];
        if (enemyPiece && enemyPiece === enemyPiece.toLowerCase()) {
          const enemyMoves = getLegalMoves(board, tr, tc, { castling: {}, enPassant: null });
          for (const [er, ec] of enemyMoves) {
            if (er === r && ec === c) {
              return true; // Фигуру можно будет взять
            }
          }
        }
      }
    }
    return false;
  };

  
  const getHintType = (score) => {
    if (score >= 20) return 'excellent';
    if (score >= 10) return 'good';
    if (score >= 5) return 'decent';
    return 'basic';
  };

  const getHintExplanation = (score, piece, r, c, nr, nc) => {
    const files = 'abcdefgh';
    const ranks = '87654321';
    const moveNotation = `${files[c]}${ranks[r]} → ${files[nc]}${ranks[nr]}`;
    
    if (score >= 20) {
      return `⭐ Отличный ход! ${moveNotation} - взятие важной фигуры`;
    } else if (score >= 10) {
      return `👍 Хороший ход: ${moveNotation} - безопасное развитие`;
    } else if (score >= 0) {
      return `👌 Нормальный ход: ${moveNotation} - безопасное продолжение`;
    } else {
      return `⚠️ Опасный ход: ${moveNotation} - можно потерять фигуру!`;
    }
  };

  const getHintIcon = (type) => {
    switch (type) {
      case 'excellent': return '⭐';
      case 'good': return '👍';
      case 'decent': return '👌';
      default: return '💡';
    }
  };

  const getHintColor = (type) => {
    switch (type) {
      case 'excellent': return '#00AFCA';
      case 'good': return '#60C080';
      case 'decent': return '#F0C040';
      default: return '#7a8699';
    }
  };

  if (turn !== 'white') return null;

  return (
    <div className="hint-system">
      <div className="hint-controls">
        <button 
          className={`btn hint-btn ${availableHints === 0 ? 'disabled' : ''}`}
          onClick={generateHint}
          disabled={availableHints === 0}
        >
          💡 Подсказка ({availableHints}/3)
        </button>
      </div>
      
      {showHint && currentHint && (
        <div className="hint-popup" style={{borderColor: getHintColor(currentHint.type)}}>
          <div className="hint-header">
            <span className="hint-icon">{getHintIcon(currentHint.type)}</span>
            <span className="hint-title">Рекомендуемый ход</span>
          </div>
          <div className="hint-content">
            <div className="hint-move">
              {currentHint.piece} {String.fromCharCode(97 + currentHint.from[1])}{8 - currentHint.from[0]} → {String.fromCharCode(97 + currentHint.to[1])}{8 - currentHint.to[0]}
            </div>
            <div className="hint-explanation">
              {currentHint.explanation}
            </div>
          </div>
          <button className="hint-close" onClick={() => setShowHint(false)}>
            ✕
          </button>
        </div>
      )}
    </div>
  );
}

export default HintSystem;
