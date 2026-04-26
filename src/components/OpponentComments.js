import React, { useState, useEffect } from 'react';
import { isKingInCheck } from '../hooks/useChess';

function OpponentComments({ opponent, lastMove, board, turn, gameState }) {
  const [currentComment, setCurrentComment] = useState('');
  const [showComment, setShowComment] = useState(false);
  const [lastCheckState, setLastCheckState] = useState(false);

  const comments = {
    excellent: [
      "Отличный ход!",
      "Прекрасное решение!",
      "Так держать!",
      "Очень сильный ход!",
      "Именно так я и ожидал!",
      "Великолепная стратегия!"
    ],
    good: [
      "Хороший ход",
      "Разумное продолжение",
      "Интересная идея",
      "Неплохо сыграно",
      "Продолжайте в том же духе"
    ],
    decent: [
      "Нормальный ход",
      "Безопасное решение",
      "Продолжаем игру",
      "Логичный выбор"
    ],
    poor: [
      "Это было плохое решение",
      "Зря ты так сыграл",
      "Не лучший вариант",
      "Здесь можно было лучше",
      "Это ошибка в позиции"
    ],
    blunder: [
      "Серьёзная ошибка!",
      "Ты теряешь фигуру!",
      "Это катастрофа!",
      "Очень слабый ход!",
      "Позиция рушится!"
    ],
    check: [
      "Шах!",
      "Вам объявлен шах!",
      "Король под атакой!",
      "Осторожнее с королём!",
      "Защищайтесь от шаха!"
    ],
    checkmate: [
      "Мат и победа!",
      "Игра окончена!",
      "Отличная партия!",
      "Я победил!",
      "Это был мат!"
    ]
  };

  useEffect(() => {
    // Проверяем шах/мат
    if (gameState && opponent) {
      const isWhiteKingInCheck = isKingInCheck(board, 'white');
      const isBlackKingInCheck = isKingInCheck(board, 'black');
      
      // Если изменилось состояние шаха
      if (isWhiteKingInCheck !== lastCheckState) {
        setLastCheckState(isWhiteKingInCheck);
        if (isWhiteKingInCheck && turn === 'white') {
          const comment = comments.check[Math.floor(Math.random() * comments.check.length)];
          setCurrentComment(comment);
          setShowComment(true);
          setTimeout(() => setShowComment(false), 3000);
        }
      }
    }
    
    if (turn === 'black' && lastMove && opponent) {
      // Показываем комментарий после хода игрока
      const comment = generateComment();
      if (comment) {
        setCurrentComment(comment);
        setShowComment(true);
        
        // Скрываем комментарий через 4 секунды
        setTimeout(() => {
          setShowComment(false);
        }, 4000);
      }
    }
  }, [turn, lastMove, opponent, gameState, lastCheckState]);

  const evaluateMove = () => {
    if (!lastMove || !board) return 'decent';
    
    const [[fromR, fromC], [toR, toC]] = lastMove;
    const piece = board[toR][toC];
    
    // Проверяем взятие
    if (piece && piece === piece.toUpperCase()) {
      // Игрок взял фигуру противника
      const pieceValues = { p: 1, n: 3, b: 3, r: 5, q: 9 };
      const value = pieceValues[piece.toLowerCase()] || 0;
      
      if (value >= 5) return 'excellent';
      if (value >= 3) return 'good';
      return 'decent';
    }
    
    // Проверяем развитие фигур
    if (fromR === 6 && toR < 6) { // Ход из начальной позиции
      if (piece === 'N' || piece === 'B') return 'good';
      if (piece === 'P') return 'decent';
    }
    
    // Проверяем контроль центра
    if ((toR === 4 || toR === 3) && (toC === 3 || toC === 4)) {
      return 'good';
    }
    
    // Проверяем рокировку
    if (piece === 'K' && Math.abs(toC - fromC) === 2) {
      return 'excellent';
    }
    
    // Проверяем опасные ходы
    if (isInDanger(toR, toC, board)) {
      return 'poor';
    }
    
    return 'decent';
  };

  const isInDanger = (r, c, board) => {
    // Простая проверка - находится ли фигура под атакой
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const enemyPiece = board[nr][nc];
          if (enemyPiece && enemyPiece === enemyPiece.toLowerCase()) {
            // Вражеская фигура рядом
            return true;
          }
        }
      }
    }
    return false;
  };

  const generateComment = () => {
    const evaluation = evaluateMove();
    const commentList = comments[evaluation];
    
    if (commentList && commentList.length > 0) {
      const randomComment = commentList[Math.floor(Math.random() * commentList.length)];
      return randomComment;
    }
    
    return null;
  };

  const getCommentStyle = () => {
    const evaluation = evaluateMove();
    
    switch (evaluation) {
      case 'excellent':
        return { backgroundColor: 'rgba(0,175,202,0.2)', borderColor: 'var(--kz-blue)', color: 'var(--kz-blue)' };
      case 'good':
        return { backgroundColor: 'rgba(96,192,128,0.2)', borderColor: '#60C080', color: '#60C080' };
      case 'decent':
        return { backgroundColor: 'rgba(122,134,153,0.2)', borderColor: 'var(--kz-muted)', color: 'var(--kz-muted)' };
      case 'poor':
      case 'blunder':
        return { backgroundColor: 'rgba(255,96,96,0.2)', borderColor: '#ff6060', color: '#ff6060' };
      default:
        return { backgroundColor: 'rgba(122,134,153,0.2)', borderColor: 'var(--kz-muted)', color: 'var(--kz-muted)' };
    }
  };

  if (!showComment || !currentComment) return null;

  return (
    <div className="opponent-comment" style={getCommentStyle()}>
      <div className="comment-avatar">
        <span style={{ fontSize: '1.2rem' }}>{opponent.emoji}</span>
      </div>
      <div className="comment-content">
        <div className="comment-text">{currentComment}</div>
        <div className="comment-author">{opponent.name}</div>
      </div>
    </div>
  );
}

export default OpponentComments;
