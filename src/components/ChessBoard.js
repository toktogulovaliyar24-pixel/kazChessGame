import React from 'react';
import { PIECE_SYMBOLS } from '../hooks/useChess';

function ChessBoard({ board, selected, legalMoves, lastMove, onSquareClick }) {
  const isWhite = (piece) => piece && piece === piece.toUpperCase();
  const isBlack = (piece) => piece && piece === piece.toLowerCase();

  const renderSquare = (r, c) => {
    const light = (r + c) % 2 === 0;
    const piece = board[r][c];
    
    const isSel = selected && selected[0] === r && selected[1] === c;
    const isLeg = legalMoves.some(([mr, mc]) => mr === r && mc === c);
    const isCap = isLeg && !!board[r][c];
    const isLM = lastMove && (
      (lastMove[0][0] === r && lastMove[0][1] === c) ||
      (lastMove[1][0] === r && lastMove[1][1] === c)
    );
    
    const pieceSymbol = piece ? PIECE_SYMBOLS[piece] : '';
    const pieceColor = isWhite(piece) ? 'piece-white' : 'piece-black';
    
    let squareClass = `square ${light ? 'light' : 'dark'}`;
    if (isSel) squareClass += ' selected';
    else if (isLM) squareClass += ' last-move';
    if (isLeg && !isCap) squareClass += ' valid-move';
    if (isCap) squareClass += ' valid-capture';

    return (
      <div
        key={`${r}-${c}`}
        className={squareClass}
        onClick={() => onSquareClick(r, c)}
        data-r={r}
        data-c={c}
      >
        {piece && (
          <span className={`piece ${isWhite(piece) ? 'piece-white' : 'piece-black'}`}>
            {PIECE_SYMBOLS[piece] || piece}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="board-wrapper">
      <div className="board">
        {board.map((row, r) => 
          row.map((_, c) => renderSquare(r, c))
        )}
      </div>
    </div>
  );
}

export default ChessBoard;
