import React, { useState } from 'react';
import ChessBoard from './ChessBoard';
import { cloneBoard, getLegalMoves } from '../hooks/useChess';

const TUTORIAL_LESSONS = [
  {
    id: 1,
    title: 'Добро пожаловать!',
    description: 'Привет! Я Алияр Токтогулов, и я научу тебя играть в шахматы. Шахматы — это увлекательная игра, которая развивает логику и стратегическое мышление.',
    piece: null,
    board: null,
  },
  {
    id: 2,
    title: 'Пешка',
    description: 'Пешка — самая простая фигура. Она движется вперёд на одну клетку. При первом ходе может пойти на две клетки. Бьёт по диагонали.',
    piece: 'P',
    board: [
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
    ],
    startPosition: { r: 6, c: 4 },
  },
  {
    id: 3,
    title: 'Ладья',
    description: 'Ладья движется по горизонтали и вертикали на любое количество клеток. Очень мощная фигура в эндшпиле.',
    piece: 'R',
    board: [
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
    ],
    startPosition: { r: 4, c: 4 },
  },
  {
    id: 4,
    title: 'Конь',
    description: 'Конь движется буквой "Г" — две клетки в одном направлении и одна в перпендикулярном. Единственная фигура, которая может перепрыгивать через другие!',
    piece: 'N',
    board: [
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
    ],
    startPosition: { r: 4, c: 4 },
  },
  {
    id: 5,
    title: 'Слон',
    description: 'Слон движется по диагонали на любое количество клеток. У каждого игрока два слона — один для светлых клеток, другой для тёмных.',
    piece: 'B',
    board: [
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
    ],
    startPosition: { r: 4, c: 4 },
  },
  {
    id: 6,
    title: 'Ферзь',
    description: 'Ферзь — самая мощная фигура! Она объединяет движения ладьи и слона: движется по горизонтали, вертикали и диагонали.',
    piece: 'Q',
    board: [
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
    ],
    startPosition: { r: 4, c: 4 },
  },
  {
    id: 7,
    title: 'Король',
    description: 'Король — самая важная фигура! Он движется на одну клетку в любом направлении. Защита короля — главная цель игры. Если королю поставили шах и мат — партия проиграна.',
    piece: 'K',
    board: [
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
    ],
    startPosition: { r: 4, c: 4 },
  },
  {
    id: 8,
    title: 'Цель игры',
    description: 'Цель шахмат — поставить мат королю противника. Мат — это когда король под шахом и не может уйти от него. Шах — это угроза королю.',
    piece: null,
    board: null,
  },
  {
    id: 9,
    title: 'Поздравляю!',
    description: 'Ты прошёл базовый курс! Теперь ты знаешь как ходят все фигуры и правила игры. Попробуй сыграть настоящую партию против гроссмейстеров!',
    piece: null,
    board: null,
  },
];

function TutorialMode({ onComplete }) {
  const [currentLesson, setCurrentLesson] = useState(0);
  const [board, setBoard] = useState(cloneBoard(TUTORIAL_LESSONS[0].board || []));
  const [selected, setSelected] = useState(null);
  const [legalMoves, setLegalMoves] = useState([]);

  const lesson = TUTORIAL_LESSONS[currentLesson];

  const handleNext = () => {
    if (currentLesson < TUTORIAL_LESSONS.length - 1) {
      const nextLesson = TUTORIAL_LESSONS[currentLesson + 1];
      setCurrentLesson(currentLesson + 1);
      if (nextLesson.board) {
        const newBoard = cloneBoard(nextLesson.board);
        if (nextLesson.startPosition) {
          newBoard[nextLesson.startPosition.r][nextLesson.startPosition.c] = nextLesson.piece;
        }
        setBoard(newBoard);
      } else {
        setBoard([]);
      }
      setSelected(null);
      setLegalMoves([]);
    } else {
      onComplete();
    }
  };

  const handleSquareClick = (r, c) => {
    if (!lesson.board) return;

    const piece = board[r][c];
    
    if (selected) {
      const [sr, sc] = selected;
      const isLegal = legalMoves.some(([lr, lc]) => lr === r && lc === c);
      
      if (isLegal) {
        const newBoard = cloneBoard(board);
        newBoard[r][c] = newBoard[sr][sc];
        newBoard[sr][sc] = null;
        setBoard(newBoard);
        setSelected(null);
        setLegalMoves([]);
      } else if (piece) {
        setSelected([r, c]);
        const moves = getLegalMoves(board, r, c, { castling: {}, enPassant: null });
        setLegalMoves(moves);
      } else {
        setSelected(null);
        setLegalMoves([]);
      }
    } else if (piece) {
      setSelected([r, c]);
      const moves = getLegalMoves(board, r, c, { castling: {}, enPassant: null });
      setLegalMoves(moves);
    }
  };

  return (
    <div className="app">
      <div className="header">
        <div className="logo">
          <svg className="logo-icon" viewBox="0 0 42 42" fill="none">
            <circle cx="21" cy="21" r="20" fill="none" stroke="#9B59B6" strokeWidth="1.5"/>
            <text x="21" y="28" textAnchor="middle" fontSize="22" fill="#9B59B6">🎓</text>
          </svg>
          <div>
            <div className="logo-text">Kaz<span>Chess</span></div>
            <div className="logo-sub">Обучающий режим</div>
          </div>
        </div>
        <button className="btn" style={{width: 'auto'}} onClick={onComplete}>
          ← Выйти
        </button>
      </div>

      <div className="game-screen" style={{flexDirection: 'column', alignItems: 'center'}}>
        <div className="tutorial-container">
          <div className="tutorial-lesson">
            <div className="lesson-header">
              <span className="lesson-number">Урок {currentLesson + 1}/{TUTORIAL_LESSONS.length}</span>
              <h2 className="lesson-title">{lesson.title}</h2>
            </div>
            <p className="lesson-description">{lesson.description}</p>
          </div>

          {lesson.board && (
            <div className="tutorial-board">
              <ChessBoard 
                board={board}
                selected={selected}
                legalMoves={legalMoves}
                lastMove={null}
                onSquareClick={handleSquareClick}
              />
            </div>
          )}

          <div className="tutorial-controls">
            <button 
              className="btn btn-primary" 
              onClick={handleNext}
              style={{minWidth: '200px'}}
            >
              {currentLesson < TUTORIAL_LESSONS.length - 1 ? 'Далее →' : 'Начать игру!'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TutorialMode;
